/* ===================================================================
   红柳工作室 · 图标自动生成脚本（零依赖 · 纯 Node 标准库）
   ===================================================================
   流程：
   1) 优先读取 icons/source.png（用户自定义源图，建议 1024×1024）
   2) 没有 source.png 时，按内置"红柳"红底白字方案生成
   3) 输出：
      icons/icon.ico        Windows EXE 用（多分辨率合一）
      icons/icon-32.png
      icons/icon-180.png    iPhone 添加到主屏
      icons/icon-192.png    安卓 / PWA
      icons/icon-512.png    PWA 启动屏
      icons/icon-512-mask.png  Android 自适应图标
   注：源图缩放用最近邻插值，简单但够用；想要平滑可装 sharp。
   =================================================================== */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ICONS_DIR = path.join(__dirname, '..', 'icons');
if (!fs.existsSync(ICONS_DIR)) fs.mkdirSync(ICONS_DIR, { recursive: true });

const SOURCE_PNG = path.join(ICONS_DIR, 'source.png');

// =============== PNG 编码器 ===============
function crc32(buf) {
    let c, table = [];
    for (let n = 0; n < 256; n++) {
        c = n;
        for (let k = 0; k < 8; k++) c = (c & 1) ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) crc = (table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)) >>> 0;
    return (crc ^ 0xFFFFFFFF) >>> 0;
}
function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type, 'ascii');
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crc]);
}
function encodePNG(width, height, rgba) {
    const sig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
    const ihd = Buffer.alloc(13);
    ihd.writeUInt32BE(width, 0); ihd.writeUInt32BE(height, 4);
    ihd[8] = 8; ihd[9] = 6; ihd[10] = 0; ihd[11] = 0; ihd[12] = 0;
    // 过滤行: 每行前加 0
    const rowLen = width * 4;
    const filtered = Buffer.alloc((rowLen + 1) * height);
    for (let y = 0; y < height; y++) {
        filtered[y * (rowLen + 1)] = 0;
        rgba.copy(filtered, y * (rowLen + 1) + 1, y * rowLen, (y + 1) * rowLen);
    }
    const idat = zlib.deflateSync(filtered);
    return Buffer.concat([sig, chunk('IHDR', ihd), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

// =============== PNG 解码器（仅支持 8-bit RGBA / RGB / Gray 的标准 IDAT）===============
function decodePNG(buf) {
    if (buf[0] !== 0x89 || buf[1] !== 0x50) throw new Error('not png');
    let p = 8;
    let width = 0, height = 0, depth = 0, color = 0;
    const idatChunks = [];
    while (p < buf.length) {
        const len = buf.readUInt32BE(p);
        const type = buf.slice(p + 4, p + 8).toString('ascii');
        const data = buf.slice(p + 8, p + 8 + len);
        if (type === 'IHDR') {
            width = data.readUInt32BE(0); height = data.readUInt32BE(4);
            depth = data[8]; color = data[9];
        } else if (type === 'IDAT') {
            idatChunks.push(data);
        } else if (type === 'IEND') break;
        p += 12 + len;
    }
    if (depth !== 8) throw new Error('only 8-bit png supported, got depth=' + depth);
    const inflated = zlib.inflateSync(Buffer.concat(idatChunks));
    const channels = color === 6 ? 4 : color === 2 ? 3 : color === 0 ? 1 : 0;
    if (channels === 0) throw new Error('unsupported color type ' + color);
    const rowLen = width * channels;
    const rgba = Buffer.alloc(width * height * 4);
    let prevRow = Buffer.alloc(rowLen);
    let off = 0;
    for (let y = 0; y < height; y++) {
        const filter = inflated[off++];
        const row = Buffer.alloc(rowLen);
        for (let x = 0; x < rowLen; x++) {
            const a = x >= channels ? row[x - channels] : 0;
            const b = prevRow[x];
            const c = x >= channels ? prevRow[x - channels] : 0;
            let recon = inflated[off + x];
            switch (filter) {
                case 0: break;
                case 1: recon = (recon + a) & 0xff; break;
                case 2: recon = (recon + b) & 0xff; break;
                case 3: recon = (recon + ((a + b) >> 1)) & 0xff; break;
                case 4: {
                    const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
                    const pr = (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
                    recon = (recon + pr) & 0xff; break;
                }
                default: throw new Error('filter ' + filter);
            }
            row[x] = recon;
        }
        off += rowLen;
        prevRow = row;
        // 转 RGBA
        for (let x = 0; x < width; x++) {
            const di = (y * width + x) * 4;
            if (channels === 4) {
                rgba[di] = row[x*4]; rgba[di+1] = row[x*4+1]; rgba[di+2] = row[x*4+2]; rgba[di+3] = row[x*4+3];
            } else if (channels === 3) {
                rgba[di] = row[x*3]; rgba[di+1] = row[x*3+1]; rgba[di+2] = row[x*3+2]; rgba[di+3] = 255;
            } else {
                rgba[di] = rgba[di+1] = rgba[di+2] = row[x]; rgba[di+3] = 255;
            }
        }
    }
    return { width, height, rgba };
}

// =============== 缩放（双线性）===============
function resize(src, srcW, srcH, dstW, dstH) {
    const out = Buffer.alloc(dstW * dstH * 4);
    const sx = srcW / dstW, sy = srcH / dstH;
    for (let y = 0; y < dstH; y++) {
        const fy = y * sy, y0 = Math.floor(fy), y1 = Math.min(srcH - 1, y0 + 1), wy = fy - y0;
        for (let x = 0; x < dstW; x++) {
            const fx = x * sx, x0 = Math.floor(fx), x1 = Math.min(srcW - 1, x0 + 1), wx = fx - x0;
            for (let c = 0; c < 4; c++) {
                const p00 = src[(y0*srcW+x0)*4+c], p10 = src[(y0*srcW+x1)*4+c];
                const p01 = src[(y1*srcW+x0)*4+c], p11 = src[(y1*srcW+x1)*4+c];
                const top = p00 * (1-wx) + p10 * wx;
                const bot = p01 * (1-wx) + p11 * wx;
                out[(y*dstW+x)*4+c] = Math.round(top * (1-wy) + bot * wy);
            }
        }
    }
    return out;
}

// =============== 内置占位图：红底白色"红柳"二字 ===============
function buildDefaultIcon(size) {
    const buf = Buffer.alloc(size * size * 4);
    // 渐变红底 + 圆角 + 白字"红"
    const cx = size / 2, cy = size / 2;
    const radius = size * 0.18; // 圆角
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const i = (y * size + x) * 4;
            // 圆角矩形 mask
            const dx = Math.max(0, Math.abs(x - cx) - (size/2 - radius));
            const dy = Math.max(0, Math.abs(y - cy) - (size/2 - radius));
            const inMask = (dx*dx + dy*dy) <= radius*radius;
            if (!inMask) { buf[i] = buf[i+1] = buf[i+2] = 0; buf[i+3] = 0; continue; }
            // 渐变红：左上深 → 右下亮
            const t = (x + y) / (size * 2);
            const r = Math.round(170 + 40 * t);
            const g = Math.round(20 + 30 * t);
            const b = Math.round(40 + 20 * t);
            buf[i] = r; buf[i+1] = g; buf[i+2] = b; buf[i+3] = 255;
        }
    }
    // 在中心画一个白色圆 + 红字"红"用大块白色三笔法（极简形状）
    // 简化：画白色圆，圆里画红色"H"型代表黑大 H + 红柳
    const innerR = size * 0.32;
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const dx = x - cx, dy = y - cy;
            const dist = Math.sqrt(dx*dx + dy*dy);
            const i = (y * size + x) * 4;
            if (dist < innerR) {
                const aaEdge = Math.max(0, Math.min(1, innerR - dist));
                buf[i] = 255; buf[i+1] = 255; buf[i+2] = 255;
                buf[i+3] = Math.round(255 * Math.min(1, aaEdge));
            }
        }
    }
    // 中心红字"红"——用简化几何（横+竖+左偏斜）
    const strokeColor = [200, 30, 46]; // 党旗红
    const cw = size * 0.5; // 字宽
    const left = cx - cw/2, right = cx + cw/2;
    const top = cy - cw/2, bot = cy + cw/2;
    const sw = Math.max(2, Math.round(size * 0.05)); // 笔画粗

    function paintRect(x0, y0, x1, y1, color) {
        for (let y = Math.max(0, y0|0); y < Math.min(size, y1|0); y++) {
            for (let x = Math.max(0, x0|0); x < Math.min(size, x1|0); x++) {
                const i = (y * size + x) * 4;
                if (buf[i+3] === 0) continue;
                buf[i] = color[0]; buf[i+1] = color[1]; buf[i+2] = color[2];
            }
        }
    }
    // "红"字简笔（绞丝旁 + 工）
    // 左半"纟"：两横一竖
    paintRect(left+cw*0.05, top+cw*0.18, left+cw*0.35, top+cw*0.18+sw, strokeColor);
    paintRect(left+cw*0.05, top+cw*0.42, left+cw*0.35, top+cw*0.42+sw, strokeColor);
    paintRect(left+cw*0.18, top+cw*0.18, left+cw*0.18+sw, bot-cw*0.05, strokeColor);
    paintRect(left+cw*0.05, bot-cw*0.05, left+cw*0.35, bot-cw*0.05+sw, strokeColor);
    // 右半"工"
    paintRect(left+cw*0.50, top+cw*0.20, right-cw*0.02, top+cw*0.20+sw, strokeColor);
    paintRect(left+cw*0.50, bot-cw*0.18, right-cw*0.02, bot-cw*0.18+sw, strokeColor);
    paintRect(left+cw*0.68, top+cw*0.20, left+cw*0.68+sw, bot-cw*0.18+sw, strokeColor);

    return buf;
}

// =============== ICO 容器（多分辨率 PNG 合并）===============
function buildICO(pngEntries) {
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0); // reserved
    header.writeUInt16LE(1, 2); // type 1=icon
    header.writeUInt16LE(pngEntries.length, 4);

    const dirEntries = [];
    let offset = 6 + pngEntries.length * 16;
    for (const e of pngEntries) {
        const dir = Buffer.alloc(16);
        dir[0] = e.size >= 256 ? 0 : e.size; // width
        dir[1] = e.size >= 256 ? 0 : e.size; // height
        dir[2] = 0; dir[3] = 0;
        dir.writeUInt16LE(1, 4); // planes
        dir.writeUInt16LE(32, 6); // bit count
        dir.writeUInt32LE(e.data.length, 8);
        dir.writeUInt32LE(offset, 12);
        offset += e.data.length;
        dirEntries.push(dir);
    }
    return Buffer.concat([header, ...dirEntries, ...pngEntries.map(e => e.data)]);
}

// =============== 主流程 ===============
let baseRGBA, baseSize;
if (fs.existsSync(SOURCE_PNG)) {
    console.log('[图标] 使用自定义源图：' + path.relative(process.cwd(), SOURCE_PNG));
    try {
        const dec = decodePNG(fs.readFileSync(SOURCE_PNG));
        baseRGBA = dec.rgba; baseSize = Math.max(dec.width, dec.height);
        // 若非正方形，填透明居中
        if (dec.width !== dec.height) {
            const pad = Buffer.alloc(baseSize * baseSize * 4);
            const ox = Math.floor((baseSize - dec.width) / 2);
            const oy = Math.floor((baseSize - dec.height) / 2);
            for (let y = 0; y < dec.height; y++)
                dec.rgba.copy(pad, ((y+oy)*baseSize+ox)*4, y*dec.width*4, (y+1)*dec.width*4);
            baseRGBA = pad;
        }
        console.log('  源图尺寸：' + dec.width + '×' + dec.height);
    } catch (e) {
        console.log('[图标] 源图解码失败（' + e.message + '），改用内置占位');
        baseSize = 512;
        baseRGBA = buildDefaultIcon(baseSize);
    }
} else {
    console.log('[图标] 未找到 icons/source.png，使用内置"红柳"占位图');
    baseSize = 512;
    baseRGBA = buildDefaultIcon(baseSize);
}

const outputs = [
    { name: 'icon-32.png', size: 32 },
    { name: 'icon-180.png', size: 180 },
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
    { name: 'icon-512-mask.png', size: 512 }
];

for (const o of outputs) {
    const rgba = resize(baseRGBA, baseSize, baseSize, o.size, o.size);
    const png = encodePNG(o.size, o.size, rgba);
    fs.writeFileSync(path.join(ICONS_DIR, o.name), png);
    console.log('  ✔ ' + o.name + ' (' + o.size + '×' + o.size + ', ' + png.length + ' bytes)');
}

// 生成 ico（多尺寸：16/32/48/64/128/256）
const icoSizes = [16, 32, 48, 64, 128, 256];
const icoPngs = icoSizes.map(s => ({
    size: s,
    data: encodePNG(s, s, resize(baseRGBA, baseSize, baseSize, s, s))
}));
const ico = buildICO(icoPngs);
fs.writeFileSync(path.join(ICONS_DIR, 'icon.ico'), ico);
console.log('  ✔ icon.ico (含 ' + icoSizes.join('/') + ' 共 ' + icoSizes.length + ' 个尺寸, ' + ico.length + ' bytes)');

console.log('\n✓ 图标全部生成完成。要换图标，把新 PNG 放到 icons/source.png（建议 1024×1024）后再跑一次。');
