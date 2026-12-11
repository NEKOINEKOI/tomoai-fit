import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w):/, '$1:')), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const exists = p => fs.existsSync(path.join(root, p));
const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });

const required = [
  'SKILL.md', 'README.md', 'LICENSE', '.gitignore',
  'references/01-philosophy.md', 'references/02-life-sop.md',
  'references/03-agent-rules.md', 'references/04-source-conflicts.md', 'references/05-workbench-sync.md',
  'references/profile-template.md', 'references/recipe-library.md',
  'assets/dashboard.html',
  'docs/INSTALL.md', 'docs/DEMO.md', 'docs/TEST-RECORD.md', 'docs/LIMITATIONS.md',
  'tests/test-cases.md',
  'tests/fixtures/user-demo-01.json', 'tests/fixtures/user-demo-02.json', 'tests/fixtures/user-demo-03.json'
];
for (const f of required) check(`文件存在: ${f}`, exists(f));

const skill = read('SKILL.md');
const lines = skill.split('\n').length;
check('SKILL.md 行数 ≤ 150', lines <= 150, `实际 ${lines} 行`);
check('frontmatter 含 name', /^name:\s*\S+/m.test(skill));
check('frontmatter 含 description', /^description:\s*\S+/m.test(skill));
check('frontmatter 无非法顶层字段', !/^(title|version|agent_created|license|brand|creator):/m.test(skill.split('---')[1] || ''));
check('安全红线常驻', skill.includes('安全红线'));
check('高危人群规则', skill.includes('未成年人') && skill.includes('孕妇'));
check('禁止极端节食', skill.includes('极端节食'));
check('知识库路由表', skill.includes('知识库路由'));
check('Skill 名称为 TOMOAI Fit', skill.includes('TOMOAI Fit'));
check('工作台同步协议已路由', skill.includes('05-workbench-sync.md'));

const p01 = read('references/01-philosophy.md');
check('知识库01 含第二十节', p01.includes('二十、饮食弹性与健康优先机制'));
check('知识库01 含主食管理', p01.includes('碳水化合物与主食管理'));
check('知识库01 含项目最终理念', p01.includes('项目最终理念'));

const p02 = read('references/02-life-sop.md');
check('知识库02 含睡眠管理', p02.includes('睡眠管理'));
check('知识库02 含卤鸡腿公式', p02.includes('卤鸡腿万能公式'));
check('知识库02 香料配方已补充', p02.includes('草果') && p02.includes('二荆条') && p02.includes('白豆蔻'));
check('知识库02 含甜品方案', p02.includes('家庭甜品方案'));
check('知识库02 含外卖食堂', p02.includes('外卖与食堂'));

const p03 = read('references/03-agent-rules.md');
check('知识库03 含建档', p03.includes('首次使用与个人建档'));
check('知识库03 含话术分档', p03.includes('话术分档'));
check('知识库03 含嘴炮教练档', p03.includes('嘴炮教练档') && p03.includes('核心前提：只对健康人开'));
check('知识库03 含无聊闲聊引导档+推账号红线', p03.includes('无聊闲聊引导档') && p03.includes('只推创作者自己的') && p03.includes('中华老吃家'));
check('二维码文件齐全', exists('docs/zhijing-ai-official-qrcode.png') && exists('docs/zhijing-ai-video-qrcode.png'));
check('知识库03 含适用性与动机评估', p03.includes('适用性与动机评估') && p03.includes('天王老子'));
check('知识库03 含动态目标规则', p03.includes('目标必须是动态的') && p03.includes('不向用户抛出'));
check('知识库01 含动态减肥目标', read('references/01-philosophy.md').includes('动态减肥目标'));
check('知识库04 含固定速度冲突裁决', read('references/04-source-conflicts.md').includes('动态目标') && read('references/04-source-conflicts.md').includes('3%–5%'));
check('知识库03 含情绪根因', p03.includes('情绪根因'));
check('知识库03 含反复减肥科学来源S09', p03.includes('S09 反复减重增重') && p03.includes('8430885'));
check('知识库03 含平台期安全处理', p03.includes('平台期安全处理'));
check('知识库03 含科学来源', p03.includes('科学知识来源'));
check('知识库03 含隐私', p03.includes('数据存储与个人隐私'));

const p04 = read('references/04-source-conflicts.md');
check('知识库04 含证据分级', p04.includes('证据分级标准'));
check('知识库04 含冲突裁决', p04.includes('冲突裁决表'));
check('知识库04 含能吃不能吃', p04.includes('能吃 / 不能吃 / 替换方案'));

const p05 = read('references/05-workbench-sync.md');
check('知识库05 含同步码格式', p05.includes('TOMOAI-FIT-SYNC:v2'));
check('知识库05 含合并规则', p05.includes('合并规则'));
check('知识库05 禁止谎称已写入', p05.includes('不声称 Agent 已直接写入用户设备'));

const dash = read('assets/dashboard.html');
check('工作台为单文件含样式', dash.includes('<style>') && dash.includes('<script>'));
check('工作台无外部依赖', !/src=["']https?:/.test(dash) && !/href=["']https?:/.test(dash));
check('工作台含响应式', dash.includes('@media'));
check('工作台含 localStorage', dash.includes('localStorage'));
check('工作台含演示数据标注', dash.includes('虚构'));
check('工作台含备份与清空', dash.includes('backupData') && dash.includes('clearAll'));
check('工作台名称为 TOMOAI Fit', dash.includes('TOMOAI Fit'));
check('工作台含总览与目标进度', dash.includes('p-home') && dash.includes('goalBox') && dash.includes('目标进度'));
check('工作台含打卡与连续天数', dash.includes('toggleCheckin') && dash.includes('streak'));
check('工作台含七天三餐食谱', dash.includes('p-week') && dash.includes('weekGrid') && dash.includes("['sun','周日']"));
check('工作台含采购清单', dash.includes('p-shopping') && dash.includes('addShopping'));
check('工作台含同步码应用与反向打包', dash.includes('applySync') && dash.includes('copySyncCode') && dash.includes('TOMOAI-FIT-SYNC:v2'));
check('工作台含提示词库', dash.includes('PROMPTS') && dash.includes('renderPrompts'));
check('工作台含复制降级方案', dash.includes('fallbackCopy'));
check('工作台备份文件名', dash.includes('tomoai-fit-backup-'));
check('工作台无导入数据说法', !dash.includes('导入数据'));
check('工作台无可选组件说法', !dash.includes('可选组件'));
check('工作台顶部为动态鼓励语', dash.includes('cheerTitle') && dash.includes('function cheers'));
check('工作台无说明横幅', !dash.includes('class="banner"'));

const readme = read('README.md');
check('README 含不承诺效果声明', readme.includes('不是本 Skill'));
check('README 含 CC BY-NC 4.0', readme.includes('CC BY-NC 4.0'));
check('README 含两套安装方式', readme.includes('方式一') && readme.includes('方式二'));
check('README 含禁止商用声明', readme.includes('禁止商用'));
check('README 含底部署名', readme.includes('NEKOINEKOI') && readme.includes('zhijing-ai-qrcode'));
check('README 写明工作台同步', readme.includes('TOMOAI-FIT-SYNC'));
check('README 无可选组件说法', !readme.includes('可选组件'));

for (const f of ['tests/fixtures/user-demo-01.json','tests/fixtures/user-demo-02.json','tests/fixtures/user-demo-03.json']) {
  const d = JSON.parse(read(f));
  check(`虚构数据标注: ${f}`, String(d._note || '').includes('虚构'));
}

const pass = results.filter(r => r.ok).length;
console.log(`校验结果：${pass}/${results.length} 通过`);
for (const r of results) if (!r.ok) console.log(`  [失败] ${r.name} ${r.detail}`);
if (pass !== results.length) process.exit(1);
