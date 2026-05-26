/* ===========================================
   红柳工作室 · 历届成员 Excel/CSV 导入脚本
   ---------------------------------------------
   用法：
     node tools/import_members.js
     或 双击 tools/导入成员.bat
   功能：
     读取 tools/历届成员填写表.csv（UTF-8 编码）
     自动生成 js/members.js
   =========================================== */

const fs = require('fs');
const path = require('path');

const CSV_PATH = path.join(__dirname, '历届成员填写表.csv');
const OUT_PATH = path.join(__dirname, '..', 'js', 'members.js');

// ---------- 简单 CSV 解析（支持引号转义） ----------
function parseCSV(text) {
    // 去掉 UTF-8 BOM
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
            else if (ch === '\r') { /* 跳过 */ }
            else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
            else cell += ch;
        }
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows;
}

// ---------- 主流程 ----------
if (!fs.existsSync(CSV_PATH)) {
    console.error('✘ 找不到填写表：' + CSV_PATH);
    process.exit(1);
}

const raw = fs.readFileSync(CSV_PATH, 'utf8');
const rows = parseCSV(raw);

if (rows.length < 2) {
    console.error('✘ 文件为空或格式错误，至少需要表头 + 1 行数据');
    process.exit(1);
}

const header = rows[0].map(s => s.trim());
const expected = ['届数', '学年', '姓名', '学号', '性别', '民族', '学院', '年级', '部门', '职务', '备注'];
// "序号"列可有可无，存在则忽略
const idx = {};
expected.forEach(k => { idx[k] = header.indexOf(k); });
const missing = expected.filter(k => idx[k] < 0);
if (missing.length) {
    console.error('✘ 表头缺少列：' + missing.join('、'));
    console.error('  请确保第一行包含：' + expected.join(','));
    process.exit(1);
}

const members = [];
let skipped = 0;
for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const name = (r[idx['姓名']] || '').trim();
    if (!name || name.startsWith('（示例') || name.startsWith('(示例')) { skipped++; continue; }
    const term = parseInt(r[idx['届数']], 10);
    if (!term) { skipped++; continue; }
    members.push({
        term,
        termLabel: `第${['一','二','三','四','五','六','七','八','九','十','十一','十二'][term-1] || term}届`,
        year: (r[idx['学年']] || '').trim(),
        name,
        studentId: (r[idx['学号']] || '').trim(),
        gender: (r[idx['性别']] || '').trim(),
        ethnic: (r[idx['民族']] || '').trim(),
        college: (r[idx['学院']] || '').trim(),
        grade: (r[idx['年级']] || '').trim(),
        department: (r[idx['部门']] || '').trim(),
        role: (r[idx['职务']] || '').trim(),
        note: (r[idx['备注']] || '').trim()
    });
}

// 排序：先按届数升序，再按"主席团→秘书处→组织部→宣传部→文编部→文体部→外联部"
const DEPT_ORDER = ['主席团', '秘书处', '组织部', '宣传部', '文编部', '文体部', '外联部'];
const ROLE_ORDER = ['主席', '副主席', '部长', '副部长', '干事'];
members.sort((a, b) => {
    if (a.term !== b.term) return a.term - b.term;
    const da = DEPT_ORDER.indexOf(a.department); const db = DEPT_ORDER.indexOf(b.department);
    if (da !== db) return (da < 0 ? 99 : da) - (db < 0 ? 99 : db);
    const ra = ROLE_ORDER.indexOf(a.role); const rb = ROLE_ORDER.indexOf(b.role);
    if (ra !== rb) return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
    return 0;
});

// 生成 members.js
const lines = members.map(m => {
    const j = JSON.stringify(m, null, 0);
    return '    ' + j.replace(/"(term|termLabel|year|name|studentId|gender|ethnic|college|grade|department|role|note)":/g, '$1: ');
}).join(',\n');

const out = `/* 自动生成 · 由 tools/import_members.js 从 历届成员填写表.csv 导入
 * 共 ${members.length} 条记录，最后导入时间：${new Date().toLocaleString('zh-CN')}
 * 不要直接编辑本文件，请改 CSV 后重新导入
 */
const MEMBERS_DB = [
${lines}
];

window.MEMBERS_DB = MEMBERS_DB;
`;

fs.writeFileSync(OUT_PATH, out, 'utf8');

// 简单统计
const byTerm = {};
const byEthnic = {};
members.forEach(m => {
    byTerm[m.termLabel] = (byTerm[m.termLabel] || 0) + 1;
    if (m.ethnic) byEthnic[m.ethnic] = (byEthnic[m.ethnic] || 0) + 1;
});

console.log('✔ 已生成 js/members.js');
console.log(`  共导入 ${members.length} 条记录，跳过 ${skipped} 行空/示例`);
console.log('  各届人数：');
Object.keys(byTerm).forEach(k => console.log(`    ${k}: ${byTerm[k]} 人`));
if (Object.keys(byEthnic).length) {
    console.log('  民族分布：');
    Object.keys(byEthnic).sort((a, b) => byEthnic[b] - byEthnic[a]).forEach(k =>
        console.log(`    ${k}: ${byEthnic[k]} 人`)
    );
} else {
    console.log('  ⚠ 暂无民族数据，请填好"民族"列后重新导入');
}
console.log('\n  打开"红柳平台.html" → 历届成员，刷新即可看到');
