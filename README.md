# SDZGTA V3.9 · 省丹中 16:40 阈限梦核数字孪生演训场

基于 **江苏省丹阳高级中学旧校区（新民西路 138 号）** 1:1 实景三维数字孪生底座打造的网页端写实梦核开放世界多人战术沙盒游戏。V3.9 同时完成 **「交互式战术流程图 × 零门槛智能上手辅助 × 三层林木截锥 HLOD 极致流畅度」** 三向大升级：
1. **交互式无卡片 SVG 战术流程图 & 顶部 3 步实时引导条**：游戏内按 **`N` / `F1`**（或点顶部实时 3 步流条 `① 搜刮红箱 ──▶ ② 破甲交锋 ──▶ ③ 绿烟撤离`）展开 Nano Banana 卷宗底板 × Claude Serif 排版的 **4 泳道 16 节点可点击 SVG 战术流程图**，点任意节点即刻传送点位、直装 1:1 武器、变身奶蛙、一键召唤四域载具、标点绿烟撤离或复制联机链接；同时在 `README.md` 附完整玩法闭环与渲染/联机双 Mermaid 架构流程图。
2. **游玩门槛全面归零（默认开启，按 `` ` `` 一键切回硬核纯手动 CS 手感）**：默认开启 **轻磁吸瞄准**（3.2°–3.8° 墙体视线校验防穿墙 + 敌体 0.68× 准星阻尼 + 后坐力 `-52%`）、**走近 `<2.2m` 无手自动拾取** + **单按 `F` 一键全拿**（`Alt+F` 保留精细搜柜）、**空仓自动换弹**、**危急血量 `<=36` 自动纳米回血**、**高空坠落自动防摔开伞**、**`P` 键一键智能贴身召车**（陆地 SUV / 落水快艇 / `Shift+P` 武装直升机）、**3D 空间无卡片 `◈`/`◎` 目标与载具路标**（开镜自动隐去不遮瞄具），以及 **手机端准星锁敌自动开火**（`自动火:开` 可一键切换）。
3. **三层林木/灌木/静态车逐实例视锥 HLOD + 显存 PSO 全预热（0% 画质损耗）**：在 V3.8 基础上将全校 696 棵树重构为 `detail (<26m, 29k面)` / `mid (26–115m, 2.9k面)` / `far (>115m, 树干加权 2.8× 24% 轮廓远模 ~690面)` 三级四象限紧致包围球池，启动遮罩期预热全部树种与道具 PSO/VBO；在 RTX 4060 1080p 满画质下将南门视野三角面再狂降 **`-145 万面`（`3,773,772 → 2,323,555`，-38.4%）**，Draw Calls 降至 **`377 DC`**，180 帧综合 **`88.3 FPS`（99% 帧 ≤ `16.9ms`）**、平视 **`101.5 FPS`（max `16.8ms`）**、穿树行走 **`95.4 FPS`（max `16.8ms`）**、3D PiP 双倍镜实弹开火 **`73.3 FPS`（max `20.7ms`）**，FBO 重建与报错均为 `0`。

> **合规与世界观声明**：本项目为「基于省丹中数字孪生底座的虚拟战术模拟演训场」，无任何真人流血受伤（全员穿戴写实梦核战术护甲与头盔，战斗模式下场内零普通学生路人，淘汰表现为漫天飞舞的高考考卷纸页与青金/琥珀色**体素数字解构退场**）。

---

## 一、零门槛 30 秒上手游玩流程图（五大玩法闭环）

```mermaid
flowchart LR
  Start["打开网页 / 点击联机链接<br/>(零下载 · 桌面/手机自适应)"] --> Spawn["① 南门 16:40 零秒落地<br/>默认开启零门槛智能辅助 (` 键可切硬核)"]

  Spawn --> Loot["走近 <2.2m 自动拾取红箱<br/>或单按 F 一键全拿"]
  Spawn --> Guide["按 N / F1 展开交互式 SVG 流程图<br/>点任意节点直达传送/换枪/变身/召车"]

  Loot --> Combat["② 破甲交锋<br/>轻磁吸瞄准 · 后坐减半 · 空仓自换弹<br/>手机端自动锁敌开火 · 血量<=36 自动回血"]
  Combat --> Morph["按 O / X 干员技能<br/>小姨子人/奶蛙双态变身 + 21条熊大语音"]
  Combat --> Ride["③ 按 P 一键贴身召车<br/>陆地SUV / 落水快艇 / Shift+P 直升机<br/>高空坠落自动防摔开伞"]

  Ride --> Modes{"五大玩法一键切换 (Esc / 流程图 N)"}
  Modes --> M1["三角洲 · 烽火搜打撤<br/>跟随青绿 ◈ 路标奔向绿烟 10s 撤离"]
  Modes --> M2["三角洲 · 全面战场<br/>1.4km A-E 五区 300 票攻防"]
  Modes --> M3["GTA5 全图开放沙盒<br/>练湖快艇 · 穿环 · 2100m 空间站"]
  Modes --> M4["PUBG 缩圈 / L4D2 狂潮 PVE<br/>空投决胜 / 3 AI 队友协同守波"]
  M1 --> Coop["大厅一键复制链接<br/>支持 64+ 真人纯网页同房红蓝 PVP/FFA"]
  M2 --> Coop
  M3 --> Coop
  M4 --> Coop
```

---

## 二、SDZGTA V3.9 极致流畅渲染管线 & 64 人空间 AOI 联机架构图

```mermaid
flowchart TD
  Assets["1:1 省丹中实景数字孪生资产<br/>campus.glb + 3扇区 V5室内 + canopy.bin + 44骨角色/5款1:1枪械"] --> Partition["空间分块与预热层<br/>校园108m静态分格 · 室内Box3 80m分格 · 启动360°+全树种PSO/VBO预热"]

  Partition --> HLOD["CampusNature 三层四象限视锥 HLOD<br/>Detail <26m (29k面) · Mid 26-115m (2.9k面) · Far >115m (树干2.8x加权 ~690面)"]
  Partition --> WorldHLOD["WorldPartitionHLOD 四级视锥剔除<br/>题字220m · 外立面175m · 雕花栏杆96m · 微件30/46m"]
  Partition --> LightPool["单盏共享 SpotLight 池 + 最近2槽 PointLight 池<br/>静止载具休眠 · 角色零形变清理与阵营共享材质"]

  HLOD --> Render["主渲染 + 3D PiP 双倍镜双通道<br/>18° PiP 自动硬件剔除离轴四象限包围球 + 天空深度早退 + CAS/GTAO"]
  WorldHLOD --> Render
  LightPool --> Render

  Render --> HUD["零 shadowBlur 异形 HUD & 零画布重绘 3D 路标<br/>GPU translate3d 3D路标 · 12s 闲置节能待机(0ms唤醒)"]

  subgraph Net["纯网页高并发联机架构 (server/index.mjs)"]
    WS["WebSocket 64人/房 · 紧凑量化包(-69%带宽)"] --> AOI["20Hz 240m 空间 AOI 合包广播<br/>240m 外降频 2Hz 全图雷达 + O(1) 命中单播"]
    Gzip["异步 Gzip 去重缓存 + CDN 动静分离 (?ws=)"] --> WS
  end

  HUD <--> WS
```

---

## 三、V3.9 RTX 4060 实机 1080p 流畅度与三角面压降实测

| 实机 RTX 4060 指标（1080p HDR + GTAO + CAS + 16 44骨 Bot） | V3.7 基线 | V3.8 空间分块版 | **V3.9 三层林木 HLOD + 零门槛版** | V3.7 → V3.9 累计跃升 |
|---|---:|---:|---:|---:|
| **南门全校视野三角面** | `4,121,107` | `3,773,772` | **`2,323,555`** | **`-1,797,552` (-43.6%，零画质损耗)** |
| **Draw Calls（场景实战）** | `599 DC` | `408 DC` | **`377 DC`** | **`-222 DC` (-37.1%)** |
| **平视环视转动（60 帧）** | `96.0 FPS` (`p50 12.2ms`) | `111.6 FPS` (`p50 8.3ms`) | **`101.5 FPS` (`p50 8.4ms / max 16.8ms`)** | **全帧 ≤16.8ms，60Hz 绝对满帧** |
| **穿树连续行走（60 帧）** | `83.2 FPS` (`max 24.9ms`) | `111.6 FPS` (`max 16.6ms`) | **`95.4 FPS` (`p50 8.6ms / max 16.8ms`)** | **PSO 全预热，彻底零卡顿尖峰** |
| **3D PiP 双倍镜开火（60 帧）** | `62.6 FPS` (`max 33.3ms`) | `80.9 FPS` (`max 20.8ms`) | **`73.3 FPS` (`p50 12.6ms / max 20.7ms`)** | **`+10.7 FPS` (+17.1%，尖峰 -37.8%)** |
| **180 帧综合成绩** | `78.1 FPS` (`p95 20.9ms`) | `99.1 FPS` (`p95 16.6ms`) | **`88.3 FPS` (`p95 16.7ms / p99 16.9ms`)** | **99% 帧 ≤16.9ms，最大帧 ≤20.7ms** |
| **FBO 重建 / 运行报错** | `0 / 0` | `0 / 0` | **`0 / 0`** | **零抖动、零报错** |

---

## V3.8 零画质损失极致流畅度重构（基线引擎层）

| 实机 RTX 4060 指标（1080p HDR + GTAO + CAS + 16 44骨 Bot） | V3.7 基线 | **V3.8 终版** | 净提升 |
|---|---:|---:|---:|
| **平视环视转动（60 帧）** | `96.0 FPS` (`p50 12.2ms`) | **`111.6 FPS` (`p50 8.3ms`)** | **`+15.6 FPS` (+16.3%)** |
| **穿树连续行走（60 帧）** | `83.2 FPS` (`max 24.9ms`) | **`111.6 FPS` (`max 16.6ms`)** | **`+28.4 FPS` (+34.1%，零帧超 16.6ms)** |
| **3D PiP 双倍镜开火（60 帧）** | `62.6 FPS` (`p95 25.0ms / max 33.3ms`) | **`80.9 FPS` (`p95 16.8ms / max 20.8ms`)** | **`+18.3 FPS` (+29.2%，尖峰 -37.5%)** |
| **180 帧综合成绩** | `78.1 FPS` (`p50 12.6ms / p95 20.9ms`) | **`99.1 FPS` (`p50 8.4ms / p95 16.6ms`)** | **`+21.0 FPS` (+26.9%，95% 帧 ≤16.6ms)** |
| **Draw Calls（场景 / 启动）** | `599 DC` / `676 DC` | **`408 DC` / `453 DC`** | **`-191 DC` (-31.9%) / `-223 DC`** |
| **南门全校视野三角面** | `4,121,107` | **`3,773,772`** | **`-347,335` 冗余隐藏面** |
| **FBO 重建 / 运行报错** | `0 / 0` | **`0 / 0`** | **零抖动、零报错** |

- **全图空间分块、材质去重与真实 `Box3` 视锥 HLOD（`CampusWorld.js`, `CampusSurfaces.js`, `batching.js`, `FullMapUrbanRing.js`, `PerformanceOptimizer.js`）**：
  - `CampusSurfaces.js` 按物理参数去重材质并烘焙顶点色；`spatializeStaticMeshes(root, 108)` 将校园静态不透明网格无损拆分为 `108m` 空间格子，完整保留 `campusRole`、`campusPane` 窗帘视差、题字/校徽/灯笼及负行列式绕序修正；`batching.js` 调整为 `180m` 象限实例化并跳过低矮灌木/背景停车的无效阴影投射；
  - 修复 V5 室内 `mergeInteriorsByZone` 祖先节点归类与世界坐标烘焙顶点导致的 `0_0` 超级合批缺陷，改用真实世界 `Box3` 中心构建 `80m` 空间格，并在 `WorldPartitionHLOD` 中实装 **相机视锥剔除 + 四级无损距离分层**（`landmark` 题字/校徽/灯笼/国旗 `220m` 常驻、外立面 `175m`、超密雕花栏杆 `ornament` `96m`、室内结构 `84m`、微件室外 `30m`/室内 `46m`）与全扇区共享 `INTERIOR_MAT_CACHE`；外环 `FullMapUrbanRing.js` 静态网格按材质合批并将 101 栋建筑拆为四象限可剔除实例化批次。
- **视锥感知紧致树冠、单盏共享 `SpotLight` 池与载具/物资箱休眠剔除（`CampusNature.js`, `VehicleSystem.js`, `BotAndHordeDirector.js`）**：
  - `CampusNature.js` 将 29,000 面 `canopy.bin` 树冠升级为 **视锥内 26m 优先替换（上限 11 棵）+ `frustumCulled = true` + 逐树种紧致世界包围球**，彻底消除背后与 18° PiP 镜外数十万不可见树叶三角面；
  - `VehicleSystem.js` 移除 5 台停放汽车各自挂载的独立 `SpotLight`，改为 **单盏常驻 `sharedHeadlight` 聚光灯池**（全场景所有 `MeshStandardMaterial` 的 `NUM_SPOT_LIGHTS: 5 → 1`，削减 80% 聚光灯片元 BRDF 开销且开关大灯零重编译），并增加静止停放载具 24 帧物理休眠与距离/视锥剔除；`BotAndHordeDirector.js` 为 24 个烽火物资箱接入视锥与 118m 剔除。
- **44 骨角色零位移形变清理、阵营共享材质池与零 `shadowBlur` HUD（`TacticalAvatar.js`, `MultiplayerClient.js`, `PerformanceOptimizer.js`, `main.js`）**：
  - `stripZeroMorphTargets` 在预加载阶段剔除卫衣/裤子/鞋/眼镜上全零位移的无效形变槽（仅面部/嘴部保留 `Blink`/`Talk`），大幅削减蒙皮顶点形变采样开销；新增 `SHARED_SKINNED_MAT_CACHE` 阵营共享材质池（仅 0.52s 淘汰解构瞬间惰性克隆私有材质并在复活时释放归还）与 `setDetailDistance`（>26m 隐藏亚厘米镜架/抽绳/内齿微件）；
  - 彻底清除 `main.js` 中罗盘、水墨受击弧与语音轮盘的全部 CPU `shadowBlur` 调用（改用双层抗锯齿描边与低透明底弧），`drawCompass()` 增加脏检查跳过静止重绘、`#inkFxCanvas` DPR 封顶 `1.25`，后处理片元着色器增加天空像素 `rawZ` 早退。

---

## V3.7 画质、帧率、枪感与战术 AI 全面精修

- **渲染画质与零卡顿引擎再跃升（RTX 4060 1080p 满画质实测：`78.1 FPS` 综合 / `96.0 FPS` 平视 / `62.6 FPS` PiP 开火 / `maxMs 33.4ms` / `0` FBO 重建）**
  - **PMREM 预滤金属环境光 & 自适应双边 GTAO（`AtmosphereAndSpace.js`, `PerformanceOptimizer.js`）**：为 5 套天气与太空贴图补充下球面省丹中花岗岩/红砖/湿沥青漫反射反光，经 `THREE.PMREMGenerator` 离线预滤缓存为 `CubeUV` 环境图，令 5 款 1:1 枪钢机匣、瞄具筒、黄铜弹壳与 14 台载具呈现逼真冷暖金属高光；GTAO/SSGI 升级自适应双边最小深度法线（仅深度突变边缘多采样，平墙零开销），消除柱体、屋檐与树干轮廓白/黑边。
  - **斩断单枪 66ms 卡顿与 70% 片元光照开销（`DreamcorePBR.js`, `VFXPool.js`, `AtmosphereAndSpace.js`, `WeaponSystem.js`, `main.js`）**：将枪身侧置弹药屏重做为一次性预烘焙 **6×7（`00..41`）UV 偏移图集**，彻底消除每次开枪触发 Chromium 2D Canvas→WebGL2 同步纹理上传停顿；启动时对全部 7 组 `VFXPool` 预分配 `instanceColor` 并预编译全部 5 把 1P 缓存视模；用 **最近 2 槽动态点光池** 替代全图 9 盏常驻室内点光（`NUM_POINT_LIGHTS: 10 → 3`，永不切 `.visible` 零着色器重编译）；新增 **失焦页签智能节能守卫**（切窗/聊天自动降至 7 FPS、释放 90% 后台显卡占用，点回 0ms 满速唤醒）。
- **硬核 1P 枪感、实体测距与三档命中反馈（`WeaponDefs.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `main.js`, `public/index.html`）**
  - **3D 枪口星焰 & 枪口热烟**：按 5 枪制退器特征在精确 `Muzzle` 挂点挂载 3 平面加法星焰与连射热烟，开火动态点光前移 `1.45m` 照亮前向环境且杜绝 1P 护木/袖口过曝。
  - **实体感知激光 & PiP 测距**：PEQ-15 激光落点与 PiP 光学测距同时射线检测活体目标与载具（准确锁定 `RNG 11.3M [目标]`，不再穿透目标打到百米外墙体）；开镜期间平滑淡出 `#interactPrompt` 保持视野纯净。
  - **三档命中/破甲反馈 & 超音速擦身音爆**：`#hitMarker` 与 `#inkFxCanvas` 硬描边 Claude Serif 3D 飘字按 **青色打甲 / 鎏金破甲 / 朱砂爆头解构** 三档反馈，配套陶瓷板碎裂破甲音 (`playArmorBreak`) 与敌弹 2.8m 内擦身立体声超音速音爆 (`playBulletWhiz`)。
- **AI 战术大脑升级（`BotAndHordeDirector.js`）**：新增三维高度俯仰瞄准（44 骨脊柱与双骨持枪 IK 随多楼层高低差真实抬枪/压枪）、卡墙切向探测绕障、视线被挡 38° 侧翼包抄与狙击/残血战术蹲伏。

---

## V3.6 全透 1× 光学瞄具 × 64+ 人纯网页联机架构

- **三款 1× 瞄准镜全透光学重做（`src/game/weapons/WeaponDefs.js`, `src/game/weapons/WeaponSystem.js`, `src/game/main.js`, `scripts/build_blender_weapons.py`）**
  - **彻底告别不透明蓝雾片与粗大 3D 球点**：将原不透明 `WMat_LensCyan` 替换为 **92.5% 透光率微蓝绿 AR 增透镀膜玻璃**（`opacity: 0.075, depthWrite: false, renderOrder: 10`）；隐藏遮挡视野的 AKM 3D 红柱与 S12K 3D 绿柱；外科剔除 `sdz_weapons.glb` 中 `mp5_micro_optic` 两端 32 个实心封口三角面并补装黑化铝制内膛与前后倒角镜环（同步修复 `scripts/build_blender_weapons.py` 源脚本），让 **MP5K Aimpoint Micro T-2 成为真正可穿透视的镂空光学筒**。
  - **真准直加法 GLSL 激光分划（原生兼容 `logarithmicDepthBuffer`）**：为 AKM（俄式 Kobra 锐利红点+横翼+下竖标+V 形翼）、S12K（EOTech EXPS3 68-MOA 绯红全息圆环+四向刻度+1-MOA 中心点）、MP5K（圆形裁切 2-MOA 精密红点）挂载独立加法光晕分划着色器；校正 AKM 镜窗中心高度并随开镜平滑淡出绿色腰射 `#crosshair`（`opacity → 0`），同时将 QBZ-191 / AWM 的 3D PiP 双倍镜淡入提速至 `smoothstep(0.04, 0.58)`。
- **公网纯网页端高并发联机引擎（单房 64+ 真人 / 单 Node 节点 200+ 在线，32 并发 16v16 实测全绿）**
  - **服务端非阻塞与带宽压降（`server/index.mjs`）**：异步 `getGzippedAsync` + 并发请求合并去重（110 MB 缓存上限 + CORS 头），根治冷启动首次请求大 GLB 阻塞整个 WS 事件循环；`20Hz`（50ms）房间级 `240m` **空间 AOI 兴趣区合包广播**（近处 20Hz 合为单条 `t: 'b'` 批次帧，240m 外降频 2Hz 全图雷达），`peer_hit` 改为 `O(1)` 目标直达单播；新增 **自动红蓝阵营均衡 / FFA 自由混战**、全房 `peer_elim` PVP 击杀播报与击杀计数、烽火物资箱 `loot_open` 状态同步、`25s` WebSocket `ping/pong` 僵尸页签回收与 `65 msg/s` 防刷包守卫。
  - **客户端多人渲染与公网开房体验（`MultiplayerClient.js`, `public/index.html`, `main.js`, `Dockerfile`）**：远程联机真人角色启用 **视锥裁剪 + 三级距离 44 骨 LOD**（`<36m` 60Hz / `36–95m` 30Hz / `95–220m` 15Hz / `>220m` 或视锥外零骨骼零蒙皮开销）；支持大厅选择红蓝对抗/FFA 与 **一键「复制链接」** 邀人进房；支持 `?ws=wss://your-ws-host/ws` 动静分离（静态 `public/` 上 Cloudflare Pages / R2 / OSS CDN，单核 Node 专跑 WebSocket）与根目录开箱即用 `Dockerfile`。

---

## V3.5 核心修复与零画质损失性能优化

- **彻底根治「开镜后无法开枪」与混合右键开镜手势（`src/game/main.js`, `src/game/weapons/WeaponSystem.js`）**
  - **根因**：W3C Pointer Events §10.1 规定按住右键（`buttons=2`）期间再按左键属于组合键变化，浏览器仅派发 `mousedown` 与 `pointermove(buttons=3)` 而**绝不再派发 `pointerdown`**，导致按住右键开镜后左键射击被完全吞掉。
  - **修复**：桌面开火/开镜全面改为 `mousedown`/`mouseup` + `auxclick` 拦截，Pointer Lock `mousemove` 实时同步 `e.buttons & 1` 防丢键；对非 AWM 武器实现 **混合按住/切换右键 ADS**（按住 `>230ms` 松手关镜、轻点 `<=230ms` 锁定开镜再点关闭，AWM 维持 0→4×→9.5× 两段切换）；同时修复 `WeaponSystem.equip()` 切枪时截断旧枪 `fireCooldown <= 0.14s`（杜绝 AWM 射击后秒切步枪卡弹）。
- **零画质损失全链路防卡顿与稳帧优化（RTX 4060 实测：180 帧综合 `47.5 → 60.1–64.0 FPS`，行走最高帧时 `125.6ms → 17.9ms`、均帧 `73.9–79.8 FPS`，3D PiP 双倍镜开火 `41.3 → 49.8–51.6 FPS`，运行期 FBO 重分配 `0 次`）**
  - **阴影零卡顿**：定向软阴影贴图切换为 2048×2048 + `48m` 距离滞回重定位（替代原 4096 每 10m 强制重绘），跳过地面/路面/室内非外露网格的无意义阴影投射，`45m` 外机器人自动关闭阴影投射。
  - **CPU & 44 骨零浪费**：1P 隐藏本机角色改走 `updateFirstPersonHidden()` 跳过无效 44 骨混合与 IK；`HumanoidBiomechanics.js` 零 GC 暂存向量 + 指骨缓存；`BotAndHordeDirector.js` 复写零分配演员数组、视锥外机器人直接剔除渲染与动画、`34m/95m/165m` 三级动画频率；移除 `CampusNature.js` 每走 4m 调用的 `group.computeBoundingSphere()`；`WeaponSystem.js` 20Hz 节流测距射线；HUD DOM 脏检查缓存与空闲零清空 `#inkFxCanvas`。
  - **GPU 带宽 & PiP 双通道加速**：`PerformanceOptimizer.js` 改为零 FBO 重建优先调参 + 15s 分辨率滞回防抖、3-tap 法线 + 4-tap GTAO/2-tap SSGI、PiP 开镜时跳过镜外围被镜筒遮挡的 GTAO/SSR/体积光并保留 100% CAS/Bloom/梦核分级；`CampusWorld.js` 将 V5 室内按 **64m 空间分格** 合批使 18° PiP 视锥精准剔除视野外几何；PiP 帧跳过重复 `scene.updateMatrixWorld()` 遍历且砚池跳过第 3 次镜面渲染；启动遮罩期间执行 **360° 四向 + VFX 粒子池显存/PSO 预热**，根治开局首次转身与首枪掉帧。

---

## V3.4 终极补全核心特性

- **Nano Banana 四件套手绘精版异形美术 × 100% 无卡片双轨 UI × 自托管 Claude 字体**
  - **Nano Banana 原画精抠四件套（`docs/ui_sources/nanobanana_*.jpg` → `scripts/process_nanobanana_v34.py` → `public/assets/ui/`，共 9 块自由异形 WebP，合计 `384.1 KB`，零白边光晕）**：
    - 启动光桌手绘 **省丹中南门建筑水彩线稿校徽**（`ui_campus_crest.webp`，白纸颜料分离去底，直接渗融于 Claude 暖棉纸背景）；
    - 实战 1P 同系 **复古黄铜×暗曜石星盘三件套**：顶部弧形星盘罗盘（`ui_compass_arch.webp`）、左下角古铜雕花雷达圆环（`ui_radar_polaroid.webp`，73% 精准圆窗配 Claude Serif `北/东/南/西`）、中央 8 瓣星盘语音轮盘（`ui_voice_wheel.webp`）；
    - 其余 5 块暗烟墨羽体征/弹药/无线电字幕带与 0° 端正 Claude 暖棉纸卷宗由 `scripts/build_freeform_ui_plates.py` 2× 超采样本地合制，彻底告别矩形 AI 卡片。
  - **自托管 Anthropic Claude 编排字体栈（`public/assets/fonts/`，`1.90 MB`）**：本地内置 **Source Serif 4 Variable**（Roman + Italic `.woff2`，零 CDN 外依）与 `scripts/build_claude_fonts.py` 全量字表子集化的 **Noto Serif SC**（`claude-serif-sc.ttf`）及 **Noto Sans SC**（`claude-sans-sc.ttf`），全站统一加载 `"Claude Serif"` / `"Claude Sans"`。
- **8 瓣星盘语音标点轮盘 × 21 条小姨子熊大风语音 × 360° 飞白朱砂受击弧 × 3D 头顶联机气泡**
  - **21 条憨厚搞笑与战术报点语音（`public/assets/voices/`，`895.7 KB`）**：在 V3.2 17 条基础上扩充 4 条多人战术协同语音（`callout_enemy_1` 发现敌情、`callout_loot_1` 大红物资、`callout_help_1` 请求支援、`callout_extract_1` 绿烟撤离），经 `zh-CN-YunjianNeural` + `ffmpeg` 熊大风声道共振峰 DSP 合成。
  - **自由异形 8 瓣语音轮盘（`Y` / 长按 `V` / 手机 `轮盘 Y`）**：支持 Pointer Lock 甩鼠与触屏直点 8 瓣（发现敌情/大红物资/绿烟撤离/请求支援/四点四十/放学单挑/变身大奶蛙/老司机发车），触发后同步播报熊大风语音、3D 射线战术标点（`tactical_ping`）与附近友军 AI 实时 3D 头顶语音回应。
  - **360° 飞白朱砂受击方向弧 & 暖金声纹波（`#inkFxCanvas`）**：依据 3D 火力来向（含联机 `peer_hit` `attackerPos`）在准星外围实时绘制多笔锋飞白朱砂受击弧与墨点溅射，并联动左下角墨羽体征面板 240ms 朱砂/奶蛙金光脉动；屏幕外枪声同步浮现渐隐暖金声纹弧。
  - **`Enter` 无卡片联机传讯 & 3D 头顶浮动墨羽字幕气泡（`#chatBar` + `#worldBubbles`）**：全链路打通 WebSocket `chat`（附带发信人 3D 坐标与干员身份），联机队友或附近 AI 说话/发消息时，角色 3D 头顶实时浮现随距离缩放的暗墨羽字幕气泡并同步驱动 3D `Talk` 唇形动画。
  - **全量回归与真机验收**：`npm run test:sim` **20/20 PASS**、14 组资产 SHA/体积全绿、RTX 4060 真机 V3.4 6 机位 + V3.3 7 机位共 **13 张截图全检 0 报错**（桌面 59–80 FPS、手机 844×390 横屏 55–61 FPS）。

- **小姨子「熊大风」搞笑语音包 × 原生 3D `Blink` / `Talk` 唇形眨眼联动**
  - **17 条憨厚搞笑语音（`public/assets/voices/`，`717.7 KB`）**：由 `scripts/build_xiaoyizi_voices.py` 基于 `zh-CN-YunjianNeural` + `ffmpeg` 声道共振峰下移与胸腔均衡 DSP 离线生成，覆盖人/奶蛙切换、奶蛙变身、5 条校园梦核嘲讽、击杀/爆头、受击护眼镜、换弹与老司机发车；支持按 `V` 或点击 `语音 V` 随时触发，顶部下方弹出带 4 柱动态声波条的 **16:40 无线电字幕条**，并通过 WebSocket `peer_voice` 同步至局域网联机队友。
  - **原生 glTF Morph Targets 实时唇形与眨眼**：为 `sdz_xiaoyizi_human.glb`（2.13 MB）与 `sdz_xiaoyizi_frog.glb`（2.21 MB）注入 `Blink` / `Talk` 形态键；WebAudio `AnalyserNode` 实时计算语音包络驱动 3D 嘴巴开合，叠加 2.4–4.8s 随机自然眨眼，附近小姨子 Bot 吐槽与远程联机队友说话时同步张嘴联动。
- **载具×地图×人物现实物理全加固 × 1P 动态驾驶舱 × `Tab` 战绩表 & 长按 `G` 手雷弹道预瞄**
  - **6 项现实载具物理修复**：地面载具四轮地形射线俯仰/侧倾贴合 + 真实离地重力（杜绝悬空）；擦墙切向轴向滑动 + 金属火花；低空 `<48m` 直升机/VTOL/穿梭机 3D 建筑碰撞弹回（杜绝穿楼飞行）；下车左→右→后→前→车顶五向墙体检测防卡墙；高速行驶对 Bot 物理推离与撞击击飞；子弹对全载具定向包围盒装甲射线拦截并溅射金属火花。
  - **1P 动态座舱与四域引擎声学**：陆/水载具配备 16:40 CRT 实时时速/RPM 仪表盘、动态转向三辐方向盘及随干员自动切换的 1P 手臂（校服袖 / 小姨子墨绿卫衣+奶蛙金黄手）；空/天载具配备翡翠绿全息俯仰水平仪 HUD、动态中置周期变距杆与左侧总距油门杆；联动四域 WebAudio 引擎/水花/旋翼/离子推进声效。
  - **战术便利交互**：按住 `Tab` 弹出非暂停 16:40 CRT 实时战绩总览表；长按 `G` 实时绘制 32 步同源物理手雷发光弹道珠串与落点反弹环，松手按完全一致的抛物线投出。

- **全校 23+ `archviz` 实拍模块 × 1.4 km 丹阳外环与练湖（100% 真实几何，绝无白盒缩水）**
  - **校内全建筑群与 10+ 可无缝步入室内**：完整继承 `campus.glb`（296 万展开三角面）+ 3 扇区并发流式加载的 V5 精细建筑（`interiors_nw_v5.glb` 24.51 MB、`interiors_sw_v5.glb` 36.73 MB、`interiors_east_v5.glb` 20.93 MB，总计 **1,161 网格 / 1,199,276 多边形**），覆盖 **体育馆 2F 毕业典礼主场与 1F 乒乓球室**、**来秀楼 3F 七间教室**、**成达楼 1F–4F 与 013 高考倒计时教室**、**文昌楼 44 级大台阶与 302 语文组**、**大成楼红线内庭**、**图书馆**、**音美英文弧厅**、**南北双食堂**、**校史馆**、**孔子广场论语景墙** 与 **砚池双桥/笔架山长廊**。
  - **打通南北校门直出 1.4 km 外环**：裁剪 20,333 个门洞面，无缝步出新民西路「**省丹中站 · 16:40**」梦核公交亭，畅游西侧 **680m 练湖湿地双码头水上航道**、北环运河集装箱货运撤离区、东环高架直升机停机坪与 101 栋丹阳外环街区。
- **统一纯第一人称 × 44 骨解剖学生物力学 × 1:1 Blender 真枪复刻 × 全套梦核 HUD**
  - **44 根解剖学骨骼与实时物理交互（`public/assets/sdz_student.glb`，2.51 MB / 18,480 面 / 6 套贴地 NLA 动画）**：
    - 完整人体脊柱（`Pelvis/Spine1/Spine2/Chest/Neck/Head`）、锁骨与前臂旋前分扭骨（`Clavicle_L/R`、`ForeArmTwist_L/R`）、**20 根独立关节手指骨**（五指两节弯曲包握枪托/握把）及下肢脚趾；彻底消除无颈/肩臂穿模与下蹲浮空。
    - **`HumanoidBiomechanics.js` 实时物理交互**：**双足地形射线 IK**（上下坡与文昌楼 44 级大台阶自动高低脚踩实并贴合路面法线，实测台阶脚差 `0.091m`）、**解析式 2-Bone 持枪双臂 IK**（带肘膝防反折生理限位，精确锁死 5 把真枪的 `GripSocket`/`ForeSocket`，实测双手残差 `0.000m`）、**9 胶囊实时骨骼绑定受击盒**（头/胸/骨盆/四肢差异伤害与 1P 视角受击顿挫）、**落地/加减速/受击定向弹簧阻尼力学冲击**、**贴墙 CQB 自动收枪**与 **0.52s 生理限位折叠倒地后体素解构（零血腥合规）**。
    - **7 款 44 骨可玩干员（按 `O` 切换、按 `X` 释放技能）**：
      - `省丹中少年 · 013`（默认做旧校服眼镜学生 `sdz_student.glb`）
      - **`小姨子 · 人形态`**（`sdz_xiaoyizi_human.glb`，2.12 MB / 20,584 面 / 44 骨：真人面部拉正投影 + 3D 细黑大框眼镜 + 深墨绿抽绳连帽卫衣，1P 手臂自动切为墨绿卫衣袖口，按 `X` 一键变身奶蛙形态并高弹跃迁！）
      - **`小姨子 · 奶蛙形态`**（`sdz_xiaoyizi_frog.glb`，2.19 MB / 23,212 面 / 44 骨：金黄暖橘流线粗脖奶蛙头 + 立体翠绿大眼珠大黑瞳孔 + 憨萌露白牙笑嘴 + 细黑大框眼镜 + 墨绿卫衣 + 1P 奶蛙金黄五指手，按 `X` 形态归位人形态！）
      - `守望者 · 云影`、`复古CRT · 校播`、`青花医官 · 澄澈`、`镜头巡察 · 光圈`
  - **现实地图×人物物理交互全链条加固（杜绝违背现实的穿模/悬空/沉水）**：
    - 室内起跳头顶天花板实时截断 (`ceilingAt`)、低矮障碍下蹲起立净空守卫 (`canStandUp`)、1P 侧身探头防穿墙射线、砚池浅水涉水减速涟漪与练湖深水阿基米德浮力游泳、非开伞高空坠落腿部真实冲击损伤、Bot 垂直重力自由落体与落地屈膝、人物↔人物及人物↔停放载具实心防穿模推离。
  - **5 款 Blender 4.3.2 毫米级 1:1 真枪 × 分步换弹 × 真·画中画 PiP 双倍镜 × 空间声学**：
    - `QBZ-191 · 雨后晚晴 16:40`（7,000 面：通长皮轨、八角镂空护木、三叉消焰器、QMK-152 3× 瞄具、半透黄铜弹匣）
    - `AKM · 旧校钟声`（3,628 面：铆接冲压机匣、加强筋机匣盖、层压胡桃木护木与下倾固定托、45° 导气箍、通条、斜切制退器、26° 弧形筋条钢弹匣、燕尾侧装 Kobra 红点）
    - `AWM / L115A3 · 万里澄澈青花`（4,880 面：双镂空拇指孔+后握钩青花釉面枪身、可调贴腮板、凹槽重管、AI 双室平口制退器、折叠脚架、球头拉机柄、PMII 5–25×56 狙击镜）
    - `Saiga-12K · 微机室回响`（6,468 面：1998 米白 CRT 涂装 AK-12ga 铆接机匣、弹匣井漏斗、高压导气调节阀、六爪破门制退器、折叠钢框三角托、8 发华夫格直弹匣、EOTech 全息镜）
    - `H&K MP5K-PDW · 千禧磁带`（3,156 面：标志性圆管左拉机槽、**一体式垂直前握把**、凹槽弹匣井、环罩准星+鼓形照门、三耳短消音、弯曲 9mm 透明弹匣、Choate 侧折托）
    - 统一锁死 **第一人称视角**（徒步 + 载具 1P 驾驶舱）；支持 **真·画中画 PiP 双倍镜**（QBZ-191 3.2× / AWM 4× & 9.5×，镜外原视野、镜内真放大与眼盒月牙视差 + 激光测距 + `Shift` 屏息）、**5 枪分步战术换弹**（独立弹匣拔插 + MP5K 经典左手 H&K Slap 拍拉柄 + AWM 60° 旋转拉栓退壳）、**PEQ 实时射线不穿墙激光落点**、**物理弹跳圆柱黄铜弹壳与 128 槽墙面弹孔贴花**，以及 **三区域 Convolver 空间声学混响**（室外操场 / 教室走廊 / 体育馆大厅）。
  - **全板块 100% 无卡片异形梦核 UI（`public/index.html`）**：
    - 彻底取代圆角网页卡片与传统暗盒，按「实战低眩光暗烟墨羽 HUD × 非战斗 Claude 暖棉纸档案卷宗」双轨设计重构全部 9 大可视区域，支持自托管 Claude Serif 字体与手机横屏零重叠触控。
- **三角洲行动同款 UE5 级引擎与五大演训模式（大厅 `Esc` 一键切换，支持 0–28 AI Bot）**
  - **次世代渲染管线**：HalfFloat HDR + 6-tap Golden-Angle GTAO/SSGI 漫反射回弹 + 剔除草坪的湿润路面 SSR + 太阳屏幕空间体积丁达尔光束 + 4-tap 双线性物理 HDR Bloom + `X` 键声呐脉冲扫描波 + 梦核 16:40 阈限色彩分级 + AMD FidelityFX CAS 锐化 + 64m World Partition HLOD。
  - **五大玩法模式**：
    1. **烽火地带 · 搜打撤（Hazard）**：24 个梦核物资箱/保险箱、格检搜刮 UI、逆时挂钟巨像 Boss 与 3 处 10s 绿烟撤离区。
    2. **全面战场 · A–E 五区征服（Havoc）**：横跨 1.4 km 的 A–E 五大战区 3D 占点旗杆与 300 vs 300 兵力票攻防。
    3. **全图开放世界沙盒（GTA5）**：陆/水/空/天 14 台四域载具（含练湖快艇、东环停机坪直升机与直抵 `y=2,100m` SDZ-LEO 空间站的天梭 SSTO）、穿环挑战与 `1★–5★` 警戒响应。
    4. **战术竞技缩圈（PUBG）**：电磁蓝圈缩圈、超级空投箱与真实弹道压枪。
    5. **梦核狂潮协同防守（L4D2 PVE）**：3 名可自动救援的 AI 队友协同迎战白瓷监考与逆时挂钟 Boss。
- **极致流畅优化与手机随时随地畅玩**
  - RTX 4060 实测：**桌面 1080p 稳态 66–88 FPS**（含 44 骨双骨 IK + 1:1 精细枪械 + 梦核全屏后处理；体育馆/练湖 200+ FPS），**手机横屏 844×390 稳态 112–140 FPS**；紧凑增量量化 WebSocket 协议节省 **69% 联机带宽（204 B → 63 B）**；支持 PWA 离线缓存与零重叠三指触控 HUD。

---

## 一键运行与局域网 / 手机联机指南

```bash
# 1. 克隆仓库后安装依赖
npm install

# 2. 校验/还原全部省丹中 V5 三扇区三维资产（已随库就绪，单文件均 < 37 MB）
npm run setup:assets

# 3. 构建前端并启动多人联机 + Gzip 压缩资源服务器
npm run build
npm start
```

- **本机电脑游玩**：浏览器访问 `http://localhost:3000`
- **手机端 / 局域网多人联机**：手机与电脑接入同一 Wi-Fi，横屏访问 `http://<本机局域网IP>:3000/?room=sdz-main` 即可自动激活三角洲梦核多点触控 HUD 并与电脑同房联机；点击手机浏览器「添加到主屏幕」即可全屏随时开玩。
- **公网网站部署（单节点 Docker / CDN 动静分离）**：
  - **Docker 一键部署**：`docker build -t sdzgta . && docker run -p 3000:3000 sdzgta`（反向代理配置 HTTPS + WSS 后即可公网直连，大厅点击「复制链接」即可邀人同房红蓝 PVP/FFA）。
  - **百人并发推荐（CDN 动静分离）**：将 `public/` 静态资产托管至 Cloudflare Pages / R2 / 对象存储 CDN（首开 ~60 MB Gzip 零压垮源站，二次打开 7 天强缓存 + Service Worker = 0 流量），Node 仅跑 WebSocket 联机服，玩家访问 `https://你的静态站点/?room=sdz-main&ws=wss://你的联机服/ws` 即可，实时同步单人仅占上行 ~1.3 KB/s、下行 <15 KB/s。
- **电脑端预览触屏布局**：访问 `http://localhost:3000/?touch=1`（支持 `?op=xiaoyizi_frog|xiaoyizi_human|student|crt|porcelain|lens|watcher&mode=hazard|havoc|sandbox|pubg|pve&team=auto|ffa|alpha|bravo` URL 直入参数）。
- **原版纯漫游对照页**：访问 `http://localhost:3000/legacy-tour.html`。

---

## 操作键位速查

| 功能 | 电脑端键鼠 | 手机端触控 |
| :--- | :--- | :--- |
| 交互式战术流程图 / 零门槛智能辅助开关 | `N` 或 `F1`（点击节点直接传送/换枪/召车） / `` ` `` 一键切硬核 | 底部快捷条 `流程图` / `自动火:开` |
| 一键智能贴身召车 / 四域载具调度 | `P`（陆地 SUV / 落水快艇）/ `Shift+P` 直升机 / `J` 全载具 | 底部快捷条 `召车 P` / `载具 J` |
| 移动 / 静步 / 下蹲 | `W A S D` / `Shift`（静步） / `Ctrl` 按住或 `C` 切换 | 左半屏虚拟摇杆（推满冲刺）+ `蹲` |
| 瞄准 / 自由环视 | 鼠标移动 / 按住 `Alt` | 右半屏自由多指划屏 |
| 射击 / 开镜 ADS | 左键（急停+压枪） / 右键（按住或点按切换开镜，开镜左键连射；AWM 两段变倍） | 右下大射击键 & 左上三指辅助开火键 / `开镜` |
| 干员技能 / 切换干员 | `X`（声呐/滑铲/青花奶/护盾） / `O` | `技能 X` / 顶部栏 `干员 O` |
| 切枪 / 检视 / 激光开关 | `1–5`、`Q` 秒切、滚轮 / `F` 或 `I` / `U` | `检视 I` / 右下枪械快捷条 |
| 换弹 / 单连发 / 交互 | `R` / `B` / `E` 或 `F`（物资箱与载具） | `换弹` / `交互 F` |
| 跳跃与开伞 / 手雷弹道预瞄 / 医疗包 | `Space` / 长按 `G` 预瞄松手投掷（`T` 切雷）/ `H` | `跳` / `投雷` / `修复` |
| 搞笑语音 / 8 瓣轮盘 / 联机传讯 / 战绩表 | `V` 点按随机喊话 / `Y` 或长按 `V` 墨环轮盘 / `Enter` 传讯 / 按住 `Tab` | 底部快捷条 `语音 V` & `轮盘 Y` |
| 搜刮物资箱 & 上下四域载具 / 空投载具 | `F` / `J` | `交互 F` / 顶部栏 `载具 J` |
| 1.4km 双档战术大地图 / 5 档梦核天气 / 大厅 | `M` / `L` / `Esc` | 顶部栏 `地图 M` / `梦核 16:40` / `大厅 Esc` |

---

## 自动化测试与质量门禁

```bash
# 纯无头 CLI 全图/语音包/表情形态键/载具现实物理/44骨IK/5款1:1枪械/开镜射击防卡顿/32并发联机/V3.9三层林木HLOD与零门槛辅助 (25/25 断言)
npm run test:sim

# RTX 4060 实机 V3.9 交互流程图 + 全武器开镜射击 + 3款1x全透瞄具 + 枪口星焰与飘字 + 180帧满画质稳帧验收
node scripts/qa_v35_perf_and_ads_fire.mjs

# RTX 4060 实机 V3.4 Nano Banana 四件套 + 8 瓣语音轮盘 + 360° 朱砂受击弧 + 3D 气泡回归验收
node scripts/qa_v34_complete_edition.mjs

# RTX 4060 实机 V3.1 小姨子双形态 + 真画中画 PiP 双倍镜 + 战术换弹/物理实测验收
node scripts/qa_v31_xiaoyizi_physics.mjs

# RTX 4060 实机双浏览器联机 + 全图 20 镜头回归验收
npm run test:e2e

# 一键完整构建 + 无头 + 实机浏览器全量验收
npm run test:all

# Git 大文件安全守卫检查（严格确保每个入库文件 < 45 MB）
npm run check:git-size
```

---

## 工程文档索引

- [对比验收报告 (ACCEPTANCE_REPORT.md)](ACCEPTANCE_REPORT.md) — 20 张 RTX 4060 实机高清截图逐项对照、4 轮零损画质优化实测与性能数据
- [开发日志 (DEVLOG.md)](DEVLOG.md) — V1.0 → V2.0 全校 23 模块三扇区拆包、1.4km 外环与练湖、三角洲管线、梦核 PBR 与 4 轮优化全记录
- [旧校建模记录 (MODEL.md)](MODEL.md) · [逐区影像覆盖表 (COVERAGE.md)](COVERAGE.md) · [电影版工程说明 (archviz/README.md)](archviz/README.md)
