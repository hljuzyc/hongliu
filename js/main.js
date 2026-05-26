/* ===========================================
   红柳社团 · 主交互逻辑
   =========================================== */

// ============ 1. 导航切换 ============
const navItems = document.querySelectorAll('.nav-menu li');
const sections = document.querySelectorAll('.section');

navItems.forEach(item => {
    item.addEventListener('click', () => switchTo(item.dataset.section));
});

function switchTo(target) {
    navItems.forEach(n => n.classList.toggle('active', n.dataset.section === target));
    sections.forEach(s => s.classList.toggle('active', s.id === target));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (target === 'home') startCounters();
    if (target === 'members') renderMembers(currentTermIndex);
}

// ============ 2. 顶部时钟 ============
function updateTime() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    document.getElementById('navTime').textContent = `${date}  ${days[now.getDay()]}  ${time}`;
}
setInterval(updateTime, 1000);
updateTime();

// ============ 4. 首页粒子效果 ============
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 15 + 10) + 's';
        p.style.animationDelay = -Math.random() * 20 + 's';
        const colors = ['#d4a574', '#c8102e', '#4ecdc4', '#ffd93d', '#ff6b6b'];
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.boxShadow = `0 0 8px ${p.style.background}`;
        container.appendChild(p);
    }
}
createParticles();

// ============ 5. 数字滚动动画 ============
let countersStarted = false;
function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 50));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current;
        }, 30);
    });
}
startCounters();

// ============ 6. 通用弹窗 ============
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) closeModal(); });

function openModal(html) {
    modalContent.innerHTML = html;
    modal.classList.add('show');
}
function closeModal() {
    modal.classList.remove('show');
}

// ============ 7. 组织架构（JS 渲染 + 点击弹窗） ============
function renderStructure() {
    const tree = document.getElementById('structureTree');
    if (!tree) return;
    const president = DEPARTMENTS_DATA.find(d => d.id === 'president');
    const others = DEPARTMENTS_DATA.filter(d => d.id !== 'president');

    tree.innerHTML = `
        <div class="tree-level level-1">
            <div class="tree-node node-top" data-dept="president">
                <div class="node-title">${president.name}</div>
                <div class="node-desc">${president.slogan}</div>
            </div>
        </div>
        <div class="tree-connector"></div>
        <div class="tree-level level-2">
            ${others.map(d => `
                <div class="tree-node" data-dept="${d.id}">
                    <div class="node-icon">${d.icon}</div>
                    <div class="node-title">${d.name}</div>
                    <div class="node-desc">${d.slogan}</div>
                    <div class="node-tag">点击查看详情 →</div>
                </div>
            `).join('')}
        </div>
    `;
    tree.querySelectorAll('.tree-node').forEach(n => {
        n.addEventListener('click', () => {
            const dept = DEPARTMENTS_DATA.find(d => d.id === n.dataset.dept);
            showDepartmentDetail(dept);
        });
    });
}

function showDepartmentDetail(d) {
    const html = `
        <div class="modal-title">
            <span class="modal-icon">${d.icon}</span>
            <div>
                <h2>${d.name}</h2>
                <p class="modal-subtitle">${d.slogan}</p>
            </div>
        </div>
        <h3 class="modal-section-title">部门简介</h3>
        <p class="modal-text">${d.intro}</p>
        <h3 class="modal-section-title">主要职责</h3>
        <ul class="modal-list">${d.duties.map(x => `<li>${x}</li>`).join('')}</ul>
        <h3 class="modal-section-title">代表性成绩</h3>
        <ul class="modal-list achievements">${d.achievements.map(x => `<li>★ ${x}</li>`).join('')}</ul>
    `;
    openModal(html);
}

// ============ 8. 历届成员 ============
// 优先用新数据库 MEMBERS_DB（来自 js/members.js，由 CSV 导入生成），
// 没有则回落到旧的 TERMS_DATA。
function buildTermsFromDB() {
    const db = (typeof window !== 'undefined' && window.MEMBERS_DB) ? window.MEMBERS_DB : null;
    if (!db || !db.length) return null;

    const groupKeyByRole = {
        '主席':   'president',
        '副主席': 'vicePresident',
        '部长':   'director',
        '副部长': 'viceDirector',
        '干事':   'staff'
    };

    // 默认 10 届骨架（即使数据库里没数据也要有 tab）
    const TERM_CN = ['一','二','三','四','五','六','七','八','九','十','十一','十二'];
    const DEFAULT_YEAR = {
        1: '2018-2019', 2: '2019-2020', 3: '2020-2021', 4: '2021-2022',
        5: '2022-2023', 6: '2023-2024', 7: '2024-2025', 8: '—',
        9: '2024-2025', 10: '2025-2026'
    };

    const termMap = new Map();
    function ensureTerm(num, label, year) {
        if (!termMap.has(num)) {
            termMap.set(num, {
                term: label || ('第' + TERM_CN[num-1] + '届'),
                year: year || DEFAULT_YEAR[num] || '—',
                _termNum: num,
                president: [], vicePresident: [], director: [], viceDirector: [], staff: []
            });
        }
        return termMap.get(num);
    }
    // 先把 1–10 届骨架都建好
    for (let n = 1; n <= 10; n++) ensureTerm(n);
    // 也把数据库里出现过、但 >10 的届号一并纳入
    db.forEach(m => { if (m.term > 10) ensureTerm(m.term, m.termLabel, m.year); });

    db.forEach(m => {
        const t = ensureTerm(m.term, m.termLabel, m.year);
        if (m.year) t.year = m.year;          // 数据库有学年就覆盖
        const key = groupKeyByRole[m.role] || 'staff';
        t[key].push({
            name: m.name,
            college: [m.college, m.grade].filter(Boolean).join(' '),
            role: [m.role, m.note].filter(Boolean).join(' · '),
            ethnic: m.ethnic || '',
            gender: m.gender || '',
            id: m.studentId || '',
            dept: m.department || ''
        });
    });

    const list = Array.from(termMap.values()).sort((a, b) => a._termNum - b._termNum);
    // 找到当前届：最大届号且有人，否则取最大届号
    let activeIdx = -1;
    for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].president.length || list[i].vicePresident.length || list[i].director.length) { activeIdx = i; break; }
    }
    if (activeIdx < 0) activeIdx = list.length - 1;
    list[activeIdx].current = true;
    if (list[0]) list[0].founder = true;
    // 标记没有任何成员的届为占位
    list.forEach(t => {
        const total = t.president.length + t.vicePresident.length + t.director.length + t.viceDirector.length + t.staff.length;
        if (total === 0) t.placeholder = true;
    });
    return list;
}

const TERMS_VIEW = buildTermsFromDB() || TERMS_DATA;

// 指导教师名单（来自 2025 工作室宣传册）
const TEACHER_NAMES = ['布仁别克','阿孜姑丽','邹昊楠','阿胡','杜佰慧','沙依达木','孙卓楠','韩鹏','杜鑫宇','栾常铭'];

// teachers tab 用一个特殊索引 -1
let currentTermIndex = TERMS_VIEW.findIndex(t => t.current);
if (currentTermIndex < 0) currentTermIndex = TERMS_VIEW.length - 1;

function renderMemberTabs() {
    const tabsBox = document.getElementById('membersTabs');
    if (!tabsBox) return;
    tabsBox.innerHTML = '';

    // 第一个 tab：指导教师
    const teacherBtn = document.createElement('button');
    teacherBtn.className = 'tab-btn' + (currentTermIndex === -1 ? ' active' : '');
    teacherBtn.textContent = '👩‍🏫 指导教师';
    teacherBtn.title = '红柳工作室指导教师团队';
    teacherBtn.addEventListener('click', () => {
        currentTermIndex = -1;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        teacherBtn.classList.add('active');
        renderMembers(-1);
    });
    tabsBox.appendChild(teacherBtn);

    TERMS_VIEW.forEach((t, i) => {
        const btn = document.createElement('button');
        btn.className = 'tab-btn' + (i === currentTermIndex ? ' active' : '');
        btn.textContent = t.term + (t.current ? ' · 现任' : '');
        btn.title = t.year;
        btn.addEventListener('click', () => {
            currentTermIndex = i;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMembers(i);
        });
        tabsBox.appendChild(btn);
    });
}

function renderTeachers() {
    const box = document.getElementById('membersContent');
    if (!box) return;
    box.innerHTML = '';

    const header = document.createElement('div');
    header.style.cssText = 'text-align:center;margin-bottom:30px;';
    header.innerHTML = `
        <h3 style="font-size:32px;color:var(--gold);letter-spacing:6px;margin-bottom:8px;">
            指导教师团队
        </h3>
        <p style="color:var(--primary-light);letter-spacing:2px;">★ 长期指导红柳工作室建设与各届成员培养 ★</p>
    `;
    box.appendChild(header);

    const section = document.createElement('div');
    section.className = 'role-section role-president';
    section.innerHTML = `
        <h3 class="role-title">指导教师<span class="role-count">${TEACHER_NAMES.length} 人</span></h3>
        <div class="member-grid"></div>
    `;
    const grid = section.querySelector('.member-grid');
    TEACHER_NAMES.forEach(name => {
        const card = document.createElement('div');
        card.className = 'member-card';
        const initial = name.replace(/[\s·]/g, '').charAt(0);
        card.innerHTML = `
            <div class="member-avatar">${initial}</div>
            <div class="member-name">${name}</div>
            <span class="member-role">指导教师</span>
        `;
        grid.appendChild(card);
    });
    box.appendChild(section);
}

function renderMembers(idx) {
    if (idx === -1) { renderTeachers(); return; }
    const data = TERMS_VIEW[idx];
    const box = document.getElementById('membersContent');
    if (!box) return;
    box.innerHTML = '';

    const groups = [
        { key: 'president', title: '主席团', cls: 'role-president' },
        { key: 'vicePresident', title: '副主席', cls: 'role-vice-president' },
        { key: 'director', title: '部长', cls: 'role-director' },
        { key: 'viceDirector', title: '副部长', cls: 'role-vice-director' },
        { key: 'staff', title: '干事', cls: 'role-staff' }
    ];

    const termHeader = document.createElement('div');
    termHeader.style.cssText = 'text-align:center;margin-bottom:30px;';
    termHeader.innerHTML = `
        <h3 style="font-size:32px;color:var(--gold);letter-spacing:6px;margin-bottom:8px;">
            ${data.term} · ${data.year}
        </h3>
        ${data.founder ? '<p style="color:var(--primary-light);letter-spacing:2px;">★ 红柳工作室创始届 ★</p>' : ''}
        ${data.current ? '<p style="color:var(--accent-1);letter-spacing:2px;">★ 现任届 · 真实成员名单 ★</p>' : ''}
        ${data.placeholder ? '<p style="color:var(--accent-3);letter-spacing:2px;font-size:13px;">⚠ 本届成员名单为占位数据，待社团补充</p>' : ''}
    `;
    box.appendChild(termHeader);

    // 占位届：显示空状态卡片
    if (data.placeholder) {
        const empty = document.createElement('div');
        empty.style.cssText = 'text-align:center;padding:60px 20px;border:1px dashed rgba(255,255,255,.2);border-radius:14px;color:rgba(255,255,255,.55);';
        empty.innerHTML = `
            <div style="font-size:48px;margin-bottom:14px;">📂</div>
            <div style="font-size:16px;letter-spacing:2px;margin-bottom:6px;">暂无 ${data.term} 成员数据</div>
            <div style="font-size:13px;color:rgba(255,255,255,.4);">由历任骨干填写 Excel 后，导入即可显示</div>
        `;
        box.appendChild(empty);
        return;
    }

    groups.forEach(g => {
        const list = data[g.key] || [];
        if (list.length === 0) return;
        const section = document.createElement('div');
        section.className = 'role-section ' + g.cls;
        section.innerHTML = `
            <h3 class="role-title">${g.title}<span class="role-count">${list.length} 人</span></h3>
            <div class="member-grid"></div>
        `;
        const grid = section.querySelector('.member-grid');
        list.forEach(m => {
            const card = document.createElement('div');
            card.className = 'member-card';
            const initial = (m.name || '?').replace(/[\s·]/g, '').charAt(0);

            // 优先使用 MEMBERS_DB 字段：college / role / id / gender / ethnic
            const collegeLine = m.college
                ? `<div class="member-college">🎓 ${m.college}</div>`
                : '';
            const idLine = m.id
                ? `<div class="member-id">学号：${m.id}</div>`
                : '';
            const roleLabel = m.role || m.note || m.dept || g.title;
            const metaParts = [];
            if (m.gender && m.gender !== '—') metaParts.push(m.gender);
            if (m.ethnic && m.ethnic !== '—') metaParts.push(m.ethnic);
            const ethnicLine = metaParts.length
                ? `<div class="member-ethnic">▶ ${metaParts.join(' · ')}</div>`
                : '';

            card.innerHTML = `
                <div class="member-avatar">${initial}</div>
                <div class="member-name">${m.name}</div>
                ${collegeLine}
                ${idLine}
                <span class="member-role">${roleLabel}</span>
                ${ethnicLine}
            `;
            grid.appendChild(card);
        });
        box.appendChild(section);
    });
}

// ============ 9. 民族乐器 ============
function renderInstruments() {
    const grid = document.getElementById('instrumentsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    INSTRUMENTS_DATA.forEach((inst, i) => {
        const card = document.createElement('div');
        card.className = 'instrument-card';
        card.dataset.idx = i;
        card.innerHTML = `
            <div class="inst-icon">${inst.icon}</div>
            <div class="inst-name">${inst.name}</div>
            <div class="inst-ethnic">— ${inst.ethnic} —</div>
            <div class="inst-desc">${inst.desc}</div>
            <div class="inst-actions">
                <span class="inst-play">▶ 听一听</span>
                <span class="inst-detail">📖 详情</span>
            </div>
        `;
        card.querySelector('.inst-play').addEventListener('click', e => {
            e.stopPropagation();
            playInstrument(i, card);
        });
        card.querySelector('.inst-detail').addEventListener('click', e => {
            e.stopPropagation();
            showInstrumentDetail(inst);
        });
        card.addEventListener('click', () => playInstrument(i, card));
        grid.appendChild(card);
    });
}

function showInstrumentDetail(inst) {
    const html = `
        <div class="modal-title">
            <span class="modal-icon" style="font-size:80px;">${inst.icon}</span>
            <div>
                <h2>${inst.name}</h2>
                <p class="modal-subtitle">${inst.ethnic} · 传统乐器</p>
            </div>
        </div>
        <h3 class="modal-section-title">乐器介绍</h3>
        <p class="modal-text">${inst.detail}</p>
        <h3 class="modal-section-title">历史渊源</h3>
        <p class="modal-text">${inst.history}</p>
        <div class="modal-footer">
            <a class="modal-link-btn" href="https://baike.baidu.com/item/${encodeURIComponent(inst.name)}" target="_blank">百科了解更多 →</a>
            <a class="modal-link-btn" href="https://www.bilibili.com/search?keyword=${encodeURIComponent(inst.name + ' ' + inst.ethnic)}" target="_blank">B站搜演奏视频 →</a>
        </div>
    `;
    openModal(html);
}

function playInstrument(idx, card) {
    const inst = INSTRUMENTS_DATA[idx];
    document.querySelectorAll('.instrument-card').forEach(c => c.classList.remove('playing'));
    card.classList.add('playing');
    const np = document.getElementById('nowPlaying');
    np.querySelector('.np-text').textContent = `正在演奏：${inst.name} · ${inst.ethnic}`;
    np.classList.add('show');
    synth.play(inst.name, inst.sound);
    clearTimeout(window._playTimer);
    window._playTimer = setTimeout(() => {
        card.classList.remove('playing');
        np.classList.remove('show');
    }, 4500);
}

// ============ 10. 特色活动 ============
function renderActivities() {
    const grid = document.getElementById('activitiesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    ACTIVITIES_DATA.forEach(a => {
        const card = document.createElement('div');
        card.className = 'activity-card';
        card.innerHTML = `
            <div class="activity-banner banner-${a.cover}"></div>
            <div class="activity-body">
                <h3>${a.title}</h3>
                <p>${a.brief}</p>
                <div class="activity-meta">
                    <span>📅 ${a.time}</span>
                    <span>📍 ${a.place.split(' ｜ ')[0].split('/')[0].trim()}</span>
                </div>
                <div class="activity-tags">${a.tags.map(t => `<span>${t}</span>`).join('')}</div>
                <button class="activity-more">查看详情 →</button>
            </div>
        `;
        card.querySelector('.activity-more').addEventListener('click', e => {
            e.stopPropagation();
            showActivityDetail(a);
        });
        card.addEventListener('click', () => showActivityDetail(a));
        grid.appendChild(card);
    });
}

function showActivityDetail(a) {
    let linkBtns = '';
    if (a.link) {
        const onclick = a.localLink
            ? `onclick="event.preventDefault();smartOpen('${a.link}','${a.localLink}')"`
            : '';
        linkBtns = `<div class="modal-footer"><a class="modal-link-btn" href="${a.link}" target="_blank" ${onclick}>查看官方报道原文 →</a></div>`;
    }
    const html = `
        <div class="modal-title">
            <div>
                <h2>${a.title}</h2>
                <p class="modal-subtitle">${a.tags.map(t => `#${t}`).join(' ')}</p>
            </div>
        </div>
        <div class="activity-banner banner-${a.cover}" style="height:200px;border-radius:12px;margin-bottom:24px;"></div>
        <h3 class="modal-section-title">活动简介</h3>
        <p class="modal-text">${a.brief}</p>
        <div class="modal-info-grid">
            <div><b>📅 时间</b><span>${a.time}</span></div>
            <div><b>📍 地点</b><span>${a.place}</span></div>
            <div><b>👥 规模</b><span>${a.scale}</span></div>
        </div>
        <h3 class="modal-section-title">主要项目 / 内容</h3>
        <ul class="modal-list">${a.items.map(x => `<li>${x}</li>`).join('')}</ul>
        <h3 class="modal-section-title">影响与成效</h3>
        <p class="modal-text">${a.impact}</p>
        <h3 class="modal-section-title">合作单位</h3>
        <div class="modal-tags">${a.partners.map(p => `<span>${p}</span>`).join('')}</div>
        ${linkBtns}
    `;
    openModal(html);
}

// ============ 11. 荣誉墙 ============
function renderHonors() {
    const grid = document.getElementById('honorsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    HONORS_DATA.forEach(h => {
        const card = document.createElement('div');
        card.className = 'honor-card ' + h.level;
        card.innerHTML = `
            <div class="honor-medal">${h.medal}</div>
            <h3>${h.title}</h3>
            <p>${h.org} · ${h.year}</p>
        `;
        card.addEventListener('click', () => {
            let linkBtn = '';
            if (h.link) {
                const onclick = h.localLink
                    ? `onclick="event.preventDefault();smartOpen('${h.link}','${h.localLink}')"`
                    : '';
                linkBtn = `<div class="modal-footer"><a class="modal-link-btn" href="${h.link}" target="_blank" ${onclick}>查看官方报道 →</a></div>`;
            }
            const html = `
                <div class="modal-title">
                    <span class="modal-icon" style="font-size:80px;">${h.medal}</span>
                    <div>
                        <h2>${h.title}</h2>
                        <p class="modal-subtitle">${h.org} · ${h.year}</p>
                    </div>
                </div>
                <h3 class="modal-section-title">获奖说明</h3>
                <p class="modal-text">${h.detail}</p>
                ${linkBtn}
            `;
            openModal(html);
        });
        grid.appendChild(card);
    });
}

// ============ 12. 参考资料（按类别分组） ============
// 智能打开：有网时打开原文，无网/失败时打开本地副本
function smartOpen(url, fallback) {
    if (!navigator.onLine) {
        window.open(fallback, '_blank');
        return;
    }
    // 用 1.5s 超时探测；探测不到就回落本地
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    fetch(url, { method: 'HEAD', mode: 'no-cors', signal: controller.signal })
        .then(() => { clearTimeout(timer); window.open(url, '_blank'); })
        .catch(() => { clearTimeout(timer); window.open(fallback, '_blank'); });
}

function renderReferences() {
    const grid = document.getElementById('referencesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    // 按 category 分组
    const groups = {};
    REFERENCES_DATA.forEach(r => {
        const k = r.category || '其他';
        if (!groups[k]) groups[k] = [];
        groups[k].push(r);
    });

    const order = ["学校官网", "学生工作部", "学校办公室", "校团委", "易班微社区", "学院联动", "后勤保障", "校外媒体", "其他"];
    order.forEach(cat => {
        if (!groups[cat]) return;
        const block = document.createElement('div');
        block.className = 'ref-group';
        block.innerHTML = `<h3 class="ref-group-title">${cat} <span class="ref-group-count">${groups[cat].length} 条</span></h3>`;
        const inner = document.createElement('div');
        inner.className = 'ref-group-grid';
        groups[cat].forEach(r => {
            const card = document.createElement('a');
            card.className = 'ref-card';
            // 默认跳原文，断网/失败时由 onerror 自动回落本地
            card.href = r.url || r.localFile;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            // 用一个中转点击：先尝试 url，失败用 localFile
            if (r.localFile && r.url) {
                card.addEventListener('click', e => {
                    e.preventDefault();
                    smartOpen(r.url, r.localFile);
                });
            }
            const offlineBadge = r.localFile
                ? '<span class="ref-offline">📦 离线备份</span>'
                : '<span class="ref-online">🌐 在线</span>';
            card.innerHTML = `
                <div class="ref-icon">${r.icon}</div>
                <div>
                    <span class="ref-source">${r.source}</span>
                    <span class="ref-type">${r.type}</span>
                    ${offlineBadge}
                </div>
                <div class="ref-title">${r.title}</div>
                <div class="ref-go">${r.localFile ? '点击访问（断网时自动用本地备份）→' : '点击访问原文 →'}</div>
            `;
            inner.appendChild(card);
        });
        block.appendChild(inner);
        grid.appendChild(block);
    });
}

// ============ 13. 启动渲染 ============
renderStructure();
renderMemberTabs();
renderMembers(currentTermIndex);
renderInstruments();
renderActivities();
renderHonors();
renderReferences();

// ============ 14. 键盘快捷键 ============
document.addEventListener('keydown', e => {
    if (modal.classList.contains('show')) return;
    const order = ['home', 'about', 'structure', 'members', 'instruments', 'activities', 'honors', 'references', 'join'];
    const current = order.indexOf(document.querySelector('.nav-menu li.active').dataset.section);
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        switchTo(order[(current + 1) % order.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        switchTo(order[(current - 1 + order.length) % order.length]);
    } else if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        } else {
            document.exitFullscreen();
        }
    }
});

console.log('%c红柳民族团结进步教育工作室 · 黑龙江大学', 'color:#d4a574;font-size:18px;font-weight:bold;');
console.log('%c← → 切换栏目  |  F 键全屏  |  点击卡片查看详情', 'color:#888;font-size:13px;');
