/* ===========================================
   红柳工作室 · 把 CSV 模板转成 Excel (.xls) 文件 · 多 sheet 版
   ---------------------------------------------
   输出 SpreadsheetML 2003 格式（.xls 扩展名）
   - 第一个 sheet：📋 总览（全员 + 表头）
   - 接下来 10 个 sheet：第一届 … 第十届，每届独立填写
   - 最后一个 sheet：填写说明
   - 表头加粗 + 列宽合理 + 数字列做了类型标注
   - 不依赖任何 npm 包，纯 Node 标准库
   用法：node tools/generate_excel.js
   =========================================== */

const fs = require('fs');
const path = require('path');

const CSV_PATH = path.join(__dirname, '历届成员填写表.csv');
const OUT_PATH = path.join(__dirname, '历届成员填写表.xls');

// ---------- 解析 CSV ----------
function parseCSV(text) {
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    const rows = [];
    let row = [], cell = '', inQuote = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inQuote) {
            if (ch === '"') {
                if (text[i + 1] === '"') { cell += '"'; i++; }
                else inQuote = false;
            } else cell += ch;
        } else {
            if (ch === '"') inQuote = true;
            else if (ch === ',') { row.push(cell); cell = ''; }
            else if (ch === '\r') { /* skip */ }
            else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
            else cell += ch;
        }
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows;
}

const escXml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const raw = fs.readFileSync(CSV_PATH, 'utf8');
const allRows = parseCSV(raw).filter(r => r.some(c => c && c.length));

const header = allRows[0];
const dataRows = allRows.slice(1);

// 列宽（pt）—— 12 列：序号 / 届数 / 学年 / 姓名 / 学号 / 性别 / 民族 / 学院 / 年级 / 部门 / 职务 / 备注
const COL_WIDTH = [40, 40, 70, 110, 100, 50, 90, 160, 60, 70, 70, 140];
const numericCols = new Set([0, 1]); // 序号 + 届数

// 找到"届数"列的索引（应是第 1 列）
const termIdx = header.indexOf('届数');
const yearIdx = header.indexOf('学年');

// 各届默认学年（第八届暂未确定 → "—"）
const DEFAULT_YEAR = {
    1: '2018-2019', 2: '2019-2020', 3: '2020-2021', 4: '2021-2022',
    5: '2022-2023', 6: '2023-2024', 7: '2024-2025', 8: '—',
    9: '2024-2025', 10: '2025-2026'
};
const TERM_CN = ['一','二','三','四','五','六','七','八','九','十','十一','十二'];

function buildSheet(name, rowsForSheet) {
    const xmlCols = COL_WIDTH.map(w => `   <Column ss:AutoFitWidth="0" ss:Width="${w}" />`).join('\n');
    const allSheetRows = [header, ...rowsForSheet];
    const xmlRows = allSheetRows.map((r, ri) => {
        const isHeader = ri === 0;
        const cells = r.map((v, ci) => {
            const value = (v == null ? '' : String(v));
            const isNum = !isHeader && numericCols.has(ci) && value && !isNaN(Number(value));
            const type = isNum ? 'Number' : 'String';
            const data = isNum ? value : escXml(value);
            return `   <Cell><Data ss:Type="${type}">${data}</Data></Cell>`;
        }).join('\n');
        const styleAttr = isHeader ? ' ss:StyleID="Header"' : '';
        return `  <Row${styleAttr}>\n${cells}\n  </Row>`;
    }).join('\n');

    return ` <Worksheet ss:Name="${escXml(name)}">
  <Table>
${xmlCols}
${xmlRows}
  </Table>
  <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
   <FreezePanes/>
   <FrozenNoSplit/>
   <SplitHorizontal>1</SplitHorizontal>
   <TopRowBottomPane>1</TopRowBottomPane>
   <ActivePane>2</ActivePane>
  </WorksheetOptions>
 </Worksheet>`;
}

// 各届分组
const byTerm = new Map();
dataRows.forEach(r => {
    const t = parseInt(r[termIdx], 10);
    if (!t) return;
    if (!byTerm.has(t)) byTerm.set(t, []);
    byTerm.get(t).push(r);
});

// 没有数据的届补 5 行空模板，方便填写
function ensurePlaceholder(termNum, rows) {
    const hasName = rows.some(r => r[3] && r[3].trim() && !r[3].startsWith('（示例'));
    if (hasName) return rows;
    // 留 1 行已有 + 至多 5 行空
    const needed = Math.max(0, 5 - rows.length);
    const blanks = [];
    let nextSeq = rows.length;
    for (let i = 0; i < needed; i++) {
        nextSeq++;
        blanks.push([String(nextSeq), String(termNum), DEFAULT_YEAR[termNum] || '', '', '', '', '', '', '', '', '', '']);
    }
    return rows.concat(blanks);
}

// 第十届保留原顺序（已经按部门排好），其它届补占位
const sheets = [];

// 第一个 sheet：指导教师（独立结构，仅 序号 / 姓名 / 备注）
const TEACHERS = ['布仁别克','阿孜姑丽','邹昊楠','阿胡','杜佰慧','沙依达木','孙卓楠','韩鹏','杜鑫宇','栾常铭'];
function buildTeacherSheet() {
    const teacherHeader = ['序号', '姓名', '备注'];
    const teacherCols = [40, 140, 220];
    const rows = [teacherHeader].concat(TEACHERS.map((name, i) => [String(i + 1), name, '']));
    const xmlCols = teacherCols.map(w => `   <Column ss:AutoFitWidth="0" ss:Width="${w}" />`).join('\n');
    const xmlRows = rows.map((r, ri) => {
        const isHeader = ri === 0;
        const cells = r.map((v, ci) => {
            const isNum = !isHeader && ci === 0 && v && !isNaN(Number(v));
            const type = isNum ? 'Number' : 'String';
            const data = isNum ? v : escXml(String(v));
            return `   <Cell><Data ss:Type="${type}">${data}</Data></Cell>`;
        }).join('\n');
        const styleAttr = isHeader ? ' ss:StyleID="Header"' : '';
        return `  <Row${styleAttr}>\n${cells}\n  </Row>`;
    }).join('\n');
    return ` <Worksheet ss:Name="${escXml('👩‍🏫 指导教师')}">
  <Table>
${xmlCols}
${xmlRows}
  </Table>
  <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
   <FreezePanes/><FrozenNoSplit/>
   <SplitHorizontal>1</SplitHorizontal>
   <TopRowBottomPane>1</TopRowBottomPane>
   <ActivePane>2</ActivePane>
  </WorksheetOptions>
 </Worksheet>`;
}
sheets.push(buildTeacherSheet());

for (let t = 1; t <= 10; t++) {
    let termRows = ensurePlaceholder(t, byTerm.get(t) || []);
    // 在每届 sheet 内部重新从 1 开始编序号（第 0 列）
    termRows = termRows.map((r, i) => {
        const copy = r.slice();
        copy[0] = String(i + 1);
        return copy;
    });
    sheets.push(buildSheet(`第${TERM_CN[t-1]}届`, termRows));
}

// 填写说明 sheet
const helpSheet = ` <Worksheet ss:Name="${escXml('📖 填写说明')}">
  <Table>
   <Column ss:Width="600"/>
   <Row ss:StyleID="Header"><Cell><Data ss:Type="String">${escXml('红柳工作室 · 历届成员填写说明')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('请到对应"第X届"sheet 填写。每届 sheet 内序号从 1 开始。')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String"></Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('字段说明：')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('1) 序号：每届内部从 1 开始，可后续手动顺延，导入时会忽略')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('2) 届数：本 sheet 已默认填好，不要改')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('3) 学年：本 sheet 已默认填好，第八届为—')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('4) 姓名：必填，留空行会被自动跳过')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('5) 学号：可空；填了网页会显示')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('6) 性别：男 / 女')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('7) 民族：填全称，如 维吾尔族 / 蒙古族 / 藏族 / 哈萨克族 / 回族 / 朝鲜族 / 满族 / 锡伯族 / 鄂温克族 / 鄂伦春族 / 赫哲族 / 达斡尔族 / 俄罗斯族 / 汉族 …')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('8) 学院：黑大学院全称，如 经济与工商管理学院')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('9) 年级：如 2023级')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('10) 部门：主席团 / 秘书处 / 组织部 / 宣传部 / 文编部 / 文体部 / 外联部')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('11) 职务：主席 / 副主席 / 部长 / 副部长 / 干事')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('12) 备注：可空，如"分管秘书处""创始主席"等')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String"></Data></Cell></Row>
   <Row ss:StyleID="Header"><Cell><Data ss:Type="String">${escXml('★ 填好后回收流程')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('① 大家把这份 .xls 直接发回管理员')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('② 管理员把所有届合并到 tools/历届成员填写表.csv（每行一人，字段顺序对齐表头）')}</Data></Cell></Row>
   <Row><Cell><Data ss:Type="String">${escXml('③ 管理员双击 tools/导入成员.bat，网站自动更新')}</Data></Cell></Row>
  </Table>
 </Worksheet>`;

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Title>红柳工作室 · 历届成员填写表</Title>
  <Author>红柳工作室</Author>
  <Created>${new Date().toISOString()}</Created>
 </DocumentProperties>
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center" />
   <Font ss:FontName="微软雅黑" ss:Size="11" />
  </Style>
  <Style ss:ID="Header">
   <Font ss:FontName="微软雅黑" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF" />
   <Interior ss:Color="#C8102E" ss:Pattern="Solid" />
   <Alignment ss:Horizontal="Center" ss:Vertical="Center" />
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" />
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" />
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" />
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" />
   </Borders>
  </Style>
 </Styles>
${sheets.join('\n')}
${helpSheet}
</Workbook>
`;

fs.writeFileSync(OUT_PATH, '﻿' + xml, 'utf8');

console.log('✔ 已生成 ' + path.relative(path.join(__dirname, '..'), OUT_PATH));
console.log('  Sheet 列表：');
console.log(`    👩‍🏫 指导教师 · ${TEACHERS.length} 人`);
for (let t = 1; t <= 10; t++) {
    const n = (byTerm.get(t) || []).filter(r => r[3] && !r[3].startsWith('（示例')).length;
    console.log(`    第${TERM_CN[t-1]}届 · 现有 ${n} 人${n === 0 ? '（含空模板 5 行）' : ''}`);
}
console.log('    📖 填写说明');
console.log('  文件大小：' + fs.statSync(OUT_PATH).size + ' 字节');
console.log('  双击打开即可。');
