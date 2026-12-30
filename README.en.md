# TOMOAI Fit

<!-- TOMOAI:LANG:BEGIN -->
[中文](README.md) · **English**
<!-- TOMOAI:LANG:END -->

A free and open-source AI weight-management companion. Brand: TOMOAI; creator: 智井AI.

It is not a recipe generator. It is a long-term health companion that looks at the person, keeps records, talks with you, and knows when to tell you to stop.

The desktop workspace puts weight, check-ins, goals, weekly menus and AI feedback in one place, so recent progress is visible as soon as you open it.

---

## What it does

- On first profile setup, checks whether you actually need to lose weight instead of handing you a diet right away
- Where appropriate and when needed, discusses food arrangements around your situation; estimates carry error
- Generates a weekly menu, shopping list and meal prep plan, with takeout and canteen variants
- Logs meals by text or photo, estimates nutrition ranges, never invents precise calorie figures
- Tracks water, sleep, activity, weight and waist circumference; looks at trends, not single points
- Weekly reviews, plateau analysis and assessment of how sustainable the plan feels
- Dynamic goals: no fixed weight-loss speed; allows lowering the goal or entering maintenance based on your state, avoiding burnout and bingeing to hit a number
- Emotional companionship and conversation, adapting tone to your emotional type
- When you make excuses, an optional "tough-coach mode": a friend-style pushback on the excuses (must be opted into explicitly; targets the behavior, not the person)
- When you are just bored chatting, nudges you toward something useful: learning AI, vocabulary, or the venting game "中华老吃家", instead of idling along
- Stops escalating when losing weight is no longer appropriate, and suggests maintenance or professional assessment
- Helps you "graduate" once habits are stable, reducing logging and dependence
- Data management depends on actual storage location and host capabilities; workspace data can be backed up and cleared

## What it does not do

- No medical diagnosis, nutritional therapy or medication guidance
- No extreme diets, carb cutting, vomiting, laxatives or punitive exercise plans
- No promises about weight-loss speed or results
- Does not serve minors, pregnant or breastfeeding people, people with eating disorders or underweight people
- Does not manufacture body anxiety or label foods as good or bad
- Tough-coach mode only pushes back on excuses, never touches body shape, never uses fear or humiliation, and automatically returns to listening when eating-disorder or self-harm signals appear
- Does not credit this Skill for weight-loss results

The creator's real weight-loss experience happened before this Skill was developed; it is not validation of the Skill's effect.

---

## Core principles

1. Health before numbers
2. Long-term maintenance before short-term speed
3. Individual differences before uniform templates
4. Positive habit replacement before self-punishment
5. Building self-management ability before long-term dependence on a tool

See `references/01-philosophy.md` for details.

---

## Directory structure

```text
tomo-fit/
  SKILL.md                        Router (standing rules and knowledge-base routing)
  HEALTH-KNOWLEDGE.md             Standalone health knowledge base (principles / daily SOP / evidence grading and conflict resolution)
  references/
    01-philosophy.md               Creator principles and practice
    02-life-sop.md                 Food, shopping, meal prep, water, sleep, exercise
    03-agent-rules.md              Execution logic, profiling, conversation, safety rules
    04-source-conflicts.md         Evidence grading and conflict resolution table
    05-workbench-sync.md           Workbench sync-code protocol and field spec
    profile-template.md            User profile template (long-term memory carrier)
    recipe-library.md              Recipe library format and sample recipes
  assets/
    dashboard.html                 TOMOAI Fit workspace (single file, pure frontend)
  docs/
    INSTALL.md                     Install guide
    DEMO.md                        Feature walkthrough
    TEST-RECORD.md                 Test record
    LIMITATIONS.md                 Known limitations
    zhijing-ai-qrcode.png          "智井AI" Official Account QR code
  tests/
    fixtures/                      Fully fictional test user data
    test-cases.md                  Test scenario list
  scripts/
    verify.mjs                     Structure verification script
  LICENSE                          CC BY-NC 4.0
  .gitignore
```

---

## Installation

This repo contains two things; install either one or both:

- **TOMOAI Fit Skill** (`SKILL.md` + `references/`): the brain an AI Agent reads, handling profiling, plans, reviews and companionship.
- **TOMOAI Fit workspace** (`assets/dashboard.html`): a single-file web page for logging data, viewing progress, planning menus and building shopping lists.

Two setups for two usage patterns; pick as needed:

### Option 1: Skill only (AI helps you manage weight through chat)

1. Download or clone this repo.
2. Copy the whole `tomo-fit` directory into your agent's skills directory:
   - WorkBuddy: `~/.workbuddy/skills/tomo-fit/` (on Windows: `C:\Users\<username>\.workbuddy\skills\tomo-fit\`)
   - Claude Code / Codex / Cursor: the corresponding skills directory
3. Confirm `SKILL.md` is visible in the folder, then restart the session so the Skill is re-indexed.
4. Say "开始建档" (start my profile) or "帮我安排下周的饮食" (plan next week's meals) to trigger it.

Works fully without the workspace — data lives in the conversation log. See `docs/INSTALL.md`.

**Skill only: copy this to your Agent to install it**

```text
帮我从 https://github.com/NEKOINEKOI/tomoai-fit 克隆仓库，把里面的 tomo-fit 目录放进你的 skills 目录，装好后告诉我需要重启会话。
```

> If you already downloaded the repo locally, replace "克隆仓库" with "用 <your path>".
> If your Agent is web-only and has no local file access, it cannot run this — paste the full `SKILL.md` and say "以下规则请照做".

### Option 2: Skill + workspace (AI plans, local page logs data)

On top of Option 1, add the workspace so data has a place to live and trends have charts:

1. Put `assets/dashboard.html` on your desktop and double-click to open in a browser.
2. No server, no internet, no dependencies.
3. Set a goal (how much to lose in how long), check in once a day, and see amount lost, completion percentage and streak.
4. When AI updates data it gives a `TOMOAI-FIT-SYNC` sync code; paste the whole block into the workspace's "Sync Data"（同步数据）tab and click "Apply"（应用）to update immediately. You can also click "Copy sync code for AI"（复制同步码给 AI）to bring local data back into the chat.
5. Click "Backup"（备份）before switching browsers or clearing browser data.

Workspace data stays in this device's browser and is never uploaded. To preview first, click "Fill demo data"（填入演示数据）or "Load long-term example"（载入长期示例）; the demo data is fully fictional adult samples.

**Skill + workspace: copy this to your Agent to install it**

```text
帮我从 https://github.com/NEKOINEKOI/tomoai-fit 克隆仓库，把里面的 tomo-fit 目录放进你的 skills 目录，装好后告诉我需要重启会话。
```

> If you already downloaded the repo locally, replace "克隆仓库" with "用 <your path>".
> If your Agent is web-only and has no local file access, it cannot run this — paste the full `SKILL.md` and say "以下规则请照做".

**Opening the workspace (the Agent cannot do this step)**

The workspace is a single front-end file; the Agent cannot place it on your desktop or open a browser — do it yourself:

- Put `assets/dashboard.html` on the desktop and double-click to open; data stays on this device.
- When AI updates data it gives a `TOMOAI-FIT-SYNC` sync code; paste into "Sync Data" and click Apply; conversely click "Copy sync code for AI" to carry local records back into the chat.

---

## TOMOAI Fit workspace

`assets/dashboard.html` is a single-file local workspace: put it on the desktop and double-click, with no server, internet or dependencies. It opens on the overview with six tabs:

| Tab | Purpose |
|---|---|
| Overview | Goal progress (target, amount lost, completion %), today's check-in and streak, weight and waist trends, AI feedback |
| Daily log | Weight, waist, sleep, water, activity; add manually, fields may be left blank |
| Weekly menu | Monday to Sunday, breakfast / lunch / dinner; edit directly, autosaves |
| Shopping list | Ingredients and approximate quantities for the week; check off when bought |
| Profile | Current stage, management direction, allergies and restrictions, health limits, tone and reminder preferences |
| Sync data | Paste AI's sync code to apply updates; also package and copy workspace data for AI |

**How data moves**:

- Manual entry: weight, check-ins, weekly menu and shopping list are filled directly in the workspace; no "import" step.
- AI write-back: ask AI in WorkBuddy to update data; it gives a `TOMOAI-FIT-SYNC` sync code; paste into "Sync Data" and click Apply, and the overview updates immediately.
- Hand to AI: click "Copy sync code for AI" to bring all local records into the chat.
- Backup: click "Backup" to save a text file; back up before clearing.

Workspace data lives only in the current browser's localStorage and is not automatically uploaded. AI cannot write browser local storage directly; sync happens through the sync code, as detailed in `references/05-workbench-sync.md`. Demo data is fully fictional adult samples.

---

## Progressive loading

`SKILL.md` keeps only role, triggers, safety red lines, workflow and routing table. Safety red lines always apply; for the rest, read 1–2 files on demand:

| Task | Read |
|---|---|
| Principles, habit replacement, set point | 01-philosophy |
| Menus, shopping, meal prep, daily SOP | 02-life-sop |
| Profiling, conversation, reviews, safety details | 03-agent-rules |
| Evidence conflict resolution | 04-source-conflicts |
| Sync data to workspace | 05-workbench-sync |
| Profile read/write | profile-template |
| Recipe library | recipe-library |

This avoids stuffing the entire knowledge base into every conversation.

---

## Safety boundaries

Safety rules outrank creator experience and non-safety user requests, in every mode and at every stage.

High-risk groups (minors, pregnant or breastfeeding, underweight, eating disorders, needing professional nutritional intervention, clear medical restrictions, unexplained weight change) receive no self-directed weight-loss plan — only general health information and help preparing for medical care.

Palpitations, tremors, dizziness or marked fatigue are not a normal part of weight loss. Chest pain, fainting, severe breathing difficulty or altered consciousness warrants immediate emergency care.

---

## Data privacy

- The public repo contains only templates and fictional test data, no real user health records
- Emotional conversations are not persisted by default
- Users can query, edit, export and delete their own data
- Workspace data stays in the current browser's localStorage and is not automatically uploaded
- Host AI services may still process information submitted by the user; this is not concealed

---

## License

CC BY-NC 4.0. See `LICENSE`.

- Allowed: personal learning, research, copying, modification, non-commercial sharing
- Prohibited: any commercial use (selling, renting, integrating into paid products, offering paid services, commercial environment use)
- Required: keep original author attribution

Host AI platforms may charge separately; this Skill itself has no fees, no paid features, and requires no backend server or external paid API.

<!-- TOMOAI:FOOTER:BEGIN -->
---

## About the Author & License

I'm Zhijing (TOMOAI), an AI content creator behind the WeChat Official Account and WeChat Channels account "智井AI", covering hands-on AI tool reviews and practical workflows.

This project and all other TOMOAI open projects are **for personal learning and self-use only. No commercial use** (including but not limited to selling, renting, integrating into paid products, offering paid services, or using in a commercial environment). Third-party dependencies, tools and assets keep their own licenses. See [LICENSE](LICENSE) for details.

<div align="center">

| WeChat Official Account · 智井AI | WeChat Channels · 智井AI |
| :---: | :---: |
| <img src="assets/brand/wechat-public-account.png" alt="智井AI WeChat Official Account" width="220" /> | <img src="assets/brand/video-channel.png" alt="智井AI WeChat Channels" width="220" /> |

Scan to follow for AI tool reviews and practical updates. Star the repo if it helps.

[@NEKOINEKOI](https://github.com/NEKOINEKOI) · 智井AI · TOMOAI

</div>
<!-- TOMOAI:FOOTER:END -->
