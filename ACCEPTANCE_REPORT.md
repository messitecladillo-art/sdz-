# SDZGTA · 省丹中数字孪生战术演训场 对比验收报告

> **测试硬件**：NVIDIA GeForce RTX 4060 Laptop GPU (8 GB VRAM, Direct3D11 WebGL2) · Node.js v24.15.0 · Google Chrome (Playwright 实机硬件渲染)  
> **源资产底座**：`https://github.com/messitecladillo-art/sdz`（江苏省丹阳高级中学旧校区 · 新民西路 138 号 `campus.glb` + `Danyang.blend` + `archviz` v4 实拍考证脚本）  
> **交付仓库**：`https://github.com/messitecladillo-art/sdz-`

---

## 一、核心验收指标总览

| 验收维度 | 目标标准 | 实测结果 | 状态 |
| :--- | :--- | :--- | :---: |
| **室外 3D 资产还原** | 100% 沿用省丹中真实模型与材质，禁白盒、禁银镜玻璃/塑料草/纸片树 | `campus.glb` (32.11 MB，296 万展开面) + 13 类微表面程序材质 + 雨后 16:40 湿润路面微反射 + `canopy.bin` 6 类实景 3D 风动树冠 + `contact.jpg` 3000×3600 烘焙 AO + 砚池实时斜截镜面反射 | PASS |
| **室内实拍建筑搭建** | 精选 1~2+ 核心战术建筑按中国高中实拍质感精细还原、无缝步入 | 无头 Blender 4.3.2 直接从 `Danyang.blend` + `archviz` 导出 `interiors_v4.glb`（26.53 MB，454,010 多边形）：**成达楼**（双柱正门/科创中心挑空厅/铜浮雕/借阅柜/1F-4F 贯通卷铁楼梯/四层双草坪连廊/013 高考倒计时高三教室）、**文昌楼**（44 级大台阶/青花落地瓶/实开圆洞廊/302 语文组）、**北苑学生食堂二层**（120 套红蓝黄连排桌椅/吊扇）及 **文昌苑一层 8 窗口红屏售餐厅** | PASS |
| **桌面端稳态性能 (1080p)** | 写实画质下丝滑流畅 | **71 FPS**（14.05 ms/帧，Draw Calls `621`，实景三角面 `3,468,087`，0 报错） | PASS |
| **手机端横屏性能 (844×390)** | 手机随时随地流畅游玩、无 UI 重叠 | **160–183 FPS**（6.25 ms/帧，DPR `1.23`，三角面 `2,998,789`，实测虚拟摇杆移动 + 触屏射击全通过） | PASS |
| **无头 CLI 逻辑与协议压测** | 全地形/室内/武器/四域载具/三大模式/4 客户端联机零 Bug | `npm run test:sim` **10/10 全通过**（2.79s，1,146,055 碰撞面，8,431 门洞裁剪面） | PASS |
| **实机双浏览器联机 E2E** | 双端同房实时同步、0 `console.error` / 0 `pageerror` | `npm run test:e2e` **15/15 截图与断言全通过**，双端 WebSocket 实时互见、**0 错误** | PASS |
| **合规与世界观设定** | 非校园枪击，零真人流血受伤，战斗模式零平民路人 | 顶部常驻「虚拟数字孪生演训 · 零真人伤害」标识；全员穿戴战术护甲/头盔；淘汰表现为青金/琥珀色**体素数字解构（Digital Voxel Deconstruction）** | PASS |
| **Git 100MB 铁律** | 禁推超大原始压缩包，所有入库文件可控、克隆后一键运行 | 已剔除 102.59 MB `archviz-job.zip`，最大文件 `campus.glb` (32.11 MB < 45 MB)，提供 `npm run setup:assets` 一键校验还原 | PASS |

---

## 二、实机渲染截图 vs 省丹中实拍/Cycles 基准图逐项对照

### 2.1 室外地标与四域载具（陆 / 水 / 空 / 天）

| 场景机位 | 省丹中基准参考 | SDZGTA 实机 RTX 4060 渲染截图 | 视觉与玩法验收核对 |
| :--- | :---: | :---: | :--- |
| **01 · 新民西路南门（雨后 16:40）** | ![南门基准](images/walk-gate.jpg) | ![南门实机](docs/qa_screenshots/01_south_gate_rain1640.png) | 1:1 复原「江苏省丹阳高级中学」铭墙、四盏红灯笼、双塔校徽、文昌苑食堂与黄格禁停线；雨后 16:40 暖阳斜射 + 湿润沥青微反射，猛士 CTV 4×4 战术突击车停泊于门内林荫道，双联机特勤队员身穿战术防弹背心与头盔。 |
| **02 · 砚池与双桥（水面快艇）** | ![砚池基准](images/walk-pond.jpg) | ![砚池快艇实机](docs/qa_screenshots/02_yan_pond_boat.png) | 蛟龙 RIB 战术快艇精准漂浮于砚池宽阔碧水中央（阿基米德浮力 + 动态尾流波纹），环青桥、锁翠桥、来秀楼、垂柳与环池木廊在池水中呈现真实实时斜截平面镜倒影。 |
| **03 · 万里澄澈坊与孔子广场** | ![牌坊基准](images/gatearch.jpg) | ![牌坊空投实机](docs/qa_screenshots/03_arch_plaza_combat.png) | 忠实保留石坊、孔子像、树荫接触阴影与自然橄榄绿草坪；演示 PUBG 红光柱超级空投箱与零血腥青金色体素数字解构淘汰粒子。 |
| **04 · 来秀楼折返梯与跨街连廊** | ![来秀楼基准](images/court.jpg) | ![来秀楼实机](docs/qa_screenshots/04_laixiu_corridor.png) | 银灰墙砖、过街连廊、校训竖幅（「正谊明道」「成德达材」）、减速带、铸铁雨箅与落叶 1:1 还原，无银镜玻璃失真。 |
| **05 · 田径场、钟楼与体育馆（直升机）** | ![田径场基准](images/field.jpg) | ![直升机起飞实机](docs/qa_screenshots/05_track_heli_flight.png) | 400m 砖红塑胶跑道、临操场红色山墙钟楼、升旗台与国旗完整保留；蜂鸟 MH-6 轻型战术直升机垂直起飞悬停，空中可见 GTA5 穿环计时挑战圆环。 |
| **06 · SDZ-LEO 近地轨道空间站（太空）** | 无缝高空入轨拓展 | ![太空空间站实机](docs/qa_screenshots/06_space_leo_station.png) | 天梭 SSTO 空天穿梭机冲出大气层飞抵 `y = 2,065m` 近地轨道空间站，2,400 颗 3D 亚像素锐利星野、地球蓝色大气弧线与旋转对接环清晰呈现，按 `F` 可触发 HALO 高空开伞重返省丹中校园。 |

### 2.2 省丹中 v4 实拍考证精细室内（可无缝步入与多层室内 CQB）

| 室内战术据点 | 源仓库 Cycles 实拍考证基准 | SDZGTA 实机 WebGL2 渲染截图 | 室内精细度与可玩性核对 |
| :--- | :---: | :---: | :--- |
| **07 · 成达楼科创中心三层挑空大厅** | ![成达门厅Cycles](archviz/previews/chengda_f000144.png) | ![成达门厅实机](docs/qa_screenshots/07_interior_chengda_foyer.png) | **与 Cycles 离线渲染高度同构**：红棕石底金铜浮雕墙、「科创中心」双扇雕花红木门、触控查询一体机、双柜玻璃自助借阅机、南北双侧黑铁卷花木扶手折返楼梯（已贯通至 4F！）及跌级筒灯 100% 实机呈现，清理了旧室外穿模树，实机含敌方战术 Bot 与数字解构方块。 |
| **08 · 成达楼四层东西双草坪连廊** | ![双草坪Cycles](archviz/previews/chengda_f000240.png) | ![双草坪实机](docs/qa_screenshots/08_interior_chengda_4f_terrace.png) | 11.20m 高空双草坪露台、外廊地砖、空调外机、跨层连廊与四樘敞开的教室玻璃门无缝连通，可俯瞰北苑食堂与东区田径场。 |
| **09 · 成达楼 4F 高三(013)教室开镜** | ![013教室Cycles](archviz/previews/details/chengda_countdown.png) | ![013教室开镜实机](docs/qa_screenshots/09_interior_chengda_013_ads.png) | 「高考倒计时 2024 013 天」翻牌、64 座课桌与 27 把倒扣椅、四联黑板、教学一体机、讲台花束、饮水机、三叶吊扇与国旗全部实拍复刻；AKM 开放式全息红点镜透明瞄窗无遮挡。 |
| **10 · 文昌楼 44 级大台阶与青花瓶** | ![文昌西厅Cycles](archviz/previews/details/wenchang_steps.png) | ![文昌西厅实机](docs/qa_screenshots/10_interior_wenchang_steps.png) | 青花落地大瓷瓶、44 级花岗岩大台阶、墙面「学而不厌 诲人不倦 — 孔子」题字、楼层牌、电梯厅与牡丹屏风近乎逐像素对齐 Cycles 基准图。 |
| **11 · 北苑学生食堂二层（L4D2 PVE）** | ![食堂Cycles](archviz/previews/details/dining_students.png) | ![食堂PVE实机](docs/qa_screenshots/11_interior_canteen_pve.png) | 红/蓝/黄三色连排八人餐桌、白柱蓝环、吊扇与长条日光灯真实还原，支持 L4D2 智械狂潮协同防守激战与掩体穿梭。 |

### 2.3 PUBG 光学瞄具、全校战术地图、双端联机与手机端多点触控

| 专项验证项 | 实机截图 | 核对结论 |
| :--- | :---: | :--- |
| **12 · PUBG AWM 8 倍密位狙击镜** | ![8倍镜实机](docs/qa_screenshots/12_pubg_8x_scope_zone.png) | 真实 14° FOV 光学缩放、200m/400m 密位下坠刻度线与红点准心，远眺环青桥石狮与垂柳细节锐利。 |
| **13 · 省丹中全校战术大地图 (`M`)** | ![战术大地图](docs/qa_screenshots/13_pubg_tactical_map.png) | 基于真实正投影总图 `map.jpg` 标注全部 18 处部署点（黑色 14 室外 + 琥珀色 4 精细室内）与实时收缩的 PUBG 电磁蓝圈。 |
| **14 · 双浏览器实时 WebSocket 联机** | ![双人联机实机](docs/qa_screenshots/14_multiplayer_peer_sync.png) | 两个独立 Chrome 窗口接入同一房间 `qa-live`，在南门林荫道面对面 20Hz 实时同步姿态、持枪动作与猛士突击车交互提示。 |
| **15 · 手机横屏多点触控 (`844×390`)** | ![手机端触屏实机](docs/qa_screenshots/15_mobile_touch_hud.png) | **150–183 FPS** 满帧畅玩！左拇指虚拟摇杆、左食指三指辅助开火键、Q/E 探头、右下开镜/跳/蹲/换弹/投雷/修复/射击完整排布，底部乘降/视角/召唤载具快捷条零重叠、零裁切。 |

---

## 三、自动化测试原始数据摘要

1. **无头 CLI 物理与联机压测（`npm run test:sim`）**：详见 [docs/qa_sim_report.json](docs/qa_sim_report.json) — **10/10 PASS (2.79s)**。
2. **RTX 4060 实机浏览器与移动端 E2E（`npm run test:e2e`）**：详见 [docs/qa_browser_report.json](docs/qa_browser_report.json) — **15/15 截图 PASS，0 `console.error`，0 `pageerror`**。
3. **Git 文件安全体积校验（`npm run check:git-size`）**：所有受控文件均 `< 45 MB`（最大 `campus.glb` 32.11 MB、`interiors_v4.glb` 26.53 MB），远低于 GitHub 100 MB 单文件限制。
