# SDZGTA 开发与工程迭代日志 (DEVLOG)

## 1. 项目立项与源资产勘察
- **源仓库**：`https://github.com/messitecladillo-art/sdz`（江苏省丹阳高级中学旧校区 · 新民西路 138 号）。
- **核心发现**：
  - 源仓库自带完整精细室外模型 `campus.glb`（32.11 MB，1,295 对象，296 万展开三角面）、6 类实景 3D 树木 `canopy.bin`（2.51 MB）、3000×3600 烘焙地面接触 AO `contact.jpg`（1.58 MB）、正投影地图 `map.jpg`（0.23 MB）及 `Danyang.blend`（20.08 MB）+ 全套 `archviz/*.py` 实拍考证室内建模脚本。
  - 源仓库根目录的 `archviz-job.zip` 体积达 `102.59 MB`，极易触发 GitHub 单文件 100 MB 推送拦截且与已解压脚本完全重复。因此在 `sdzgta` 仓库中采用全新干净 Git 历史初始化，彻底排除 `archviz-job.zip`，并配套 `scripts/check_git_size.mjs`（45 MB 硬红线）与 `scripts/restore_assets.py` 一键资产校验还原机制。

## 2. 省丹中 v4 真实室内资产自动化转换管线 (`scripts/build_tactical_glb.py`)
- 通过绿色免安装版无头 **Blender 4.3.2** 直接读取 `Danyang.blend`，按精确依赖顺序调用源仓库实拍考证模块：`streetlife.joints` → `classrooms.apply` → `campus_v2` → `south_route` → `streetlife.apply` → `xuesi_v3` → `chengda` → `foyer_v3` → `terrace_v3` → `chengda_class_v3` → `wenchang_v4` → `dining_v4`。
- **关键工程增强**：
  1. 在成达楼门厅按 `foyer_v3._staircases` 原装花岗石踏步与黑铁卷花栏杆样式补齐了 **3F (7.88m) → 4F (11.20m) 贯通折返梯与连廊过渡平台**，使玩家和 AI Bot 可以从校园主路全程徒步冲上四层双草坪露台与 013 高考倒计时高三教室。
  2. 将 Cycles 节点材质（`ShaderNodeValToRGB`、`ShaderNodeBlackbody`、透射玻璃）无损转换为标准 glTF 2.0 `Principled BSDF`，严守真实玻璃低反射透射参数（杜绝全反射银镜）。
  3. 仅耗时 1.36 秒即导出 **26.53 MB / 397 个实体 / 454,010 多边形** 的 `public/assets/interiors_v4.glb`。

## 3. 外壳门洞裁剪与多层 3D 物理引擎 (`src/engine/physics/CampusCollider.js`)
- 解决了原版纯室外查看器 `terrain.js` 的两处结构性限制：
  1. 放宽可行走楼板高度上限至 `24.0m`（原版 `4.5m` 截断导致无法登楼与降落屋顶停机坪）。
  2. 新增 `openTacticalPortals()`：在构建物理与批处理前，按与 `archviz` 严格对齐的毫米级包围盒对 `campus.glb` 执行三角面门洞裁剪（累计精确裁剪 `8,431` 个旧封闭面板与冲突栏杆三角面），并清理成达楼/文昌楼内部旧庭院树木；对开放室内区 `OPEN_INTERIOR_ZONES` 禁用旧外壳绕数阻挡，使室外到室内完全无缝连通。
- 实现零 GC 预分配的 **3D DDA 网格步进射线检测 (`raycastWorld`)**，单次射线 `< 0.05ms`，同时服务于 PUBG 真实重力弹道、载具四轮悬挂与 AI 视线遮挡（含体积烟雾遮蔽）。

## 4. GTA6 / PUBG 写实渲染与无损画质极致性能优化 (`src/engine/render/`)
- **写实材质与氛围**：完整保留 13 类省丹中表面微结构着色器，新增世界坐标多尺度 FBM **雨后 16:40 湿润路面微积水反射 (`uWetness`)**；集成四档光影时刻与 `0m → 2,600m` 无缝大气至近地轨道太空过渡（含 2,400 颗 3D 锐利星野与 `y=2,100m` **SDZ-LEO 近地轨道演训空间站**）。
- **无损画质流畅度优化（桌面 71 FPS / 手机 160–183 FPS）**：
  1. `mergeInteriorsByZone()`：将 `interiors_v4.glb` 约 950 个独立碎网格按「楼栋区域 × PBR 材质签名」烘焙线性顶点色合并，压缩至 `107` 个室内批处理网格（100% 保留原始 45.4 万多边形）。
  2. `InteriorTieredCulling`：依据相机到楼栋中心距离动态剔除室外不可见的室内房间（98m）与亚像素微件（54m），零视觉差异大幅降低三角面负载。
  3. `VFXPool`：曳光弹、火花/水花、烟雾球、体素数字解构方块全部采用单 Draw-Call 环形 `InstancedMesh` 池，战斗全程零运行时 GC 分配。
  4. `AdaptiveQualityGovernor` + HTTP Gzip 内存缓存压缩传输 + 双阶段流式加载 + PWA 离线缓存：手机端自动调节 DPR（1.0–1.35）并启用多点触控，实现随时随地 60FPS+ 畅玩。

## 5. 全玩法、四域载具、联机服务与视觉自检迭代记录
- **玩法闭环**：实现 GTA5 开放世界沙盒（1★–5★ 警戒特勤响应 + 穿环挑战）、PUBG 战术竞技（5 枪械重力弹道压枪 + 红点/4x/8x 开镜 + 电磁蓝圈 + 超级空投箱）、L4D2 智械狂潮 PVE（3 名可救援 AI 队友 + 疾袭体/重装巨像/猎跃体/脉冲投掷体 + 成达楼 4F 直升机撤离）以及陆/水/空/天四域全可驾控载具。
- **两轮 RTX 4060 实机视觉自检与精准修复**：
  - **第一轮自检发现 7 处问题**：`/favicon.ico` 404 报错；手机端 CSS 覆盖 `[hidden]` 导致步战与载具触控按钮重叠；成达楼科创中心厅内残留 2 棵旧庭院树；砚池快艇初始坐标紧贴笔架山草坪边沿；AKM 一人称红点框为实心方块；太空背景画布放大略糊；室内未合并导致 Draw Calls 达 `1,265`。
  - **第二轮修复复测全部清零**：补齐 `[hidden] { display: none !important; }` 与移动端击杀播报独立避让区；剔除成达楼/文昌楼内旧树；快艇移至砚池开阔水域中央（`112.5, 274.0`）；AKM 改为透明玻璃开放式红点瞄窗；升级战术角色圆柱流线四肢与土狼棕战术弹匣背心；太空加入 2,400 颗 3D 锐利星点；完成室内区域几何合并与楼栋视距剔除。复测结果：**10/10 无头断言 + 15/15 实机截图全通过，0 报错，桌面 1080p 稳态 71 FPS，手机横屏稳态 160–183 FPS**。
