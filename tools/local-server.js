/* 极简本地静态服务器，给手机访问 PWA 用
   监听 0.0.0.0:8080，纯 Node 标准库 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.join(__dirname, '..');
const PORT = 8080;

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.ttf': 'font/ttf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

function safeJoin(root, urlPath) {
    const decoded = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
    const target = path.normalize(path.join(root, decoded));
    if (!target.startsWith(root)) return null;
    return target;
}

const server = http.createServer((req, res) => {
    let urlPath = req.url === '/' ? '/红柳平台.html' : req.url;
    const target = safeJoin(ROOT, urlPath);
    if (!target) { res.writeHead(403); res.end('forbidden'); return; }
    fs.stat(target, (err, st) => {
        if (err || !st.isFile()) { res.writeHead(404); res.end('not found: ' + urlPath); return; }
        const ext = path.extname(target).toLowerCase();
        res.writeHead(200, {
            'Content-Type': MIME[ext] || 'application/octet-stream',
            'Cache-Control': 'no-cache'
        });
        fs.createReadStream(target).pipe(res);
    });
});

server.listen(PORT, '0.0.0.0', () => {
    const ifaces = os.networkInterfaces();
    const ips = [];
    for (const k of Object.keys(ifaces)) {
        for (const i of ifaces[k]) {
            if (i.family === 'IPv4' && !i.internal) ips.push(i.address);
        }
    }
    console.log('✓ 本地服务已启动');
    console.log('');
    console.log('  本机访问： http://localhost:' + PORT + '/');
    if (ips.length) {
        console.log('  手机访问： （手机连同一 Wi-Fi）');
        ips.forEach(ip => console.log('             http://' + ip + ':' + PORT + '/'));
    }
    console.log('');
    console.log('  按 Ctrl+C 停止服务。');
});
