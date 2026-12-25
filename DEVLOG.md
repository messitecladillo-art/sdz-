# SDZGTA 开发与工程迭代日志 (DEVLOG)

## V1.0 基线（省丹中核心数字孪生底座与三大模式）
- 完成基于 `https://github.com/messitecladillo-art/sdz` 原始室外 `campus.glb`（32.11 MB，296 万展开三角面）+ `canopy.bin` + `contact.jpg` + 四大核心室内（成达楼、文昌楼、南北双食堂）的 V1.0 交付，排除 `102.59 MB` 的 `archviz-job.zip`，建立 `check_git_size.mjs`（45 MB 硬红线）与 `restore_assets.py` 一键资产校验还原。

---

## V2.0 全面升级：全图 1.4km 拓展 × 写实梦核干员与武器 × 三角洲同款引擎

### 1. 全校 23+ `archviz` 模块无损导出与三扇区 `< 45 MB` 架构 (`scripts/build_tactical_glb.py`)
- 通过无头 **Blender 4.3.2** 全量激活源仓库 `archviz` v2/v3/v4 全部 23+ 室内外精细模块（新增**体育馆 2F 毕业典礼主场 + 1F 乒乓球活动室**、**来秀楼 3F 七间教室样段**、**大成楼端塔与十一柱红线庭院**、**图书馆**、**音美教学翼英文弧厅**、**校史馆**、**孔子广场论语景墙**、**砚池环青/锁翠双桥与笔架山读书长廊**、**北门自行车库**等）。
- **解决 GitHub 单文件体积上限的关键取舍**：
  - 全量合并为单西区 GLB 时体积曾达 `103.66 MB` → 排查发现离线 Cycles 纯藤蔓/苇草叶片点云（`石缝垂藤`、`植生浮岛与岸苇`、`常青藤`等，校内室外已由 `campus.glb` + GPU `canopy.bin` 渲染）及场外工作台（`min_z < -15`）占去超 27 MB。
  - 保留 **100% 建筑与室内实拍几何**，关闭冗余 UV（`export_texcoords=False`）并保持共享网格实例化（`export_apply=False`），拆分为 3 个严格 `< 45 MB` 的扇区文件支持 3 路并发 HTTP Gzip 流式加载：
    - `public/assets/interiors_nw_v5.glb`：**24.51 MB**（352 网格）
    - `public/assets/interiors_sw_v5.glb`：**36.73 MB**（112 网格）
    - `public/assets/interiors_east_v5.glb`：**20.93 MB**（697 网格）
    - 合计 **1,161 网格 / 1,199,276 多边形**，元数据写入 `public/assets/interiors_manifest.json`。

### 2. 1.4 km × 1.4 km 丹阳外环与 680m 练湖湿地 (`src/engine/world/FullMapUrbanRing.js` & `CampusCollider.js`)
- 扩建至 `1.4km × 1.4km` 全图：在 `CampusCollider.js` 中将南/北校门及体育馆/来秀楼 3F/图书馆门洞按毫米级包围盒裁剪（`minY: 0.24` 保留沥青路面并打通门扇，累计 `20,333` 门洞裁剪面、`2,375,840` 碰撞面、`213,992` 楼板），并在南门坡道采用两段缓坡（`-0.22m` → `-0.50m`）解决 0.62m 台阶落差阻挡，实现从校内无缝徒步/驾车驶出新民西路外环。
- 建成新民西路主干道与发光梦核公交站「**省丹中站 · 16:40**」、西侧 **680m 练湖湿地**（定制动态波纹水面着色器 + 木栈道 + 双亲水快艇码头）、北环运河集装箱货运撤离区、东环高架直升机停机坪与 101 栋实例化外环丹阳街区建筑；加入 `typeof document === 'undefined'` 保护，确保 Node 无头模拟零报错。

### 3. 三角洲行动同款 UE5 级渲染引擎与 Tactical HUD (`PerformanceOptimizer.js`, `AtmosphereAndSpace.js`, `public/index.html`)
- **后处理渲染管线 (`createDeltaPostPipeline`)**：HalfFloat HDR 离屏目标 + 6-tap Golden-Angle GTAO/SSGI 漫反射回弹 + 剔除绿色草坪的湿润沥青/挑空大厅 SSR 近似 + 太阳屏幕空间体积丁达尔光束 + 4-tap 双线性物理 HDR Bloom + `X` 键深度缓冲青光声呐脉冲扫描波 + 梦核 16:40 暖杏/青灰阈限色彩分级 + AMD FidelityFX CAS 对比度自适应锐化。
- **World Partition 64m 空间分块 HLOD (`WorldPartitionHLOD`)**：按微件（46m）/ 室内建筑结构（88m）/ 室外地标与连廊（185m）三级距离自动流式显隐，配合启动阶段 `renderer.compile()` 着色器预热消除首次卡顿。
- **三角洲战术 HUD**：顶部 360° 实时声纹罗盘 Canvas（枪声/载具/脚步方位动态波动）、左下 SVG 部位完整度小人 + 干员专属 `X` 技能状态条、烽火地带物资箱格子检索面板、全面战场 A–E 五区进度条、支持 `1.4km / 校内` 双档缩放的 Canvas 战术大地图与 PWA `sdzgta-v2-assets` 缓存。

### 4. 写实梦核干员、敌怪与 45–55 部件 PBR 枪械 (`DreamcorePBR.js`, `TacticalAvatar.js`, `WeaponDefs.js`, `WeaponSystem.js`)
- 构建 9 张程序化缓存 PBR 纹理（尼龙织物、蓝白校服布纹、枪钢凹凸、胡桃木纹、青花瓷釉面、CRT 扫描线青光瞳孔、013 云彩面罩、逆时教室挂钟表盘、`SDZ-013` 校园 IC 卡）与实时动态 Canvas OLED 弹药计数纹理。
- **4 款写实梦核干员 (`O` 键切换)**：`watcher`（FAST 头盔 + 013 云彩面罩，声呐脉冲扫描）、`crt`（1998 米白 CRT 显示器头 + 发光青瞳 + 兔耳天线，电磁干扰）、`porcelain`（青花陶瓷盔 + 悬浮青花医疗无人机，全队修复）与 `lens`（单反光学镜头环头盔，全息护盾）；配合白瓷监考守卫与逆时挂钟 Boss，淘汰时由 `VFXPool` 喷射漫天飞舞的高考考卷纸页（InstancedMesh）与青金体素光粒。
- **5 款 45–55 部件梦核武器**：`QBZ-191 · 雨后晚晴 16:40`、`AKM · 旧校钟声`、`AWM · 万里澄澈青花`、`S12K · 微机室回响`、`MP5K · 千禧磁带`。1P 视模配备沿骨骼矢量无缝衔接的黑色战术手套与校服袖口双臂、侧置实时 OLED 弹药计、半透明烟熏弹匣与 5 枚可见黄铜弹头、往复跳壳枪机、PEQ-15 可见激光（`U`）、物理摇摆 `SDZ-013` IC 卡吊牌与 3.2s 电影级武器检视动画（`I`）。

### 5. 五大玩法模式与 `-69%` 紧凑增量 WebSocket 联机协议 (`BotAndHordeDirector.js`, `VehicleSystem.js`, `MultiplayerClient.js`, `server/index.mjs`)
- 完整集成 5 大模式：`hazard`（烽火地带：24 个偏移物资箱/保险箱、估值背包、3 处 10s 绿烟撤离区、2 台逆时挂钟 Boss）、`havoc`（全面战场：1.4km A–E 五区 3D 占点旗杆、300 兵力票攻防）、`sandbox`（全图沙盒）、`pubg`（缩圈空投）与 `pve`（L4D2 梦核狂潮协同防守）。
- 升级多人状态同步为紧凑量化差分协议（`t: 's'` → `t: 'ps'`，仅在变化或 2Hz 心跳时发送量化定点整数，同步完整 `operatorId`），单帧 WS 负载由 `204 B` 降至 **`63 B`（-69%）**，同时向后兼容旧版 JSON 状态帧。

### 6. 四轮自主实机视觉自检与极致性能优化（无损画质）
- **Round 1 审计发现 8 项问题**：南门高达 `1,896 DC`；手机横屏顶栏换行与罗盘重叠；玩家偶发与物资箱重叠出生；SSR 误把枯黄草坪反射如玻璃；远程联机对手未同步 `operatorId`；1P 左臂袖口与手腕存在视角断层；新民西路公交亭与入口缓坡轻度重影；3P 角色腿部与背部标识辨识度不足。
- **Round 2–4 逐项根治并实测验证**：
  1. 3P 武器 45 部件合批缓存为 4 DC + 干员躯干四肢合批 + 14 台载具静态车体材质合批 + 校园 `batching.js` 扩格至 125m + 远距物资箱/Bot/载具剔除 → 南门总 Draw Calls 从 **`1,896 DC` 暴降至 `694 DC`（-63.4%）**。
  2. `WeaponDefs.js` 新增 `addOrientedLimb` 通过 `quaternion.setFromUnitVectors` 沿掌心→腕部→肘部骨骼矢量建模，经 `15_dreamcore_weapon_inspect.png` 视觉复查实现零断层自然握持。
  3. 移除 WebGL2 离屏 `HalfFloat + DepthTexture` 双次 1080p MSAA `blitFramebuffer` 带宽瓶颈，保留全分辨率 HDR + AMD FidelityFX CAS + 6-tap GTAO/SSGI + 体积光径向早退 + 4-tap 双线性 Bloom，经 `01_south_gate_dream1640.png` 复查画质零损、建筑边沿锐利。
  4. 最终验收结果：**13/13 无头 CLI 断言（2.25s）+ 20/20 RTX 4060 实机双浏览器 & 手机横屏截图全通过，0 报错，桌面 1080p 稳态 72 FPS（体育馆/练湖 250 FPS、013 教室 203 FPS、省丹中站 193 FPS），手机横屏 844×390 稳态 112–140 FPS**。

---

## V2.1 – V2.2：仿 CS:GO 第一人称重构 × Blender 4.3.2 原生骨骼写实校服男学生定版

### 1. 仿 CS:GO 默认第一人称视角与硬核枪感 (`main.js`, `WeaponSystem.js`, `WeaponDefs.js`, `public/index.html`)
- 默认视角切换为第一人称（`firstPerson: true`，`V` 随时切换 3P），新增 CS:GO 标志性机制：**急停高精度首发（Counter-Strafe 速度判定）**、**确定性 7/T 字压枪散布曲线**、**随扩散实时伸缩的霓虹绿描边动态十字准星**、`Q` 秒切上次武器、`Shift` 静步、`Ctrl` 按住下蹲、AWM 右键两段开镜（2.5x → 8x → 关镜）、`F` 武器检视/交互与鼠标滚轮切枪。
- 1P 视模双臂全面翻新：匹配做旧天蓝/藏青双白条纹校服袖口、罗纹袖口、露指防滑射击手套（可见自然肤色指节）与左腕发光 `16:40 · SDZ` 电子手表。

### 2. 本地 Blender 4.3.2 原生建制高精度校服男学生骨骼资产 (`scripts/build_blender_student.py` → `public/assets/sdz_student.glb`)
- 依据定稿六视图（`docs/character_sheets/sdz_student_6view.jpg`），使用本地无头 **Blender 4.3.2** 纯程序化雕塑并绑定 `public/assets/sdz_student.glb`（**2.36 MB / 17,376 三角面 / 11 套打包 PBR 贴图 / 21 根人形骨骼 / 6 套 30fps 循环 NLA 动作**：`Idle`、`Walk`、`Run`、`CrouchIdle`、`CrouchWalk`、`Jump`）。
- 攻克三项关键 Blender/glTF 工程细节：
  1. 无头模式下像素先落盘 PNG 再 `reload()+pack()` 解决全黑贴图问题，分离骨盆纯藏青材质与颈部/耳朵纯肤色材质，将高清人脸投影贴合至雕塑面颅，细银框眼镜与自然微乱刘海清晰可辨。
  2. 在 `TacticalAvatar.js` 中缓存 `GLTFLoader` 去点命名（`UpperArmR`/`ForeArmR` 等）与每个骨骼的 glTF Rest Quaternion，采用**胸腔侧身 25° 战术抵肩 + 精确 FK 求解双手角度**（右手误差 3mm 贴合握把、左手误差 2mm 托护木，俯仰随 `Chest` 整体锁定零漂移，0.80x 真实 81cm 枪长零穿背）并补偿下蹲根高度使帆布鞋底零悬空贴地。
  3. 保留完整程序化 15 关节骨架作为 Node 无头压测回退路径，支持 `student` 默认裸颜眼镜形态及其他 4 套梦核头饰在 `Head` 骨骼上的无缝挂载。
- **V2.2 最终验收**：`npm run test:sim` **13/13 PASS**，`scripts/restore_assets.py` 全 8 项资产 SHA-256 校验通过，`npm run check:git-size` 全部 `< 45 MB`，RTX 4060 实机 `node scripts/qa_v22_character.mjs` 4 张 1080p 1P/3P 视觉核验 `0` 报错（`playerSkinned=true`、`botsSkinned=12`）。

---

## V3.0 全面定版：统一第一人称 × 全界面 16:40 梦核 HUD × 5 款 1:1 Blender 真枪 × 44 骨解剖力学与物理交互

### 1. 五款真枪 Blender 4.3.2 毫米级 1:1 CAD 复刻 (`scripts/build_blender_weapons.py` → `public/assets/sdz_weapons.glb`)
- 彻底废弃程序化几何拼装，使用本地无头 **Blender 4.3.2** 按真实毫米尺度建模并打包导出 **`public/assets/sdz_weapons.glb`**（**3.09 MB / 25,132 三角面**，原生 Three.js `-Z` 前向、`+Y` 朝上坐标系，每把枪配备 `Body`/`Bolt`/`Mag` 分件与 `Muzzle`/`GripSocket`/`ForeSocket`/`SightSocket`/`PeqSocket`/`LcdSocket`/`CharmSocket` 精准挂点）：
  - `Weapon_qbz191`（7,000 面）：通长皮卡汀尼导轨、八角散热镂空护木、三叉消焰器、半透 30 发黄铜观察弹匣、伸缩三角托与 QMK-152 3× 瞄具（带橡胶眼罩与绿色光纤管）。
  - `Weapon_akm`（3,628 面）：铆接冲压蓝钢机匣、加强筋机匣盖、俄式层压胡桃木护木与下倾固定枪托、45° 导气箍与通条、护翼准星、35° 斜切制退器、26° 弧形筋条钢弹匣及燕尾侧装镂空 Kobra 红点。
  - `Weapon_awm`（4,880 面）：AI L115A3 双镂空拇指孔+后握钩青花釉面枪身（有机 fBM 青花卷草纹）、可调黑贴腮板、重型凹槽枪管、AI 双室平口制退器、折叠前脚架、球头拉机柄与 PMII 5–25×56 狙击镜。
  - `Weapon_s12k`（6,468 面）：1998 微机室米白涂装 AK-12ga 铆接机匣、加宽弹匣井漏斗、高压导气调节阀、六爪破门制退器、折叠钢框三角托、8 发华夫格弹匣与 EOTech 全息罩镜。
  - `Weapon_mp5k`（3,156 面）：H&K 圆管左拉机槽与拍击拉柄、**一体式垂直前握把（VFG）**、凹槽弹匣井、环罩准星与鼓形照门、三耳短消音、弯曲半透 9mm 弹匣与 Choate 侧折托。
- 1P 视模同步升级为三指节分段弯曲解剖手（含指甲盖、露指手套及左腕发光 `16:40 · SDZ` 电子表），自动区分 MP5K 垂直前握把包握与步枪 C-clamp 抓握，支持 `Bolt` 往复跳壳与 `SightSocket` 精确开镜居中；3P 角色复用按材质合批的 1:1 枪械副本以维持高帧率。

### 2. 44 根解剖学骨骼学生模型与实时物理力学引擎 (`scripts/build_blender_student.py`, `src/game/physics/HumanoidBiomechanics.js`)
- 升级 `public/assets/sdz_student.glb`（**2.51 MB / 18,480 面 / 44 根无点命名骨骼 / 6 套贴地 NLA 动画**）：修正头颈比例（自然 4.2cm 颈部与斜方肌过渡）、S 形脊柱胸腰段，新增 `Clavicle_L/R`、`ForeArmTwist_L/R`、**20 根两节独立手指骨**与双脚趾，并在 Blender NLA 中直接校正下蹲骨盆高度确保鞋底零浮空贴地。
- 新建零 GC 物理力学模块 **`HumanoidBiomechanics.js`**：
  - **双足地形射线 IK (`solveFootTerrainIK`)**：每帧射线探测左右脚下真实楼板/楼梯/斜坡高差与表面法线，自动压低骨盆并微倾骨盆滚转、调整双膝屈曲与脚踝贴面（文昌楼 44 级大台阶实测脚差 `0.0909m`）。
  - **解析式双骨持枪 IK (`solveWeaponArmsAndFingersIK`)**：配合锁骨前探、前臂 55% 旋前分扭与肘膝生理铰链防反折夹紧，把角色双手精确锁在每把 1:1 真枪的 `GripSocket`/`ForeSocket` 上，同步驱动 20 根手指骨包握扳机护圈与前护木/垂直握把；近墙 `< 0.72m` 自动触发 CQB 收枪回避穿模（RTX 4060 实测双手 IK 残差 **`0.0000m`**）。
  - **9 胶囊骨骼绑定受击与物理冲量 (`raycastAnatomicalCapsules` & `HumanoidImpulseSimulator`)**：将头/胸/骨盆/双臂/双腿 9 个受击胶囊实时绑定到 44 根世界骨骼，支持落地速度压缩弹簧、加减速躯干惯性前倾、受击/爆炸定向弹簧阻尼扭矩后仰、玩家 1P 部位损伤映射，以及 0.52s 关节限位自然倒地后再体素解构（严格零血腥）。

### 3. 统一第一人称锁定与全板块 16:40 阈限梦核 HUD 重做 (`public/index.html`, `src/game/main.js`, `src/game/ui/MobileTouchHUD.js`)
- 全面锁死第一人称玩法（移除 `KeyV`、手机 `视角 V` 按钮及全部 `3P` 状态标签；驾驶地/水/空/天四域载具时自动进入 1P 驾驶舱/瞄准视角）。
- 对用户批注的 4 大界面板块（左上标题、右上控制+击杀播报、左下雷达+生命线框小人、右下弹药+枪槽）连同顶部罗盘、光学瞄准镜、物资箱抽屉与大厅弹窗进行彻底视觉重构，统一采用 **1998 微机室 CRT 扫描线 + 切角取景框 + 暖杏金 `#f2c47e` / CRT 青 `#7ce2ec` / 档案粉笔白 `#f3eee2`** 的中国千禧高中阈限梦核美学。
- **V3.0 最终验收**：`npm run test:sim` **14/14 PASS**、`scripts/restore_assets.py` 全 9 项资产校验通过、`npm run check:git-size` 全部 `< 45 MB`、RTX 4060 实机 `node scripts/qa_v23_dreamcore.mjs` **8/8 张 1080p 与手机横屏截图视觉核验通过（0 报错、桌面 66–88 FPS、`handIkErrR=0`、`handIkErrL=0`、`footIkDelta=0.0909m`）**。

---

## V3.1 全面进化：「小姨子」人/奶蛙双形态 44 骨建模 × 现实物理交互全加固 × 真画中画 PiP 双倍镜 × 分步换弹与空间声学

### 1. Blender 4.3.2 原生「小姨子」双形态 44 骨角色 (`scripts/build_blender_xiaoyizi.py`)
- 依据真人参照照与奶蛙形象，基于统一 44 根解剖学骨骼与 6 套贴地 NLA 动画打造两款独立角色 GLB，并在 `TacticalAvatar.js` 中支持运行时热切换与 1P 卫衣/奶蛙手外观联动：
  - **`public/assets/sdz_xiaoyizi_human.glb`（小姨子 · 人形态，2.12 MB / 20,584 面 / 44 骨）**：-8.8° 校正拉正的高清真人面部投影、自然下颌与后移颈部解剖、零重影 3D 细黑大圆角方框眼镜、蓬松偏分短发、深墨绿抽绳纯棉连帽卫衣（含背后立体帽兜与白T内搭领）、1P 墨绿卫衣袖口；战场按 `X` 键触发「奶蛙变身跃迁」实时切换至奶蛙形态。
  - **`public/assets/sdz_xiaoyizi_frog.glb`（小姨子 · 奶蛙形态，2.19 MB / 23,212 面 / 44 骨）**：鲜亮暖橘→明金黄渐变一体圆锥粗脖奶蛙头、外凸圆润翠绿大眼珠+大黑亮瞳孔与双高光、立体微翘露白牙粉红笑嘴、细黑大框眼镜、蓬松偏分黑短发、墨绿连帽卫衣与金黄五指手（1P 持枪手指同步变为奶蛙金黄手）；按 `X` 键形态归位人形态。

### 2. 地图×人物现实物理交互全链条加固 (`CampusCollider.js`, `BotAndHordeDirector.js`, `main.js`)
- 全面审计并根治 8 项违背现实物理的隐患：
  1. **头顶天花板碰撞 (`ceilingAt`)**：室内起跳实时探测 5.2m 内真实楼板/天花板/门梁（来秀楼 3F 实测精确锁定 `y=11.485m` 吊顶），杜绝头穿天花板。
  2. **低矮障碍起立净空守卫 (`canStandUp`)**：下蹲状态下头顶有桌板/低梁时阻止强制起身穿模。
  3. **1P 侧身探头（Lean）防穿墙射线**：贴墙侧身自动保留 `0.22m` 壁距，彻底杜绝穿墙透视。
  4. **涉水减速与练湖深水阿基米德浮力游泳**：浅水减速 `0.64×` + 脚步涟漪；水深 `> 1.05m` 的深水区浮力托举使头部保持在水面上游泳，杜绝水底陆行。
  5. **高空坠落真实腿部冲击损伤**：非开伞落地垂直速度 `> 9.0 m/s` 时按动能结算双腿损伤与落地缓震（空中按 `Space` 开伞可无伤着陆）。
  6. **Bot 真实垂直重力 (`vy = -12.8 m/s²`) 与落地屈膝**：彻底根治 Bot 走出高台或阳台后凌空悬停漫步问题。
  7. **角色↔角色与角色↔停放载具实心推离**：最小人体半径 `0.64–0.66m` 弹性滑离 + 停放车辆包围圆阻挡（附带 `blocked` 防推墙校核），杜绝互相穿模叠体。
  8. **脚下真实表面材质探测 (`surfaceRoleAt`)**：按石材/木材/草地/水面实时驱动差异化脚步声与黄铜弹壳弹跳音。

### 3. 真·画中画 PiP 双倍镜 × 1P 分步战术换弹 × 三区域空间混响与物理弹壳/弹孔 (`WeaponDefs.js`, `WeaponSystem.js`, `VFXPool.js`, `ProceduralAudio.js`)
- **真·画中画 PiP 双倍镜**：在 `QBZ-191`（QMK-152 3.2×）与 `AWM`（PMII 4× / 9.5×）真实 3D 目镜片上接入独立 `512×512` 离屏放大渲染与对数深度缓冲 GLSL 着色器，保留镜外自然原视野 1:1 枪身，镜内呈现真实光学放大、眼盒视差月牙暗影、发光密位分划、实时激光测距仪与 `Shift` 屏息稳镜。
- **5 把真枪分步战术换弹 & 拉栓**：直接驱动 `sdz_weapons.glb` 独立拆件 `<id>_Mag`、`<id>_Bolt` 与 1P 左右独立手臂组，实现拔匣→插新匣拍实→**MP5K 经典左手 H&K Slap 拍拉柄** / **AWM 60° 旋转拉栓并延时抛出 `.300 Win Mag` 弹壳**。
- **物理弹壳弹跳池 & 墙面弹孔贴花 & Convolver 混响**：`VFXPool` 新增单 Draw-Call 96 枚 3D 圆柱黄铜/赤红 12ga 弹壳地面碰撞弹跳池（触地联动材质多谐波叮当声）与 128 槽持久墙面弹孔贴花池；`ProceduralAudio` 程序化合成室外/走廊/体育馆大厅 3 套真实脉冲响应 `ConvolverNode` 空间混响与 6 阶段机械换弹组音。
- **V3.1 最终验收**：`npm run test:sim` **15/15 PASS（2.02s）**、`scripts/restore_assets.py` 全 11 项资产校验通过、`npm run check:git-size` 438 文件全部 `< 45 MB`、RTX 4060 实机 `node scripts/qa_v31_xiaoyizi_physics.mjs` **7/7 张 1080p 高清截图与现实物理断言全通过（0 报错、桌面 53–83 FPS）**。

---

## V3.2 深度打磨：小姨子「熊大风」搞笑语音包 × 3D `Blink/Talk` 唇形眨眼 × 载具现实物理与 1P 动态座舱 × `Tab` 战绩表 & 手雷弹道预瞄

### 1. 小姨子 17 条「熊大风」搞笑语音包 & 联机语音同步 (`scripts/build_xiaoyizi_voices.py`, `ProceduralAudio.js`, `server/index.mjs`, `MultiplayerClient.js`)
- 离线调用 `edge_tts`（`zh-CN-YunjianNeural`，`rate=-10%`，`pitch=-14Hz`）叠加 `ffmpeg` 声道共振峰下移与胸腔共鸣均衡滤镜（`asetrate=24000*0.885, aresample=24000, atempo=1.08, equalizer 200Hz/640Hz, loudnorm`），在零外部付费 API 依赖下生成 17 条单声道 24kHz MP3 语音与 `public/assets/voices/manifest.json`（总计 **717.7 KB**）。
- `ProceduralAudio` 新增 `preloadVoices`、防刷屏冷却 `playVoice`、基于 `AnalyserNode` 的实时 RMS 振幅提取 `getVoiceAmplitude` 与四域载具连续引擎声学 `updateVehicleAudio`；`server/index.mjs` 新增 `.mp3/.wav/.ogg` MIME 与 WebSocket `voice` → `peer_voice` 广播，局域网/在线队友说话同步触发 3D 唇形与字幕条。
- 界面新增 16:40 无线电声波字幕条 `#voiceSubtitle` 与 `语音 V` 按钮（桌面 + 手机触屏），支持 `V` 键手动喊话及切形态/奶蛙变身/击杀/爆头/受击/换弹/上车/附近小姨子 Bot 吐槽自动触发。

### 2. 原生 Blender 3D 表情形态键 `Blink` & `Talk` (`scripts/build_blender_xiaoyizi.py`, `TacticalAvatar.js`)
- 在 `build_blender_xiaoyizi.py` 蒙皮与细分完成后按材质槽精准注入 `Basis`、`Blink`、`Talk` 原生 glTF Morph Targets：奶蛙形态精确分离 `Mat_XYZ_FrogLowerLip` 实现下唇/粉舌/深红口腔/金色下颌无缝张合与双翠绿大眼眨眼（`sdz_xiaoyizi_frog.glb`，2.21 MB）；人形态精准控制上下眼睑与下颌开合（`sdz_xiaoyizi_human.glb`，2.13 MB）。
- `TacticalAvatar` 经 `SkeletonUtils.clone` 完整保留并收集所有 `morphTargetDictionary`/`morphTargetInfluences`，驱动 2.4–4.8s 随机自然眨眼与实时 WebAudio 语音唇形同步。

### 3. 载具×地图×人物现实物理全加固 × 1P 动态驾驶舱 × `Tab` 战绩与长按 `G` 手雷预瞄 (`VehicleSystem.js`, `WeaponSystem.js`, `main.js`, `public/index.html`)
- 根治 6 项载具物理缺陷：地面车 4 轮射线采样坡度俯仰/滚转贴合 + 真实离地重力；擦墙切向轴向滑行 + 金属火花；`<48m` 低空飞行器 3D 建筑射线/阻挡碰撞反弹（杜绝直升机穿楼）；下车左/右/后/前/车顶 5 候选位墙体射线防卡墙；载具高速撞击 Bot 弹性推离与击飞解构；`raycastVehicles` 接入弹道系统拦截射向车身的子弹并溅射金属火花。
- 构建 1P 动态座舱 `CockpitViewRig`：地面/水面配备低矮引擎盖、16:40 CRT 时速/RPM 仪表盘、三辐转向盘与动态连杆双臂（自动匹配校服袖/小姨子墨绿卫衣与奶蛙金黄手，并通过实时 `setFromUnitVectors` 锁死手腕至驾驶员肘部，经实机视觉复查彻底消除转向穿镜）；空/天配备翡翠绿全息俯仰水平仪 HUD、动态周期变距杆与总距油门杆。
- 新增按住 `Tab` 非暂停 16:40 CRT 实时战绩总览表与长按 `G` 32 步同源物理手雷发光珠串弹道 + 落点双环预瞄（松手按相同初速与反弹参数投出）。
- **V3.2 最终验收**：`npm run test:sim` **17/17 PASS**、`scripts/restore_assets.py` 全 12 组资产校验通过、`npm run check:git-size` 全部 `< 45 MB`、RTX 4060 实机 `node scripts/qa_v32_voice_vehicle_physics.mjs` **6/6 张 1080p 高清截图视觉复查通过（0 报错、桌面 59–83 FPS）**。

---

## V3.3 视觉与字体革命：全板块脱离 AI 卡片式设计 × 自由异形底板 × 自托管 Claude 字体

### 1. 自托管 Anthropic Claude 编排字体体系 (`scripts/build_claude_fonts.py` → `public/assets/fonts/`)
- 内置 **Source Serif 4 Variable**（Roman `claude-serif-latin.woff2` 50.9 KB + Italic `claude-serif-latin-italic.woff2` 51.6 KB，零外链 CDN 依赖）并按全仓库字符串 + GB2312 一级汉字表子集化本地 **Noto Serif SC**（`claude-serif-sc.ttf` 1.09 MB）与 **Noto Sans SC**（`claude-sans-sc.ttf` 794.6 KB），统一通过 `@font-face` 注册为 `"Claude Serif"` 与 `"Claude Sans"`；`server/index.mjs` 增补 `.webp/.woff2/.woff/.ttf` MIME 与强缓存头。

### 2. 7 块自由异形真透明 Alpha WebP 底板 (`docs/ui_sources/nanobanana_compass_arch.jpg`, `scripts/build_freeform_ui_plates.py` → `public/assets/ui/`)
- **Nano Banana 复古黄铜弧形星盘罗盘 (`ui_compass_arch.webp`, 22.4 KB)**：由 Nano Banana 生成并精准透明抠图（后续批量调用因 1 小时 `429 RESOURCE_EXHAUSTED` 配额冷却，其余 6 块底板改由本地 2× 超采样真透明管线高质量合制，零白底残留与零光晕）。
- **「实战低眩光暗烟墨羽 × 档案 0° 暖棉纸卷宗」双轨美学**：
  - 实战 1P HUD（`ui_radar_polaroid.webp` 古铜细环圆盘、`ui_vitals_sketch.webp` 暗墨羽+朱砂竖笔、`ui_ammo_tag.webp` 右锚点炭墨羽+陶土底笔、`ui_radio_ribbon.webp` 电影级两端渐隐墨羽字幕带）兼顾 0 矩形边框与强光路面 >8:1 暖象牙字对比度，彻底消除角落刺眼白块。
  - `src/game/main.js` 重写 `drawCompass()`：按 `ui_compass_arch.webp` 实测抛物线 `y = h*(0.202 + 0.635*nx^2)` 逐刻度切线旋转渲染 Claude Serif 方位标与 3D 声纹/撤离点标记。
  - 启动页与全套弹窗（`#splash`, `#lobbyModal`, `#vehModal`, `#mapModal`, `#scoreboardModal`）采用 `ui_title_emblem.webp` 与 0° 端正 `ui_dossier_sheet.webp` 双层暖棉纸卷宗，所有模式/载具/舆图选项全面改为书册虚线索引行（零 `.card-btn` 矩形卡片）。

### 3. V3.3 最终验收与全量视觉复查
- **18/18 无头 CLI 仿真 QA PASS**（新增第 18 项校验 7 块 WebP 底板、4 份 Claude 字体、HTTP MIME 与无卡片 HTML）；`scripts/restore_assets.py` 全部 **14 组资产校验通过**；`npm run check:git-size` 扫描 **494 个文件全部严格 `< 45 MB`**。
- **7 机位 RTX 4060 真机 GPU 视觉自检（`scripts/qa_v33_freeform_ui.mjs`）全部通过并逐张 `read_file` 人工复查**：覆盖启动光桌、1P 全实战 HUD+小姨子奶蛙语音、Esc 演训总卷、J 四域载具卷宗、M 1.4km 舆图、Tab 演训名册+F 墨羽搜刮单、以及 844×390 手机横屏无重叠触控 HUD（**4 份 Claude 字体全部 `loaded`，`compassArchWidth=760`，桌面 60–68 FPS，手机 43 FPS，0 报错**）。

---

## V3.4 终极补全版 (`/goal 补全`)：Nano Banana 四件套星盘底板 × 8 瓣语音轮盘 × 360° 飞白朱砂受击弧 × 3D 联机气泡 & 21 条语音包

### 1. Nano Banana 四件套手绘精版底板与零白边透明抠图 (`scripts/process_nanobanana_v34.py`, `docs/ui_sources/`)
- 配额冷却恢复后调用 Nano Banana 补齐 3 张高精度自由异形原画并留档至 `docs/ui_sources/`，与 V3.3 的 `nanobanana_compass_arch.jpg` 构成完整四件套：
  - **`ui_campus_crest.webp` (608×250, 76.2 KB)**：省丹中南门悬挑门楼+红灯笼+彩旗+金黄银杏叶水彩线稿；采用真实白纸颜料解混算法（Color-to-Alpha Pigment Unmixing）将纯白纸底完全剥离，直接渗融于 Claude 暖棉纸启动光桌零边缝。
  - **`ui_voice_wheel.webp` (560×560, 80.1 KB)**：复古黄铜雕花与暗曜石 8 扇区星盘圆环（精确 22.5° 偏置分割使正北 0° 居中落瓣，暗玻璃保持 88% 温和透光），经内外双源泛洪去底 + 边界向内去光晕处理，暗/亮背景双侧实检零白边。
  - **`ui_radar_polaroid.webp` (400×400, 45.3 KB)**：同系复古黄铜雕花罗盘雷达圆环，居中缩放至精确 `73%` 圆形内孔无缝贴合 `.radar-viewport`，加盖 Claude Serif 朱砂 `北` 与象牙白 `东/南/西` 方位标。

### 2. 21 条熊大风战术语音包 × 8 瓣轮盘 × 360° 飞白朱砂受击弧 × `Enter` 联机传讯与 3D 头顶气泡 (`scripts/build_xiaoyizi_voices.py`, `server/index.mjs`, `MultiplayerClient.js`, `main.js`, `MobileTouchHUD.js`)
- `build_xiaoyizi_voices.py` 扩增 4 条团队战术报点（`callout_enemy_1`、`callout_loot_1`、`callout_help_1`、`callout_extract_1`），总计 **21 条 MP3 + `manifest.json`（895.7 KB）**，支持增量跳过已生成音频。
- `server/index.mjs` 与 `MultiplayerClient.js` 全链路升级：`peer_hit` 附带 `attackerPos` 3D 坐标驱动联机受击方位弧，`ping` 与 `voice` 透传战术标签，完整实装 `chat`（`pos + operatorId + text`）收发与联机队友 3D 唇形联动。
- `main.js` 新增四大交互模块：
  1. `#inkFxCanvas` **360° 飞白朱砂受击弧 + 渐隐暖金声纹波**（按 `relAngle = atan2(dx, -dz) + player.yaw` 实时跟踪 3D 威胁方位；首轮审图捕获 `se.ttl` 误读导致的黑弧缺陷并立即修为 `se.life` 渐变暖金笔触）；叠加 `.delta-vitals-wrap` 240ms 朱砂/奶蛙金光脉动。
  2. `#voiceWheel` **8 瓣星盘语音标点轮盘**（`Y` / 长按 `V` / 手机 `轮盘 Y`，兼容 Pointer Lock 鼠标增量与触屏直点，落瓣光晕精准锁定在 `r=109..232` 暗玻璃扇区内不压黄铜边环），触发后联动 3D 标点与附近 AI 队友实时头顶文字回复。
  3. `#chatBar` **无卡片 `Enter` 传讯条** 与 `#worldBubbles` **3D 头顶投影暗墨羽浮动字幕气泡**（实时跟随联机队友与说话 AI 头顶坐标投影并按距离缩放/背面裁剪）。

### 3. V3.4 终极验收结果
- **20/20 无头 CLI 仿真 QA PASS（2.35s）**（新增 Check 19 校验 21 条语音 + 9 块底板 + 轮盘/受击/气泡 DOM；Check 20 校验 4 客户端 WebSocket 实时 `chat` 与 `peer_hit.attackerPos` 转发）；`scripts/restore_assets.py` **14/14 资产组全绿**；`npm run check:git-size` 511 文件全 `< 45 MB`。
- **13 张 RTX 4060 真机 GPU 截图全通过并逐张 `read_file` 复核（0 报错）**：V3.4 6 机位（桌面 59 FPS、手机 844×390 横屏 55–61 FPS）+ V3.3 7 机位全量回归（桌面 64–80 FPS）。

---

## V3.5 专项攻坚：彻底修复「开镜后无法开枪」× 零画质损失全链路防卡顿与帧率跃升

### 1. 根治桌面端「开镜后无法开枪」与 AWM 切枪冷却锁定 (`src/game/main.js`, `src/game/weapons/WeaponSystem.js`)
- **精确根因**：原桌面输入监听 `canvas.addEventListener('pointerdown')` 与 `window.addEventListener('pointerup')`。依据 W3C Pointer Events §10.1（Chorded Button Interactions），按住右键开镜（`buttons = 2`）期间再按左键仅触发 `mousedown` 与 `pointermove(buttons = 3)`，**浏览器绝不再触发 `pointerdown`**，导致 QBZ-191/AKM/S12K/MP5K/AWM 在按住右键开镜时完全无法开火；同时 `WeaponSystem.equip()` 未截断旧枪冷却，导致 AWM 开枪后秒切步枪被锁死 `1.35s`。
- **修复方案**：
  - 改用 `mousedown`/`mouseup` + `auxclick` 阻止，左右键均可主动请求 Pointer Lock，并在 Pointer Lock `mousemove` 中以 `e.buttons & 1` 兜底同步开火键态；
  - 对非 AWM 武器实现 **混合按住/点按右键 ADS**（按住 `> 230ms` 松手退出开镜；轻点 `<= 230ms` 锁定开镜，再点关闭；AWM 保留 CS:GO 两段变倍循环）；
  - `WeaponSystem.equip()` 将 `fireCooldown` 截断至 `<= 0.14s`；暴露 `window.__SDZGTA__.testChordedAdsFire(weaponId, mode)` 真实合成 `MouseEvent` 校验接口。

### 2. 零画质损失全链路卡顿消除（10 大 CPU/GPU/阴影/着色器瓶颈逐一清零）
1. **消除 125.6ms 定向阴影重绘尖峰 (`AtmosphereAndSpace.js`, `CampusWorld.js`)**：将定向软阴影图从 `4096×4096` 调为 `2048×2048`（4× 像素减负，配合 `PCFSoftShadowMap` 观感无损），将每走 10m 强制重绘改为 **`48m` 距离滞回重定位**（`radius = 118m`），并跳过高度 `< 0.38m` 的平面道路/标线/草坪与封闭室内网格的无意义阴影投射；`TacticalAvatar.setShadowCasting(distSq < 45*45)` 仅近距机器人投射阴影。
2. **消除运行期 FBO 周期重分配抖动 (`PerformanceOptimizer.js`)**：`AdaptiveQualityGovernor` 优先调整零重分配参数（`postQuality` / `nearTrees` / `microRange` / `pondQuality`），仅在持续 `> 24ms` 且超过 `15s` 滞回锁时微调分辨率，实测运行期 **`fboResizes === 0`**。
3. **优化后处理着色器与 3D PiP 双倍镜双通道负载 (`PerformanceOptimizer.js`, `CampusPond.js`, `CampusWorld.js`, `main.js`)**：
   - 后处理改用 3-tap 法线 + 4-tap Golden-Angle GTAO + 2-tap SSGI + 三次方快速菲涅尔；PiP 开镜期间跳过外围被镜筒遮挡的 GTAO/SSR/体积光（保留 100% CAS 锐化、Bloom、声呐与梦核 16:40 调色）；
   - `CampusWorld.mergeInteriorsByZone` 按 **64m 空间分格** 合批 V5 室内（保留 100% 三角面与 HLOD 距离），令 18° `pipCam` 视锥自动剔除 ~90% 视野外室内几何；
   - PiP 离屏目标 `384×384`（匹配屏显镜面像素）、`pipCam.far = 620`，PiP 渲染帧通过临时关闭 `scene.matrixWorldAutoUpdate` 省去第 2 次整场景矩阵遍历，同时 `CampusPond` 在 PiP 期间跳过第 3 次镜面渲染（平时降至 `512×288` / `80ms` 间隔 / `far = 300`）。
4. **消除 CPU / 44 骨 IK / GC / DOM 抖动 (`TacticalAvatar.js`, `HumanoidBiomechanics.js`, `BotAndHordeDirector.js`, `MultiplayerClient.js`, `CampusNature.js`, `WeaponSystem.js`, `main.js`)**：
   - 统一 1P 隐藏本机角色改调 `updateFirstPersonHidden()` 省去全部无用 44 骨混合与 IK；`HumanoidBiomechanics` 全面改用模块级暂存向量并缓存未动画指骨；`BotAndHordeDirector` 复用 `_combatActors` 零分配数组、视锥外 >12m 机器人直接隐藏跳过蒙皮绘制并按 `34m / 95m / 165m` 分级动画；彻底移除 `CampusNature` 每 4m 触发的 `group.computeBoundingSphere()` 并改为 9m 阈值 + 增量脏批上传；`WeaponSystem` 20Hz 节流激光测距与贴墙收枪；`main.js` 缓存全部 HUD DOM 与准星引用并脏检查写入，`#inkFxCanvas` 空闲帧零清空。
5. **消除首次转身/首枪 ANGLE D3D11 着色器与显存懒上传尖峰 (`main.js`, `CampusWorld.js`)**：启动遮罩等待三扇区 V5 室内全部就绪（24s 上限 + 扇区间 RAF 让帧），随后执行 **360° 四向 115° FOV + 6 组 VFX 粒子池 + PiP + Post-FBO 显存/PSO 预热** 后再隐藏 `#splash`。

### 3. V3.5 实机 RTX 4060 验收结果 (`docs/qa_v35_perf_report.json`)
- **无头 CLI QA (`npm run test:sim`)**：**21/21 PASS（3.46s）**（新增 Check 19/21 静态门禁覆盖 `mousedown/mouseup` 组合键开镜射击、`updateFirstPersonHidden`、`uAdsPip`、去 `computeBoundingSphere` 与 `skipForPip`）。
- **开镜射击矩阵 (`node scripts/qa_v35_perf_and_ads_fire.mjs`)**：**6/6 全通过**（QBZ-191 按住右键 + 轻点切换右键、AKM、S12K、MP5K、AWM 均实测 `adsAfterRmb=true`、`adsDuringShot=true`、`shotsFired=1`），实拍 `docs/qa_screenshots/v35_ads_pip_firing_muzzle.png` 清晰记录 3D PiP 镜内左键开火爆头解构、空中飞溅黄铜弹壳与小姨子爆头语音字幕。
- **180 帧连续 RTX 4060 性能对比（1920×1080，14–16 活跃 44 骨机器人，含开启 V3.4 同机后台共享 GPU）**：
  - 综合 180 帧均帧：**`47.5 FPS → 60.1–64.0 FPS`**（`p50 = 13.2–16.5ms`，`p95 = 24.5–25.1ms`）；
  - 连续行走穿越树木与阴影边界（60 帧）：**`48.6 FPS / max 125.6ms → 73.9–79.8 FPS / p99 17.9ms / max 17.9ms`**（最高单帧耗时暴降 **7.0×**）；
  - 3D PiP 双倍镜开镜开火（60 帧）：**`41.3 FPS / p99 42.0ms → 49.8–51.6 FPS / p99 31.2ms`**；
  - 运行期 FBO 重分配：**`0 次`**；控制台/页面错误：**`0`**；
  - **V3.4 六图全量回归 (`qa_v34_complete_edition.mjs`)**：**6/6 PASS（0 报错）**；**514 文件全部 `< 45 MB`**；在线 `http://localhost:3000` 实时标签页刷新验证实测 **66 FPS**。

---

## V3.6 专项升级：1× 光学瞄具全透准直重做 × 公网纯网页 64+ 人高并发联机架构

### 1. 彻底解决 1× 瞄准镜不透明问题（AKM Kobra / S12K EOTech / MP5K Aimpoint Micro T-2）
- **根因定位**：`sdz_weapons.glb` 中 `WMat_LensCyan` 与 `WMat_LensRuby` 导出时为 `alpha = 1.0` 不透明自发光蓝片，AKM（`akm_kobra_dot`）与 S12K（`s12_eo_reticle`）镜窗中央贴有 4.8–6.4mm 实体圆柱阻塞视野，且 **MP5K `mp5_micro_optic` 经 `lathe_y` 建制带有前后两端实心封口盖（16+16 面）**；同时 1× 开镜未淡出绿色腰射 `#crosshair`，导致画面呈磨砂蓝片+肉色大圆点+错位绿十字。
- **修复实现 (`src/game/weapons/WeaponDefs.js`, `src/game/weapons/WeaponSystem.js`, `src/game/main.js`, `scripts/build_blender_weapons.py`)**：
  - 将 1× 镜片统一换为 **92.5% 透光 AR 增透镀膜玻璃**（`opacity: 0.075, depthWrite: false, renderOrder: 10`）；隐藏 AKM/S12K 粗大 3D 点柱；在 `WeaponDefs.js` 加载 `mp5k` 时外科剔除 `mp5_micro_optic` 精确 32 个端面封口三角面，加装黑化铝制内膛筒与前后倒角镜环并隐藏冗余前片（同步将 `scripts/build_blender_weapons.py` 改为真实镂空管建制）；
  - 新建带 `#include <logdepthbuf_*>` 的 **加法混合 GLSL 准直激光分划着色器**（AKM 俄式 Kobra 红点+横翼+下竖标+V 翼、S12K EOTech 68-MOA 绯红全息环+四刻度+1-MOA 点、MP5K 圆形裁切 2-MOA 红点），校正 AKM 镜窗中心高 `sightY: 0.080`、压紧切枪举镜下落衰减，并按 `1 - smoothstep(adsBlend, 0.20, 0.68)` 平滑淡出 `#crosshair`；同步将 QBZ-191 / AWM 的 3D PiP 淡入提速至 `smoothstep(0.04, 0.58)`。
- **视觉实测复检**：经 RTX 4060 实拍并逐张目检 `docs/qa_screenshots/v36_ads_akm_kobra_transparent.png`、`v36_ads_s12k_eotech_transparent.png` 与 `v36_ads_mp5k_reflex_transparent.png`——三款瞄具均实现 100% 透视居中（镜内清晰可见小姨子干员与省丹中南门校墙/标线，MP5K 镂空圆筒内可见前准星共视）、激光分划锐利居中、绿色腰射准星 `opacity = 0.00`。

### 2. 公网纯网页端高并发联机升级 (`server/index.mjs`, `MultiplayerClient.js`, `public/index.html`, `main.js`, `Dockerfile`)
- **非阻塞 Gzip 与防刷守卫**：`getGzippedAsync` + `inFlightGzip` 请求合并（`110 MB` 上限 + CORS 头），消除大 GLB 首次压缩阻塞 WS 事件循环；新增 `maxPayload: 16KB`、`25s` WS `ping/pong` 死连接回收与 `65 msg/s` 洪泛拦截。
- **20Hz 240m 空间 AOI 批处理 + `O(1)` 命中单播 + 真 PVP 阵营均衡**：
  - 将原每包立即 `O(N²)` 广播改为 **50ms（20Hz）房间合包节拍**：每个移动玩家仅序列化一次，240m 内合并发送 `t: 'b'` 批次（单移动者保 `t: 'ps'` 兼容），240m 外 2Hz 全图雷达更新；`peer_hit` 改为 `O(1)` 目标直达单播；
  - 根治旧版所有网页玩家同属 `alpha` 无法互相射击的缺陷，实装 **自动红蓝阵营均衡 / FFA 混战**（`#optTeam` + `set_team`）、全房 `peer_elim` PVP 击杀链与烽火物资箱 `loot_open` 同步；大厅新增「复制链接」按钮并支持 `?ws=` 动静分离 CDN 部署与 `Dockerfile` 一键打包。
- **远程联机真人 44 骨 LOD**：`MultiplayerClient.update` 接入主相机视锥裁剪与距离分层（`<36m` 60Hz、`36–95m` 30Hz、`95–220m` 15Hz、`>220m` 或视锥外隐藏零骨骼开销、`<42m` 投射阴影）。

### 3. V3.6 最终验收数据
- **无头 CLI QA (`npm run test:sim`)**：**22/22 PASS（2.76s）**（新增 Check 22：**32 并发网页 WebSocket 客户端**同房压测，实证 16v16 自动红蓝平衡、20Hz 240m AOI 批处理与远距剔除、`O(1)` `peer_hit` 单播零旁观冗余、`peer_elim` 击杀广播与 `loot_open` 迟到继承）。
- **RTX 4060 实机 GPU QA (`node scripts/qa_v35_perf_and_ads_fire.mjs`)**：6/6 开镜射击全绿、3 款 1× 透明瞄具实拍全过、180 帧综合 **`66.3 FPS`**（平视转动 `84.2 FPS`、穿越树木行走 `77.8 FPS`、3D PiP 双倍镜开火 `48.7 FPS`，`p50 = 12.6ms`，`p95 = 25.0ms`，`fboResizes = 0`，`errors = []`）；`restore_assets.py` 全绿、`check:git-size` 全部 `< 45 MB`、`http://localhost:3000` 实机页签加载验证 `HTTP 200` 零报错。

---

## V3.7 全面品质精修：PMREM 金属 IBL × 零上传弹药图集与最近 2 点光池 × 1P 枪口星焰/实体测距/三档命中与音爆 × 战术 AI 升级

### 1. 画质与零卡顿渲染引擎深度突破
- **PMREM 预滤环境反射与自适应双边法线 (`AtmosphereAndSpace.js`, `PerformanceOptimizer.js`)**：
  - 为 `buildSkyTexture` 补充下球面省丹中庭院暖砖/花岗岩/湿沥青漫反射反光带，使用 `THREE.PMREMGenerator` 离线预滤并按天气缓存 `envTex`（调优 `envIntensity` 至 `0.42–0.56`），显著提升 5 款 1:1 枪钢、瞄具筒、黄铜弹壳与 14 台载具的物理金属质感；
  - 将 `DeltaPostPipeline` 单侧深度差分法线升级为 **自适应双边最小深度法线**（仅在 `abs(ax.z) > 0.25` 深度跳变轮廓处多采样，平墙零额外纹理带宽），消除建筑柱体与屋檐白/黑光晕。
- **彻底清零每枪 40–66ms 卡顿与 70% 片元点光循环 (`DreamcorePBR.js`, `VFXPool.js`, `AtmosphereAndSpace.js`, `WeaponSystem.js`, `main.js`)**：
  - **关键根因定位**：实测发现 `pipAdsFiring` 仅在开火帧（第 10/25/40 帧）出现 58–66ms 尖峰——原因是每枪调用 `ammoLCD.update()` 重绘 2D `<canvas>` 并 `tex.needsUpdate = true`，触发 Chromium Skia-2D→WebGL2 同步纹理上传，叠加 7 组 `VFXPool` 首次调用 `setColorAt()` 懒分配 `instanceColor` 导致 `USE_INSTANCING_COLOR` HLSL 重编译！
  - **根治方案**：`createWeaponAmmoLCD` 改为一次性预烘焙 `768×448`（`6×7` 共 `00..41` 格）UV 偏移图集，射击仅更新 `tex.offset` 实现 **零纹理上传**；`VFXPool` 构造即对 7 池预分配 `instanceColor` 并在 `boot()` 预编译全部 5 把缓存 1P 枪模（`WeaponSystem._viewCache`）；以 **最近 2 槽常驻点光池** 替代全图 9 盏室内点光（全场景 `NUM_POINT_LIGHTS: 10 → 3`，永不切 `.visible`）；新增失焦页签 7 FPS 智能节能守卫（释放后台 GPU 与风扇功耗，聚焦/交互 0ms 唤醒）。

### 2. 1P 枪感、实体感知测距、三档水墨命中反馈与战术 AI (`WeaponDefs.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `BotAndHordeDirector.js`, `main.js`, `public/index.html`)
- **3D 枪口星焰与无过曝动态光**：按 5 把真枪制退器特征在 `Muzzle` 挂点实装三交叉加法星焰与连射热烟（65ms 衰减）；开火点光前移 `1.45m` 并校准至 `intensity = 5.8`，消除近距 1P 胡桃木护木与左袖口白曝。
- **实体感知测距 & 纯净开镜视野**：`WeaponSystem.updateViewModel` 同时对 `actors`（9 胶囊骨骼盒）与 `vehicles` 射线测距，PEQ-15 激光落点与 PiP 镜下读数准确锁定目标（实拍 `PiP 3.2× · RNG 11.3M [目标] · SHIFT 屏息`），开镜时平滑淡出 `#interactPrompt`（`opacity = 0`）。
- **三档命中/破甲/音爆闭环**：`#hitMarker` 与 `#inkFxCanvas` 硬描边 Claude Serif 飘字区分青色打甲 / 鎏金破甲 / 朱砂爆头，新增陶瓷板破甲音 `playArmorBreak()` 与敌弹 `< 2.8m` 擦身立体声超音速音爆 `playBulletWhiz(pan, closeness)`。
- **AI 战术大脑**：新增三维高度俯仰瞄准（`b.pitch` 驱动 44 骨脊柱与双骨持枪 IK 抬压枪口）、卡墙 4 向切向绕障、视线受阻 38° 侧翼包抄与狙击/残血蹲伏掩体节奏。

### 3. V3.7 实机 RTX 4060 最终验收数据 (`docs/qa_v35_perf_report.json`)
- **无头 CLI QA (`npm run test:sim`)**：**23/23 PASS（5.94s）**（新增 Check 23 校验 7 池预分配 `instanceColor`、实体测距锁定、1P 星焰挂件、破甲返回与破甲/音爆计数、AI 三维俯仰角及 PMREM/点光池/双边法线静态门禁）。
- **RTX 4060 实机 1080p 满画质 (`postQuality = 0.85`, `dpr = 1`, `fboResizes = 0`, `errors = []`) 性能跃升**：
  - 启动均帧：**`55 → 80 FPS`**（`emaMs = 12.45ms`）；
  - 平视环视转动（60 帧）：**`84.2 → 96.0 FPS`**（`p50 = 8.4ms`, `max = 20.9ms`）；
  - 穿树连续行走（60 帧）：**`77.8 → 83.2 FPS`**（`p50 = 12.5ms`, `p95 = 16.8ms`）；
  - 3D PiP 双倍镜开火（60 帧）：**`48.7 → 62.6 FPS`**（**+28.5%**，`p95` **`58.3ms → 25.0ms`**，`max` **`66.7ms → 33.3ms`**）；
  - 180 帧综合：**`66.3 → 78.1 FPS`**（**+17.8%**，`p50 = 12.5ms`，`p95 = 20.9ms`，`p99 = 33.3ms`）；
  - 6/6 开镜射击矩阵全过，实拍核验 `v35_ads_pip_firing_muzzle.png`（`RNG 11.3M [目标]` + 零遮挡）与 `v37_muzzle_flame_and_hit_ink.png`（PMREM 金属质感 + 无过曝胡桃木 + 青色打甲 `32` 飘字）；`restore_assets.py` 全绿、`check:git-size` 520 文件全部 `< 45 MB`。

---

## V3.8 极致流畅度架构重构（零画质损失）：真实 `Box3` 视锥 HLOD × 视锥树冠 LOD × 单盏共享 `SpotLight` 池 × 角色零形变清理与共享材质 × 零 `shadowBlur` HUD

### 1. 深度剖析定位 V3.7 残留 599 DC / 4.12M 三角面与片元瓶颈
- **全场景离线+实机剖析定位五大真实瓶颈**：
  1. `VehicleSystem.js` 为 5 台停放车辆（3 SUV + 2 Coupe）各自挂载 `new THREE.SpotLight(intensity=0)` 且保持 `visible=true`，迫使 WebGL2 为全图每个 `MeshStandardMaterial` 像素编译并执行 **`NUM_SPOT_LIGHTS = 5`** 的完整 GGX 物理聚光灯循环，且 14 台静止载具每帧空跑 39 次碰撞体射线查询；
  2. `CampusWorld.js` `mergeInteriorsByZone` 以 `obj.matrixWorld.elements[12]/[14]` 计算 `cellKey`，但 V5 GLB 中大量世界空间烘焙网格原点位于 `(0,0)` 或 `(-150,-213)`，导致全校远近子件被误合并为半径 `180m` 的 `'0_0'` / `'-3_-4'` 巨块，使 `WorldPartitionHLOD` 的距离与视锥剔除完全失效；
  3. `CampusNature.js` 对 `29,000` 面/棵的 `canopy.bin` 近景树冠未做视锥筛选且关闭 `frustumCulled`（半径 `600m`），导致玩家背后及 18° PiP 瞄具视野外大量树冠每帧重复渲染；
  4. `CampusSurfaces.js` 克隆约 250 份重复物理材质、`FullMapUrbanRing.js` 含 32 个散装静态网格且缺失外环四象限包围球、24 个烽火物资箱缺少视锥剔除；
  5. `sdz_xiaoyizi_human.glb`（9/11 子件）与 `sdz_xiaoyizi_frog.glb`（10/16 子件）在卫衣/裤子/鞋/眼镜上携带全零位移 `Blink`/`Talk` 形变槽，且所有 Bot 无条件克隆私有材质；`main.js` 顶部罗盘与水墨画布每帧触发 CPU 软件 `shadowBlur`。

### 2. 零画质损失重构实现（两轮实测调优闭环）
- **校园空间分块、材质去重与真实 `Box3` 四级视锥 HLOD (`CampusWorld.js`, `CampusSurfaces.js`, `batching.js`, `FullMapUrbanRing.js`, `PerformanceOptimizer.js`)**：
  - `CampusSurfaces.js` 按物理参数去重并烘焙顶点色；`spatializeStaticMeshes(root, 108)` 将校园不透明静态网格无损划分为 `108m` 空间块并保留全部 `campusRole`/`campusPane`/题字/校徽/灯笼；实测验证过细的 `68m` 实例化与街景分块反而拉升南门纵深 Draw Calls，果断将 `batching.js` 调优至 `180m` 象限、恢复街景原生 `19` 批次（`castShadow=false`），并关闭平地灌木与背景停车阴影投射；
  - `mergeInteriorsByZone` 改用变换后几何体真实 `Box3` 中心划分 `80m` 空间格，遍历完整祖先链名称并共享 `INTERIOR_MAT_CACHE`；`WorldPartitionHLOD` 升级相机视锥剔除与四级无损距离分层（`landmark` 题字/校徽/灯笼 `220m` 常驻、外立面 `175m`、超密雕花栏杆 `ornament` `96m`、室内结构 `84m`、微件室外 `30m`/室内 `46m`）；外环静态零件合批并按 NE/NW/SE/SW 四象限拆分实例化建筑；后处理片元着色器为天空像素增加 `rawZ < 0.9995` 早退。
- **视锥感知树冠、单盏共享 `SpotLight` 池与角色/HUD 极致减负 (`CampusNature.js`, `VehicleSystem.js`, `BotAndHordeDirector.js`, `TacticalAvatar.js`, `MultiplayerClient.js`, `main.js`)**：
  - `CampusNature.js` 升级视锥内 `26m` 近景树冠替换（上限 `11` 棵，移动 `>=5m` 或转向 `>=8.5°` 刷新）与逐树种紧致包围球（`frustumCulled = true`）；
  - `VehicleSystem.js` 全面替换为单盏常驻 `sharedHeadlight`（`NUM_SPOT_LIGHTS: 5 → 1`），新增 24 帧静止载具物理休眠（外部改位/驾驶立即唤醒）与视锥/距离剔除；`BotAndHordeDirector.js` 接入烽火物资箱 `118m` + 视锥剔除；
  - `TacticalAvatar.js` 新增 `stripZeroMorphTargets` 清理全零形变槽、`SHARED_SKINNED_MAT_CACHE` 阵营共享材质池（仅淘汰坍塌时惰性克隆、复活归还释放）与 `setDetailDistance`（>26m 隐藏亚厘米镜架/抽绳/内齿）；`main.js` 清零全部 `shadowBlur`、为 `drawCompass` 增加静止脏检查并将 `#inkFxCanvas` DPR 封顶 `1.25`。

### 3. V3.8 实机 RTX 4060 终验数据 (`docs/qa_v35_perf_report.json`)
- **无头 CLI QA (`npm run test:sim`)**：**24/24 PASS**（新增 Check 24 校验空间分块、`stripZeroMorphTargets`、视锥 HLOD 背后剔除、`180m` 象限、单盏 `SpotLight` 池、共享角色材质池与零 `shadowBlur`）。
- **RTX 4060 实机 1080p 压测（`dpr = 1`, `fboResizes = 0`, `errors = []`）**：
  - 平视环视转动（60 帧）：**`96.0 → 111.6 FPS`**（`p50 = 8.3ms`，**+16.3%**）；
  - 穿树连续行走（60 帧）：**`83.2 → 111.6 FPS`**（`p50 = 8.4ms`, `p95 = 12.6ms`, **`max = 16.6ms`**，**+34.1%**）；
  - 3D PiP 双倍镜实弹开火（60 帧）：**`62.6 → 80.9 FPS`**（`p50 = 12.5ms`, `p95 = 16.8ms`, **`max = 20.8ms`**，**+29.2%**，尖峰 **-37.5%**）；
  - 180 帧综合：**`78.1 → 99.1 FPS`**（`p50 = 8.4ms`, **`p95 = 16.6ms`**，**+26.9%**）；
  - 渲染开销：**Draw Calls `599 → 408 DC`（-31.9%，启动 `676 → 453 DC`）**、南门全校三角面 `4,121,107 → 3,773,772`；
  - 逐张视觉复检 `v37_muzzle_flame_and_hit_ink.png`、`v35_ads_pip_firing_muzzle.png`（69 FPS · 406 DC）、`v36_ads_akm_kobra_transparent.png`（90 FPS · 407 DC）与实时 `http://localhost:3000` 标签页，确认题字、校徽、灯笼、彩旗、树冠、双倍镜与透明 1× 瞄具 **0% 画质损耗**；`restore_assets.py` 全绿、`check:git-size` 520 文件全部 `< 45 MB`、旧代号与密钥合规扫描均为 `0`。

---

## V3.9 三层林木截锥 HLOD × 交互式无卡片 SVG 战术流程图 × 零门槛智能上手辅助

### 1. 斩断最后 145 万远景林木与背景静态车三角面瓶颈（`src/engine/render/CampusNature.js`, `src/game/main.js`）
- **三层树冠四象限视锥 HLOD + 树干加权远模 (`buildFarCanopyGeometry`)**：
  - 将 `campus.glb` 中 696 棵树按树种与 4 粗象限整合为三层逐实例视锥剔除池：`detail`（`<26m`，29,000 面风动近景，上限 10 棵）、`mid`（`26–115m`，2,950 面原模）与 `far`（`>115m`，按面积 × 树干 `y<2.4m` 2.8× 加权保留 24% 轮廓 ~690 面，`castShadow = false`）；同步整合 `~hedge` 与 `~car0..3` 背景静态道具为四象限逐实例视锥剔除池；
  - 所有池启用 `frustumCulled = true` 并以 O(N) 紧致更新 `boundingSphere`（绝不调用 `computeBoundingSphere()`），使 `18°` PiP 双倍镜通道自动硬件剔除离轴象限；
  - 新增 `beginPrewarm(anchorPos)` 并在 `boot()` 遮罩期间预编译全部 `detail`/`mid`/`far`/`prop` PSO 并上传 VBO，彻底消除首次踏入 `<26m` 近树触发的 `258ms` 同步编译尖峰；同时将失焦节能待机扩展至 12s 无键鼠输入闲置页签（任意交互 `0ms` 满速唤醒）。

### 2. 交互式无卡片 SVG 战术流程图 & 双 Mermaid 架构图（`public/index.html`, `scripts/build_claude_fonts.py`, `README.md`）
- **游戏内交互式 SVG 战术流程图 (`#guideModal`, `N` / `F1`)**：以 `ui_dossier_sheet.webp` 卷宗纸板 + 自托管 Claude Serif（重新子集化 `4,250` 字形含 `①②③④◈◎◀▶`）绘制 **4 泳道 16 个可点击切角节点**（零圆角卡片），点击任意节点直接触发传送部署、切枪、小姨子奶蛙变身、四域召车、标点绿烟撤离、复制联机链接或切换辅助/硬核；
- **顶部实时 3 步流程引导条 (`#tacticalFlowStrip`)**：按当前玩法自动高亮活跃阶段与实时米距，覆轻烟墨羽底影保证 16:40 亮天空清晰可读，开镜自动淡出；右上角 9 枚胶带标签拆为双行右对齐布局，确保 `1280×800` 下与顶部弧形星盘罗盘零重叠；
- **`README.md` 双 Mermaid 流程图**：补充「零门槛 30 秒上手游玩闭环（五大模式）」与「V3.9 三层林木 HLOD + 64 人空间 AOI 联机架构」双图。

### 3. 零门槛智能上手辅助与零画布重绘 3D 路标（`WeaponSystem.js`, `MobileTouchHUD.js`, `main.js`）
- **默认开启、按 `` ` `` 一键切回硬核 CS 手感**：轻磁吸瞄准（`3.2°–3.8°` 无遮挡视线校验 + `0.68×` 敌体准星阻尼 + 后坐力 `-52%` 与更快回弹）、`<2.2m` 走近自动拾取 + 单按 `F` 一键全拿（`Alt+F` 保留手动搜柜）、`WeaponSystem.update()` 空仓自动换弹、战斗血量 `<=36` 自动纳米回血、高空坠落自动防摔开伞、`P` 键一键贴身智能召车（落水自动召快艇 / `Shift+P` 直升机），以及手机触控锁敌自动开火（`自动火:开`）；
- **GPU 合成无卡片 3D 空间路标 (`#wpPrimary`, `#wpRide`)**：采用 2 枚 `translate3d` GPU 合成层标签（零 1080p `#inkFxCanvas` 逐帧重绘，零 `shadowBlur`），实机指明核心任务目标与 36m 内就近载具，开镜自动隐藏。

### 4. V3.9 全量验收数据
- **无头 CLI QA (`npm run test:sim`)**：**25/25 PASS**（新增 Check 25 校验 `buildFarCanopyGeometry` >70% 减面与树干留存、`WeaponSystem` 空仓自换弹、`#guideModal`/`#tacticalFlowSvg` 16 节点交互流程图、零 `group.computeBoundingSphere()` 与零 `shadowBlur`）。
- **RTX 4060 实机 1080p 压测 (`docs/qa_v35_perf_report.json`)**：
  - 渲染负载：**`377 DC`**（较 V3.8 `-31 DC`、较 V3.7 `-222 DC`）、南门视野三角面 **`2,323,555`**（较 V3.8 狂降 **`-1,450,217` / -38.4%**，较 V3.7 降 **-43.6%**），`postQuality = 0.85`, `fboResizes = 0`, `errors = []`；
  - 180 帧实测：平视转动 **`101.5 FPS`（`p50 8.4ms / max 16.8ms`）**、穿树行走 **`95.4 FPS`（`p50 8.6ms / max 16.8ms`）**、3D PiP 双倍镜开火 **`73.3 FPS`（`p50 12.6ms / max 20.7ms`）**、180 帧综合 **`88.3 FPS`（`p95 16.7ms / p99 16.9ms / max 20.7ms`）**；
  - 视觉复检 `v39_interactive_flowchart.png`、`v37_muzzle_flame_and_hit_ink.png`、`v35_ads_pip_firing_muzzle.png`、`v36_ads_akm_kobra_transparent.png`（104 FPS · 394 DC）与实时 `1280×800` 浏览器截图全部通过；`restore_assets.py` 全绿、`check:git-size` 521 文件均 `< 45 MB`、旧代号与密钥合规扫描均为 `0`。

---

## V4.0 零卡死四层脱困物理 × 全武备（副枪/爪刀/4类投掷物） × Lv.1–4 头甲插板 × 零损着色器破 111 FPS

### 1. 根治实机南门 V 型狭角卡死（`src/engine/physics/CampusCollider.js`, `src/game/main.js`）
- **实机故障根因**：玩家在南门西门卫室墙面、低矮绿化灌木丛（`~hedge`）与白色移动护栏之间跳跃跨越 `0.9m` 障碍后，重力将角色降落回灌木/护栏代理体积内部；一旦起始点 `blocked(pos) === true`，`moveCharacter` 每 `0.19m` 子步四向均判死，导致角色彻底动弹不得。
- **四层数学防卡死方案**：
  1. 绿化灌木代理（`p.kind === 'hedge'`）改为自然可穿过软植被，从根源消除灌木与护栏夹角死锁；`STEP_HEIGHT` 提升至 `0.42m`；
  2. 新增 `countContacts()`、`_computeEscapePush()`、`depenetrateCharacter()`（6 迭代多接触面法线推离 + 同层螺旋脱困）及 `unstuckNearest()`（`0.4..5.6m` 同层无接触开阔面搜索 + `spawn()` 兜底）；
  3. `moveCharacter()` 在接地移动前主动推离，并为急性 V 型夹角新增 **6 角度滑行偏转扇（`±0.48 / ±0.96 / ±1.38 rad`）**；落地瞬间亦自动执行 `depenetrateCharacter()`；
  4. `main.js` 新增 **0.55s 主动防卡死看门狗**（按住方向键位移 `<0.06m` 且处于阻塞/双面夹角时自动脱困），并开放顶部 **`脱困`** 按钮与 **`Backspace`** 手动脱困。

### 2. 副武器（Slot 6）、副副武器爪刀（Slot 7）与 4 类可持握投掷物（Slot 8）（`WeaponDefs.js`, `WeaponSystem.js`, `VFXPool.js`, `ProceduralAudio.js`, `HumanoidBiomechanics.js`, `BotAndHordeDirector.js`）
- **Slot 6 `QSZ-92G · 晚自习银星`（副武器）**：9×19mm DAP92 `15/90` 发、`0.15s` 极速掏枪、`1.16×` 高机动，含往复套筒、氚光三点准星、微型激光、侧置 OLED 弹显、013 校牌挂饰与双手握枪 1P 模组，完整支持开镜射击、弹壳抛射与战术换弹；
- **Slot 7 `战术爪刀 · 零一三青锋`（副副武器）**：`1.24×` CS 级高速跑刀、左键轻挥 `55` / 右键重刺 `98`（背后 `dot > 0.30` 触发 **`210` 秒杀背刺解构**）、`F` 键食指环 360° 炫酷转刀检视与专属挥砍/击甲/击铁音效；
- **Slot 8 全 4 类战术投掷物（持握左远投/右低抛 + `G` 快捷投掷 + `T` 切换）**：脉冲破片雷（`frag`）、青墨烟雾弹（`smoke`，14.5s 浓烟 + `VFXPool.isLineBlockedBySmoke` 真实阻断 AI 视线）、闪光震爆弹（`stun`，`4.0s` 震爆瘫痪敌方 Bot + 耳鸣冲击音效）、铝热燃烧弹（`thermite`，触地瞬爆 + 6.5s 零额外 DC 熔甲火区 `1.45×` 碎甲 DoT + AI 主动规避火区）；同步修复 `WeaponSystem.equip()` 重置 `autoReloadOnEmpty` 的隐蔽缺陷。

### 3. Lv.1–4 分级头甲、陶瓷防弹插板与全链路战斗补给（`main.js`, `BotAndHordeDirector.js`, `MobileTouchHUD.js`, `public/index.html`）
- **独立头盔 + 护甲四级减伤**：Lv.1 执勤甲 (`75/60`, 55%/45%)、Lv.2 复合甲 (`100/85`, 70%/58%，默认)、Lv.3 青花甲 (`125/105`, 78%/68%)、Lv.4 金钟甲 (`150/130`, 85%/76%)，分段护甲条随等级变色并实时展示头盔值；
- **陶瓷插板与战斗续航**：初始 4 块防弹插板，按 `K` / `9` / `Shift+H` / 点击 `打甲 K`（手机端 `打甲`）快速插板恢复 `+65` 护甲与 `+45` 头盔，并播放 1P 插板动画与魔术贴+陶瓷落位声效；烽火红箱新增真实功能掉落（Lv.3/Lv.4 头甲、插板×2、医疗包×2、全投掷物+1、弹药箱），淘汰敌人自动补插板/弹药（每 2 杀补医疗包与投掷物），击败巨像 Boss 直升 Lv.4 金钟甲；开启智能辅助时脱战自动补甲与缓慢脱战自愈。

### 4. 零画质损耗着色器提速、窄屏零重叠 HUD 与 V4.0 全量实机验收
- **零损画质提速（`CampusSurfaces.js`, `PerformanceOptimizer.js`, `main.js`）**：校园非玻璃表面 62m 亚像素微浮雕距离 LOD（`sdzgta-surface-6`）、后处理天空像素 `rawZ >= 0.9995` 早退跳过冗余 4-tap CAS 与非太阳区 HDR Bloom、`WorldPartitionHLOD` 转向阈值调优至 `0.988`、`pipCam.far` 收敛至 `440m` 并隐藏镜内废弹壳；窄屏 `<1380px` 下 `.slot-strip` 自动双行换行且 3D 路标避让右下角弹药签。
- **无头 CLI QA (`npm run test:sim`)**：**26/26 PASS**（`2.91s`，新增 Check 26 全覆盖防卡死推离/软灌木/南门脱困、QSZ-92G、爪刀背刺 `210`、4 类投掷物/烟雾阻挡 LOS/铝热火区、插板与着色器 LOD 守卫）。
- **RTX 4060 实机 1080p 压测 (`docs/qa_v35_perf_report.json`)**：
  - 平视转动 **`134.6 FPS`（`avg 7.43ms / p50 8.3ms`）**、穿树行走 **`124.2 FPS`（`p99 12.8ms / max 12.8ms`）**、3D PiP 双倍镜实弹开火 **`88.3 FPS`（`p50 12.4ms / p95 16.6ms`）**、180 帧综合 **`111.9 FPS`（`avg 8.94ms / p50 8.4ms / p95 12.6ms`，较 V3.9 暴涨 `+23.6 FPS` / +26.7%）**；
  - **7/7 ADS 开镜射击矩阵全绿**（含 `qsz92`）、`fboResizes = 0`、`errors = []`；视觉复检 `v40_qsz92_and_lv4_armor.png`（136 FPS）、`v35_ads_pip_firing_muzzle.png`、`v37_muzzle_flame_and_hit_ink.png`、`v39_interactive_flowchart.png` 与实时 `http://localhost:3000` 浏览器 `1280×800` 零重叠核验全部通过。

---

## V5.0 全图建筑重面/断头梯手术级修复 × 100% CS 键位与 B 键武备单 × 精雕镂空多座载具与联机同乘

### 1. 省丹中全图 13 处 V1/V5 重面、断头梯与假门扇根治（`CampusCollider.js`, `CampusCoords.js`, `CampusSurfaces.js`, `main.js`）
- **根因诊断**：`public/assets/campus.glb` 保留的是 V1 未执行 `archviz/*.py .prepare(s)` 的原始壳体，与 `interiors_*_v5.glb` 叠加时在来秀楼西楼梯间（`#B1B8B9` 未开洞封板）、来秀楼过街连廊/南立面、成达楼北楼楼梯间（4 层完整楼板封死楼梯井）、南门西侧门卫值班室（`#A39E8E` 实心核）、文昌苑旧 45m 塔楼与 1F 裙房、国际部旧连桥/三层挑檐、笔架山旧木亭长廊、砚池旧环青桥及后勤地下坡道口产生重面与阻挡；此外全校约 1,200 扇 `#414D53` 暗灰门扇在 `CampusSurfaces.js` 中未映射。
- **手术级精准剥离（`openTacticalPortals`: `77,501` 裁剪面）**：
  - 扩充 `PORTAL_CUTS` 支持 `notMat`、`horizontalSlabOverlap`（精准剔除横跨楼梯井的宽幅未开洞楼板）与 `rotRect`（对齐 `service_v4` 8.5° 旋转地下车库坡道槽），并整对象退役 V1 旧环青桥、临水叠石与苇草残件；
  - 实测来秀楼 1F–5F 西楼梯间净高 **`3.59–3.78m`（`blocked=false`）**、成达楼北楼梯间 2F–4F 净高 **`3.34–3.39m`（`blocked=false`）**、南门门卫值班室东门 `(119.1, 370.8)` 与室内 `(115.0, 369.8)` 无障碍贯通（完整保留南侧题字石墙）、文昌苑 1F 八窗口售餐大厅净高 `3.20m`；
  - `CampusSurfaces.js` 新增 **`DOOR = 14`**，零额外 Draw Call 将 `#414D53` 升级为带门框、内凹门板、上亮反光窗与金属拉手的真实教室门；`main.js` 修复 `#wpPrimary` `撤离·撤离点1` 重复前缀与 `padBot = 248` 防遮挡右下角弹药签。

### 2. 100% CS:GO / CS2 键位对齐与非卡片编辑风 `#buyModal`（`WeaponSystem.js`, `public/index.html`, `MobileTouchHUD.js`, `main.js`）
- `WeaponSystem` 记住 `primaryId` 并新增 `equipCsSlot(1..5)`（完整兼容旧 `equipSlot(1..8)`）；`main.js` 按 CS 肌肉记忆重写绑定：`1` 主武、`2` 92G 手枪、`3` 爪刀、`4` 投掷物（新增 **LMB+RMB 双键中抛 `0.76`**）、`5` 陶瓷插板、**`B` 打开 5 栏羊皮纸无圆角 `#buyModal`**（`Alt+B` 切全自动/单发）、**`Q` 上次武器**、**`E` 独立 `+use` 交互/上下车**、**`F` 独立 `+lookatweapon` 纯检视**、`Y`/`Enter` 聊天、`Z`/`V` 8 瓣无线电轮盘；重跑 `build_claude_fonts.py`（`4,256` 字形）补齐全部 V5.0 新字。

### 3. 6 款 42–68 部件精雕镂空载具 × 零遮挡 1P 座舱 × AI/真人同乘与车内开火（`VehicleSystem.js`, `BotAndHordeDirector.js`, `server/index.mjs`, `MultiplayerClient.js`, `main.js`）
- 重构全部 6 款载具为高细节分材质合批镂空模型（`suv` 6,472 顶/4 座、`coupe` 4,024 顶/2 座、`boat` 3,384 顶/4 座、`heli` 5,036 顶/4 座、`vtol` 3,842 顶/2 座、`shuttle` 5,109 顶/4 座），全面保持 `v.group.visible = true`，并通过 3D `THREE.Raycaster` 自动化断言验证 6 车 1 号位眼点在 **`±18° × [-8°, +15°]` 前向视野内 0 处不透明遮挡**；同步为 `deployVehiclePreset()` 增加空车复用与侧向防重叠间距，彻底杜绝重复召车机头机尾堆叠。
- 新增完整多座 API（`enterSeat` / `leaveSeat` / `switchSeat` / `getSeatWorldPose` / `applyRemoteVehiclePose`）：烽火/沙盒默认在南门 SUV 旁编组 2 名 Alpha 随行干员，上车自动同乘或按 `H` 鸣笛集结；乘员按真实坐姿 (`hip.y - 0.56`) 坐于车内并可向 66m 敌方扫射；玩家车内按 `F1–F4` / `C` 换座进入副驾/后排后解锁 **1P 自由瞄准、3D PiP 双倍镜开镜、开火与投雷**，同时 AI 队友自动接管 1 号位执行避障代驾；`server/index.mjs`（v5.0.0）与 `MultiplayerClient` 同步新增 `vs`（座位）与 `vp`（6-DOF 载具位姿）WebSocket 广播。

### 4. V5.0 全量实机验收数据
- **无头 CLI QA (`npm run test:sim`)**：**27/27 PASS（`2.87s`）**（新增 Check 27 覆盖全图楼梯间/值班室/文昌苑 1F 净空、`DOOR = 14` 着色器、CS `equipCsSlot`/中抛 `0.76`/`#buyModal`、6 车 `>=450` 顶点 + `±18°×[-8°,+15°]` 零遮挡 3D 射线测试、多座 AI 上车/换座代驾与双客户端 WebSocket `vs`/`vp` 同步）。
- **RTX 4060 实机 1080p 压测 (`docs/qa_v35_perf_report.json`)**：
  - 平视转动 **`134.6 FPS`**（`avg 7.43ms / max 16.7ms`）、穿树行走 **`125.2 FPS`**（`max 16.6ms`）、3D PiP 双倍镜开火 **`85.2 FPS`**（`max 20.9ms`）、180 帧综合 **`110.5 FPS`（`avg 9.05ms / p50 8.4ms / p95 16.7ms / max 20.9ms`）**；
  - `7/7` ADS 开镜射击全绿、`fboResizes = 0`、`errors = []`；逐张核验 `v50_laixiu_stairwell_fixed.png`（98 FPS，西楼梯间断头封板彻底清除）、`v50_laixiu_grand_stairs_fixed.png`（单层清爽南立面）、`v50_shuttle_1p_cockpit_clear.png`（110 FPS，天梭 SSTO 1P 全景无遮挡驾驶舱 + 3/4 乘员）、`v50_suv_1p_passenger_driveby.png`（132 FPS，副驾 1P 持枪开火 + AI 队友坐于主驾代驾驶出南门）、`v50_cs_buy_sheet.png`（5 栏非卡片羊皮纸武备单）全部通过；`restore_assets.py` 全绿、`check:git-size` 527 文件全部 `< 45 MB`、合规扫描 `0` 命中。

---

## V5.1 武装载具重机枪/六管加特林 × 舆图右键导航与 AI 代驾 × 握持/检视/投掷编舞与四类投掷物特效全面升级

### 1. 五域载具 1P 重机枪 / 六管加特林武器站（`VehicleSystem.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `main.js`）
- 在 `VehicleSystem.js` 定义 `TURRET_SPECS` 并为 5 款主力载具装配分材质合批 3D 俯仰旋转武器站（同时保证 6 车 1 号主驾 `±18° × [-8°, +15°]` 依然 **0 处不透明自遮挡**）：
  - `suv` Seat 3：`QJZ-89 · 12.7mm 车载重机枪`（车顶环轨架设，带低矮颊部防盾与 `sightLocal.y = 0.272` 畅通眼点）；
  - `boat` Seat 3：`双联 12.7mm 艇首机枪`；
  - `heli` Seats 2 & 3：左右舱门 `M134 · 7.62mm 六管加特林`（6 根真实旋管随射速/预热旋转加速，`1800 RPM`）；
  - `vtol` Seat 1：`25mm 链式机炮`（4.8m 溅射冲击波）；
  - `shuttle` Seat 3：`轨道脉冲炮塔`（8.5m 溅射冲击波）。
- 在 `WeaponSystem.js` 新增 `TURRET_BALLISTICS` 与 `raycastVehicles()` 自车 OBB 过滤（`ignoreVehicleId`），彻底防止炮手与乘员子弹在 `tMin = 0` 处命中自身车体；`main.js` 集成炮塔 1P 独立眼点、`RMB` 光学稳镜/加特林预旋、热锁与泄压散热音效、`#inkFxCanvas` 零 `shadowBlur` 蚀刻黄铜准星 + 热量/转速弧度计，AI 队友自动操作空余炮塔压制敌群。

### 2. `M` 舆图右键 3D 导航点 × 过门路径规划 × GTA5 风格 AI 代驾（`BotAndHordeDirector.js`, `public/index.html`, `MobileTouchHUD.js`, `main.js`）
- `BotAndHordeDirector.js` 新增 `setNavWaypoint()` / `clearNavWaypoint()` / `getNavRoutePoints()`（依据校园边界自动插入南门/北门通道航路点），以及 `ensureChauffeurInVehicle()` 与 **7 射线前向避障/避水 AI 代驾控制器**（含 `0.58s` 卡阻倒车脱困与 `<8.5m` 抵达平滑刹停及回调通知）。
- `#mapModal` 开放右键直接定标、左键 `点图: 设导航` 切换、`AI 代驾去终点`（陶土红重点按钮）、金色过门折线绘制与无裁切导航提示栏；同步新增 `Alt+P` / 顶栏 `代驾 Alt+P` / 手机 `AI代驾` 一键召唤/切入炮手席代驾；3D 世界金色导航柱与顶部罗盘 `✦` 实时联动。

### 3. 1P/3P 人体工学握持动力学 × 四类 3.2s 分幕武器检视 × 三档拔销挥臂投掷编舞（`WeaponDefs.js`, `WeaponSystem.js`, `HumanoidBiomechanics.js`, `ProceduralAudio.js`）
- **5 态 1P 握姿与物理惯性**：`buildFirstPersonHands` 拆分 `'rifle'`、`'mp5k'`、`'pistol'`（双手大拇指前指）、`'karambit'`（食指黄铜环同心枢轴 + 左手近战护格掌）与 `'grenade'`（托举握持 + 拔销左引手）；`WeaponSystem.updateViewModel` 加入有机呼吸微摆、鼠标角速度手腕滞后扭矩、横移滚转侧倾与冲刺战术携枪姿态；`HumanoidBiomechanics.js` 为 3P 44 骨角色补齐手枪/爪刀/投掷物差异化握点。
- **四类 3.2s 电影级分幕检视 (`F`/`I`)**：步枪/微冲/霰弹/狙击三幕展示左侧 OLED+`16:40` 表+`013` 吊牌 → 右翻并**半拉枪机验膛** → 归位；`QSZ-92G` 半拉银色套筒验膛；**爪刀绕食指环 `4π` 高速甩转 + 亮面展刃 + 反手扣握**；投掷物拨环与掌心轻抛接住，全程配 `playInspectFoley()` 分幕机械声效。
- **三档拉环蓄力与挥臂甩投**：`setThrowPrepare()` 在按住 `LMB`（远投）/ `LMB+RMB`（中抛）/ `RMB`（低抛）时实时拉脱 `pinRing` 并播放 `playGrenadePinPull()`，左手引手定位左侧清晰不遮视野，松手后挥臂甩出并**抛飞金属保险握片**，同时按 `G` 快捷投雷实现单手收枪瞬抛。

### 4. 四类投掷物物理弹跳与 Pool 8 冲击波全效革新（`VFXPool.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `main.js`）
- `VFXPool.js` 新增预热 8 号 InstancedMesh 池 **`shockwaves`**（20 槽、闲置 0 DC）、`spawnFuseSpark()` 飞行引信火花、`spawnStunFlash()` 及升级版 `spawnExplosion()` / `spawnSmokeCloud()` / `spawnThermiteBurst()`；所有投掷物补全地面/墙面/载具反弹叮当声（`playGrenadeBounce`）。
- **脉冲破片雷**：球形压力波穹顶 + 贴地马赫环 + 16 道径向破片弹道 + 38 枚碎屑 + 6 团不误挡 AI 视线的爆破硝烟（`isBlastSmoke: true`）+ 持久焦黑弹坑 + `<22m` 1P 震屏；
- **青墨烟雾弹**：`2.4s` 主动嘶鸣喷烟罐（`playSmokeHiss`）分层鼓起 12 团立体青灰浓烟并真实阻断 AI 视线；
- **闪光震爆弹**：高频蓝白镁光闪球 + 冲击波环 + **真 CS2 射线 LOS 与视场夹角白金视网膜致盲屏膜**（`player.stunFlashAlpha` 渲染于 `#inkFxCanvas`，替换旧红伤屏）；
- **铝热燃烧弹**：触地瞬爆熔岩火环 + 地面焦痕 + 白炽熔渣喷泉。

### 5. V5.1 全量实机验收数据
- **无头 CLI QA (`npm run test:sim`)**：**29/29 PASS（`3.66s`）**（新增 Check 28 校验 5 车炮塔配置/瞄准/自车 OBB 防误击/射弹/过热散热 + `M` 舆图导航过门路径/AI 代驾抵达；Check 29 校验 5 态 1P 握持/四类 3.2s 分幕检视/三档拔销蓄力与握片抛飞/Pool 8 `shockwaves`/破片/烟雾罐/闪光 LOS 致盲/铝热特效）。
- **RTX 4060 实机 1080p 压测 (`docs/qa_v35_perf_report.json`)**：
  - 平视转动 **`137.2 FPS`**（`avg 7.29ms`）、穿树行走 **`113.4 FPS`**（`avg 8.82ms`）、3D PiP 双倍镜开火 **`75.8 FPS`**（`avg 13.2ms`）、180 帧综合 **`102.4 FPS`（`avg 9.77ms / p50 8.4ms / p99 20.7ms / max 20.9ms`）**；
  - `7/7` ADS 开镜射击全绿、`fboResizes = 0`、`errors = []`；逐张视觉复检 `v51_weapon_inspect_1p.png`（117 FPS）、`v51_grenade_pinpull_throw_vfx.png`、`v51_suv_roof_turret_1p.png`（136 FPS）、`v51_heli_door_gatling_1p.png`（194 FPS）、`v51_map_nav_autopilot.png` 及实时 `http://localhost:3000/` 实机浏览器 DOM/键鼠全链路验收集均零报错通过；`build_claude_fonts.py`（4,258 字形）、`restore_assets.py` 全绿、`check:git-size` 532 文件全部 `< 45 MB`、合规扫描 `0` 命中。

---

## V5.2 `-60 DC` 零损合批与 18° PiP 剔除 × CS2 破片清烟/子弹穿烟 × 闪光弹视网膜残像 × 战术 `+1` 速换弹/空仓挂机/弹片温雷 × 联机共乘炮塔同步

### 1. 零画质损耗 `-60 DC` GPU/CPU 减负（`VehicleSystem.js`, `VFXPool.js`, `WeaponSystem.js`, `main.js`）
- **共享载具 PBR 材质池与线性顶点色无损合批**：将 `buildVehicleMesh()` 的全舰队 ~168 份重复材质收敛为 **`<= 21` 份模块级共享 PBR 材质**；暗饰/防撞杠/座椅/红条经 `stampVertexColor` 合并至单 `trimVertexMat` 网格（保留车漆、铬合金、玻璃与发光车灯独立材质），`buildDetailedWheel` 将轮胎与五辐合金轮毂合并为单网格（每车省 4 DC），炮塔 `bodyParts` 与黄铜弹链合并为单网格，炮口星焰合并为单网格并在闲置时置 `visible = false`。
- **闲置池与 1P 枪焰剔除 + 30Hz 测距仪节流 + `18°` PiP 窄视锥剔除**：8 大 `VFXPool` InstancedMesh 闲置 `count === 0` 及 1P `muzzleFlame`/`barrelSmoke` 全程 `visible = false`；修复 `WeaponSystem.updateViewModel` 中 `|| _dir.distanceToSquared` 绕过节流导致每帧旋转触发 162 骨骼胶囊射线的 CPU 热点，统一收敛为 30Hz 且仅在 `isAds || usePip || laserVis` 时执行；3D PiP 渲染前按 `pipCam` 18°/12° 窄视锥临时隐藏视锥外 Bot 与非乘载具，零损耗保持 `384×384` 原生画质。

### 2. CS2 级动态体积烟雾交互 × 闪光弹视网膜残影截帧（`VFXPool.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `main.js`）
- **`disperseSmokeByExplosion` 与 `carveSmokeByRay`**：脉冲破片雷或 `25mm`/`30mm` 机炮在浓烟内引爆时将烟团径向吹散压缩 `2.25s` 并暂抑周边喷烟罐 `1.4s`；步枪/重机枪/加特林子弹穿过浓烟时实时削薄烟团开辟视野缝隙；`isLineBlockedBySmoke` / `isInsideSmoke` 同步采用 `_smokeDensityFactor(s)`，实现玩家与 AI 一致的清烟视线博弈。
- **闪光弹视网膜残像 (`captureStunAfterimage`)**：直视闪爆瞬间单次抓帧至 `320×180` 离屏画布（`0` FBO 重建、零稳态消耗、零 `shadowBlur`），在褪去的白金屏膜下以微偏移双像渲染灼烧残影，叠加 `ProceduralAudio.playStunConcussion` 的 `2950 Hz + 4200 Hz` 双频耳鸣衰减。

### 3. 硬核 1P 枪械质感与按 `R` 弹片温雷（`WeaponSystem.js`, `ProceduralAudio.js`, `main.js`）
- **空仓挂机 & `0.82×` 战术 `+1` 速换弹**：`ammo === 0` 时 `QSZ-92G` 银套筒与步枪枪机保持后退锁止；膛内有弹换弹时长缩减至 `0.82×`、跳过拉栓阶段并装填至 `magSize + 1`（`QBZ-191 31/177`、`QSZ-92G 16/89` 等闭膛武器）。
- **`0.14s` 检视打断阻尼**：`_cancelInspectSmooth()` 捕获当前检视位姿偏移并以 `exp(-dt * 22)` 指数归位，消除检视中途开火/开镜/挥刀瞬切感。
- **按 `R` 弹片温雷 (`cookHeldGrenade`)**：持雷按住投掷时按 `R` 立即弹飞金属保险握片并启动手内实时引信倒计时（每 `0.5s` `playGrenadeCookTick` 金属滴答 + 右下 HUD 实时秒数），松手继承剩余引信凌空瞬爆，超时 `<=0.08s` 自动前抛。

### 4. 多人联机共乘炮塔实时同步 & V5.2 全量实机验收
- `MultiplayerClient` 零增字节复用 20Hz 状态包 `yaw/pitch` 驱动同乘炮手 `aimTurretWorld`，收到 `peer_fire` 时触发 `VehicleSystem.pulseRemoteTurretFire` 并传入 `ignoreVehicleId` 防止远端炮弹误击自车 OBB；`server/index.mjs` 升至 `5.2.0`。
- **无头 CLI QA (`npm run test:sim`)**：**30/30 PASS（`3.86s`）**（新增 Check 30 全覆盖共享载具材质、闲置枪焰/VFX 剔除、破片清烟/实弹穿烟 LOS、空仓挂机/战术 `+1` 换弹/检视平滑打断/按 `R` 温雷及双端联机炮塔同步）。
- **RTX 4060 实机 1080p 验收 (`docs/qa_v35_perf_report.json`)**：南门 Draw Calls 由 V5.1 `481 DC` 降至 **`421 DC`（`-60 DC` / 低于 V5.0 的 `454 DC`）**、SUV 车顶炮塔 **`111 DC`**、副驾实机 **`130 FPS · 184 DC`**、180 帧中位帧时 **`p50 = 8.4–8.5ms`（`118 FPS`）**、`walkAcrossTrees` 最高 **`126.1 FPS`（`max 12.7–16.4ms`）**、`hipfirePan` **`116.1–133.3 FPS`**、`max = 20.9ms`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜实弹全通；实机浏览器验证 `v52_cs2_smoke_blast_clear_and_cook.png` 及真实键鼠 `4`+长按+`R` 温雷、`F` 检视开火打断、`R` 战术换弹上膛 `31/177` 全通零报错；`restore_assets.py`、`check:git-size` 与合规扫描全绿。

---

## V5.3 GTA5 级载具分部位毁伤与主驾 `R` 纳米修复 × AI 掩体丢雷/闪避与 `[E]` 反投活雷 × 16:40 暗房连拍击杀高光显影

### 1. GTA5 级载具部位毁伤物理与驾驶位 `R` 键纳米修复（`VehicleSystem.js`, `WeaponSystem.js`, `ProceduralAudio.js`, `main.js`）
- **多部位精准射线判定 (`raycastVehicles` + `applyPartDamage`)**：扩展直升机粗检半径并独立球体判定 `heli` 尾桨（`[0.22, 2.08, 5.76], r = 0.92`）与陆地四轮（`wheelLocals` `suv r = 0.44 / coupe r = 0.36`），辅以主 OBB 前置引擎舱（`1.45×` 暴击）与主车体分段分类，步枪/重机枪及爪刀近战统一经 `applyPartDamage` 结算。
- **爆胎失控物理与轮毂火花**：单胎击穿（`45 HP`）即刻在 `pivot` 内瘪胎缩放（`scale(1, 0.74, 0.74), y = -0.10`）、触发 `playTireBlowout` 泄气尖爆音效、限制最高速度并叠加偏航拖拽/高频抖动与滚转倾斜；车速 `> 3.2 m/s` 时轮毂着地点持续溅射橙色火花；车体 `< 38% HP` 自动冒出 `isBlastSmoke: true` 破损黑烟（不误挡 AI 视线）。
- **直升机尾桨断裂与自旋迫降**：击断 `MH-6` 尾桨（`65 HP`）将尾桨残缺缩扁、播放 `playRotorFailure`、激活反扭矩持续偏航自旋（`+2.95 rad/s`）、可控自旋下降（`vy <= -3.2 m/s`）、滚转振荡与尾部黑烟尾迹，留足窗口供乘员按 `E` 跳伞并触发 `断翼迫降` 暗房显影。
- **无冲突主驾 `R` 键纳米修复 (`repairVehicle`)**：仅在主驾（`isLocalDriver()`）时响应 `KeyR`，`6s` 冷却恢复所有爆胎、尾桨状态并 `+260 HP`，右下 HUD 实时提示损毁部位与按 `R` 修复。

### 2. AI 战术投掷物、6.2m 活雷闪避、360° 危险箭标与 `[E]` 反投活雷（`BotAndHordeDirector.js`, `WeaponSystem.js`, `main.js`）
- **AI 抛物线掩体驱逐与破片清烟**：非 `synth` 武装 AI 在目标掩体遮蔽 `>= 1.25s`（`8–29m`）或被烟雾弹阻挡视线（`8–27m`）时，经 `2.4m` 前向无碰撞检测后调用 `spawnExternalGrenade` 抛投 `frag`/`stun`（全局 `6.5s` / 单体 `16s` 冷却）。
- **活雷 6.2m 径向冲刺闪避**：全员非致盲 Bot 检测到 `6.2m` 内活跃非烟雾手雷时自动解除蹲姿并以 `1.24×` 速度径向撤离。
- **360° 危险箭标与 Priority-0 `[E]` 反投 (`以彼之道`)**：`#inkFxCanvas` Section 6（零 `shadowBlur`）绘制 `14m` 内活跃手雷的朱红/琥珀方位双箭标、引信弧形进度与 `⚠ [E 反投] 1.9s` 提示；`triggerInteract()` 最高优先级检测 `< 2.95m` 可反投活雷，`throwbackGrenade()` 翻转归属与阵营、延长引信至 `>= 1.18s` 并沿准星高速反甩。

### 3. 16:40 暗房 35mm 连拍击杀高光印记 × 零 `preserveDrawingBuffer` 全彩抓帧（`main.js`, `ProceduralAudio.js`）
- **渲染后同步帧内抓帧**：针对 WebGL 默认 `preserveDrawingBuffer: false` 导致渲染外调用 `drawImage` 截出黑框的问题，改用 `pendingHighlightSnapshot` / `pendingStunSnapshot` 标志位，在 `animate()` 中 `postPipeline.render` 结束后的同一同步 tick 立即复制至 `96×54` 离屏缓冲（`0` 额外 WebGL Draw Call、`0` FBO 重建），随后进入 `drawInkFxCanvas` 渲染。
- **零圆角 35mm 胶片暗房连拍条（零 `shadowBlur`）**：位于右上 `#killfeed` 下方（`by = 212 * dpr` 零遮挡），配备 35mm 齿孔、实时全彩 16:40 击杀定格、Claude Serif 高光标题（`一击破颅`/`青锋背刺`/`凌空瞬爆`/`以彼之道`/`重机压制`/`断翼迫降`/`双连破敌`–`五连绝尘`）、朱红 `013` 印章与 `playHighlightChime` 五声音阶风铃音效。

### 4. 渲染剔除补齐 & V5.3 全量实机验收
- 补充 `BotAndHordeDirector` 撤离信标视锥剔除与 `pipCam` 18° 窄视锥物资箱预剔除，保持全画质 `postQuality = 0.85` 零降级。
- **无头 CLI QA (`npm run test:sim`)**：**31/31 PASS（`3.57s`）**（新增 Check 31 全覆盖爆胎射线/瘪胎/偏航/修复、直升机尾桨射线/自旋迫降/修复、AI 丢雷与 6.2m 闪避、`[E]` 反投活雷、五声风铃音效及零 `shadowBlur` 扫描）。
- **RTX 4060 实机 1080p 验收 (`docs/qa_v35_perf_report.json`)**：南门稳态 **`435 DC`（`postQuality = 0.85` 满画质、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜实弹全绿）**，`hipfirePan = 109.1 FPS (p50 8.4ms)`、`walkAcrossTrees = 102.1 FPS (p50 8.4ms)`、`pipAdsFiring = 76.2 FPS (p50 12.5ms)`、`overall180 = 93.5 FPS (p50 8.5ms, max 20.9ms)`；肉眼核验 `v53_highlight_stamp_and_throwback.png` 暗房全彩缩略图零遮挡、爆胎越野与 `[E 反投]` 箭标全部精准到位；实机浏览器 DOM/键盘实测 `SDZGTA V5.3`、`P` 召车登车、主驾 `R` 纳米修复反馈与 `E` 下车 0 报错通过；`build_claude_fonts.py`（4,261 字形）、`restore_assets.py`、`check:git-size`（534 文件全部 `< 45 MB`）与合规扫描 `0` 命中。

---

## V5.4 CS2 薄掩体穿墙 × 载具毁伤位掩码与活雷反投联机同步 × 移动端触控闭环 × 16:40 暗房四连拍底片相册与 PNG 冲洗 × 24 物资箱 3-InstancedMesh 合批

### 1. CS2 级薄掩体实弹穿墙（`WeaponSystem.js`, `main.js`）
- 在 `WeaponSystem.update()` `worldHit` 分支新增单次反向短射线壁厚测算（零稳态开销）：仅对双面薄掩体（`0.02m <= thickness <= maxThick` 且出口处为开放空间）放行穿透，自动拒绝单面建筑外墙壳、地面与厚石墙；重机枪/AWM 支持 `<= 0.62m`（`0.72×` 伤害）、步枪 `<= 0.38m`（`0.58×`）、手枪/微冲 `<= 0.24m` 木/门/玻璃（`0.48×`），穿出面生成弹孔并传递 `penetrated: true`，穿墙击杀播报 `[穿墙爆头]` / `[穿墙解构]` 并触发 `隔墙破敌` 暗房高光。

### 2. 多人联机载具毁伤位掩码 × 活雷投掷与反投认领同步（`VehicleSystem.js`, `server/index.mjs`, `MultiplayerClient.js`, `main.js`）
- `VehicleSystem.encodeDamageMask()` / `applyRemoteDamageMask()` 将 4 轮爆胎位（4 bit）、直升机尾桨断裂位（1 bit）与装甲百分比（7 bit）无损编码至既有 20Hz 状态包 `vp[6]`；`MultiplayerClient.sendState()` 监听 `vdMask` 变化确保原地爆胎或主驾按 `R` 纳米修复即时同步，远端行驶同步喷射爆胎轮毂火花与残缺尾桨低速旋转。
- `server/index.mjs`（升至 `5.4.0`）新增 `grenade` -> `peer_grenade` 与 `grenade_claim` -> `peer_grenade_claim` 广播；`WeaponSystem` 分配全局 `gid` 并提供 `applyRemoteGrenadeClaim()`，联机端 `[E]` 反投活雷跨端同步翻转归属、阵营与弹道，消除重复引爆。

### 3. 移动端 V5.4 触控闭环 × 16:40 暗房四连拍底片相册与 PNG 冲洗（`MobileTouchHUD.js`, `public/index.html`, `main.js`）
- `MobileTouchHUD` 新增动态浮现的 `#touchThrowbackBtn`（`< 2.95m` 弹出 `⚠ 反投活雷`）、`#touchCookBtn`（持破片雷显示 `弹片温雷 R` 与实时引信秒数）及主驾 `#touchVehRepair`（`纳米修复 R` / 损毁高亮 / 冷却倒计时）。
- `main.js` 维护 4 帧 `128×72` `highlightAlbum` 环形相册，在 `postPipeline.render` 后的同一同步帧内无额外 Draw Call 抓帧写入；`#lobbyModal` 内置零圆角 35mm 齿孔 `#darkroomAlbumStrip` 与 `冲洗 013 战报底片 PNG` 按钮（`buildContactSheetCanvas` 合成 `960×340` 无 `shadowBlur` 暗房战报底片并支持一键下载）。

### 4. 24 物资箱 3-InstancedMesh 零损合批 & V5.4 全量实机验收
- 将 `BotAndHordeDirector` 中 24 个烽火物资箱的 72 个独立网格重构为 3 个预热 `InstancedMesh`（`_lootBodyInst`、HDR 泛光 `_lootGlowInst` 与旋转 `_lootBeaconInst`，合计 `<= 3 DC`，画质零降级），单步将南门稳态 Draw Calls 由 `446 DC` 压降至 **`429 DC`**。
- **无头 CLI QA (`npm run test:sim`)**：**32/32 PASS（`3.84s`）**（新增 Check 32 全覆盖载具毁伤位掩码编解码、双端 WS `vp[6]` 与 `grenade`/`grenade_claim` 同步、CS2 0.18m 薄墙穿透与 1.40m 厚墙拦截、移动端触控闭环与暗房相册 DOM 及零 `shadowBlur`）。
- **RTX 4060 实机 1080p 验收 (`docs/qa_v35_perf_report.json`)**：南门稳态 **`429 DC`（`postQuality = 0.85` 满画质、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿）**，`hipfirePan = 100.7 FPS (p50 8.4ms)`、`walkAcrossTrees = 103.6 FPS (p50 8.4ms)`、`pipAdsFiring = 75.8 FPS (p50 12.5ms)`、`overall180 = 91.5 FPS`，实机巡逻战局实测 `wallbangShots = 9–10`；肉眼核验 `v54_darkroom_album_and_dossier.png` 4 帧全彩暗房底片零遮挡且 `exportContactSheetDataUrl()` 输出有效 `960×340` PNG；实机浏览器验证 `SDZGTA V5.4`、暗房相册 4 格与一键冲洗导出 0 报错通过；`restore_assets.py`、`check:git-size`（535 文件全部 `< 45 MB`）与合规扫描 `0` 命中。

---

## V5.5 碎玻璃/木门破片弹道 × 零 DC 漂移胎痕与氮气尾焰 × 低空直升机战术索降突入 × 844×390 横屏零重叠 × 4 档室内合批与离屏 Bot 剔除（419 DC / 106.9 FPS）

### 1. 碎玻璃晶簇 & 木门破片弹道 × 全枪系薄玻璃穿透（`CampusCollider.js`, `VFXPool.js`, `ProceduralAudio.js`, `WeaponSystem.js`）
- `CampusCollider.inferSurfaceRole` 新增 `'door'` 材质分类（匹配 `门|door|414D53`）；`VFXPool.spawnImpact` 与 `spawnBulletDecal` 分别对 `'glass'` 输出 `16` 片青白冰晶破片 + `1.42×` 霜裂星芒贴花、对 `'door'` 输出 `11` 片木屑 + `1.15×` 裂木弹孔，并同步触发 `ProceduralAudio.playGlassShatter`（高通噪 + 3 段晶振泛音）与 `playDoorSplinter`。
- `WeaponSystem` 放行含 `S12K` 在内的全枪系穿透 `<= 0.28m` 薄玻璃（伤害保留 `>= 0.82×`），爪刀近战同步联动玻璃/木门破片与声学反馈。

### 2. 零额外 Draw Call 地面漂移轮胎印、胎烟尖啸与氮气尾焰（`VFXPool.js`, `VehicleSystem.js`, `ProceduralAudio.js`）
- `VFXPool.decals` 单 DC 环形缓冲扩容至 `192` 槽，新增 `spawnTireSkid(pos, yaw, widthScale, lenScale)` 直接复用既有 `decals` `InstancedMesh`（**`0` 额外 Draw Call**）。
- `VehicleSystem.update` 在地面载具 `> 7.2 m/s` 手刹或急转漂移时沿后轴轮位持续压印胎痕、间歇释放 `isBlastSmoke` 白灰胎烟并经回调触发 `240ms` 节流 `playTireScreech`；按 `Shift` 加速时从双尾管喷射青蓝/琥珀氮气火花（`boostBursts`）。

### 3. 低空直升机 / VTOL `3.5–28m` 战术索降突入与 `844×390` 横屏手机零重叠（`main.js`, `MobileTouchHUD.js`, `public/index.html`, `server/index.mjs`）
- 驾驶或乘坐 `heli`/`vtol` 于 `3.5m <= agl <= 28.0m` 按 `E` 离机，在 1P 胸前 `0.36m` 部署可复用 3D 编织索降绳（`fastRopeMesh`，闲置 `visible = false` 严格 `0 DC`），以 `-9.6 m/s` 平滑速降、**全程支持 1P 举枪开火与零坠落伤害**（`fallDamageCount` 独立计数），落地激活 `5.5s` **`索降突入`** 暗房高光窗口；上下车置 `hudAcc = 1.0` 实现零延迟 HUD 切换，实时提示 `E 索降` / `E 跳伞` / `E 离车` 并联动 `MobileTouchHUD.setExitLabel()`。
- 精细打磨 `body.touch-mode` 布局：隐藏重复桌面次行 `.tape-tab-row-sub`、下移 `#weaponCard` 至 `top: 52px`、单行锁定 `.skill-pill`，重排 `.touch-veh-right` / `.touch-alert-bar` / `#voiceSubtitle` / `#interactPrompt` 纵横安全间距；`server/index.mjs` 升至 `5.5.0`。

### 4. 4 档室内 PBR 合批 + 背后离屏 Bot 视锥剔除 & V5.5 全量实机验收
- `CampusWorld.mergeInteriorsByZone` 将不透明非自发光室内外网格归并为 4 档质感桶（光泽/哑光 × 介质/金属，100% 保留三角面、顶点色、透明玻璃与自发光），`interiorDrawCalls` 由 `191 -> 166 DC（-25 DC）`；`BotAndHordeDirector` 收紧背后离屏 Bot 视锥剔除（`12m -> 4.5m`）并补齐乘员/QA 锁定目标视锥剔除，`TacticalAvatar.setDetailDistance` 在 `> 26m` 自动隐藏次像素脚底影盘。
- **无头 CLI QA (`npm run test:sim`)**：**33/33 PASS（`3.78s`）**（新增 Check 33 覆盖门/玻璃分类、碎玻璃与木屑 VFX/音效、`S12K` 薄玻璃穿透、192 槽零 DC 胎痕、载具漂移/氮气尾焰、索降与 `844×390` 样式及零 `shadowBlur`）。
- **RTX 4060 实机 1080p + `844×390` 手机横屏双上下文验收 (`docs/qa_v35_perf_report.json`)**：南门稳态降至历史新低 **`419 DC`（较 V5.4 `-10 DC`，`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿）**，180 帧均值跃升至 **`106.9 FPS`**（`hipfirePan = 125.2 FPS (max 16.7ms)`、`walkAcrossTrees = 119.0 FPS (max 12.6ms)`、`pipAdsFiring = 85.7 FPS (max 20.9ms)`、`p50 = 8.4ms`、`p95 = 16.6ms`、`p99 = 18.3ms`、`max = 20.9ms`）；肉眼核验 `v55_heli_fast_rope_and_skids.png`（1P 索降绳、胎痕、`[战术索降中]` HUD 与 `索降突入` 暗房印记，触地 `fallDamageCount: 0 -> 0`）及 `v55_mobile_844x390_touch_parity.png`（步战含 `.tape-tab-row` / `#touchThrowbackBtn` / `#touchCookBtn` 与直升机主驾含 `#touchVehRepair` 全部 `overlaps: []`，`79 FPS · 427 DC`）；实机浏览器纯键鼠验证 `SDZGTA V5.5`、`Shift+P` → `Space` 悬停 `E 索降` → `E` 索降触地 `HP 100 / 护甲 100` 0 报错通过；`restore_assets.py`、`check:git-size`（537 文件全部 `< 45 MB`）与合规扫描 `0` 命中。

---

## V5.6 全六域载具远光与机腹战术探照灯 × 零字节 `vp[6]` 灯光同步 × 实时 `/api/rooms` 在线大厅与断线重连 × 3D 队友标牌 × 16:40 暗房 `960×392` 弹道结案战报（417 DC）

### 1. 全六款四域载具远光灯、机腹战术探照灯与动态刹车灯（`VehicleSystem.js`, `ProceduralAudio.js`, `MobileTouchHUD.js`, `main.js`）
- 在 `SHARED_VEHICLE_MATS.base` 新增 `headOffMat`、`tailBrakeMat` 与共享 `rotorBlurMat`（全舰队 6 款载具总独立材质严格控制在 `<= 20 <= 24`），全部 6 款载具（SUV/轿跑/快艇/MH-6/VTOL/天梭 SSTO）补齐灯具网格引用并支持 `syncLightMaterials()` 即时切换；地面载具减速/倒车/手刹自动点亮高亮刹车灯 `tailBrakeMat`。
- 复用单盏常驻零重编译 `sharedHeadlight`：空中/空天载具开启时自动切换为 `128m / 135 强光` 冷白下视 **机腹战术探照灯**，陆地/水面载具保持 `56m / 44` 暖白双束远光灯；车内按 `L` / `K` 或手机主驾 `#touchVehLight` 切换并触发 `ProceduralAudio.playLightSwitch` 机械拨杆声，切入黄昏/夜间自动开灯。
- 将 `headlightsOn`（**Bit 12 = `4096`**）与 `braking`（**Bit 13 = `8192`**）无损压入既有 `vp[6]` 载具位掩码（**`0` 额外字节**），实现全房多人载具大灯/探照灯与刹车尾灯实时同步。

### 2. 实时 `/api/rooms` 在线房间大厅、指数退避 WS 自动重连与无 `shadowBlur` 3D 队友标牌（`server/index.mjs`, `MultiplayerClient.js`, `public/index.html`, `main.js`）
- `server/index.mjs`（升至 `5.6.0`）升级 `/api/rooms` 输出按在线人数降序排列的房间及阵营分布 `{ ok: true, version: '5.6.0', rooms: [{ id, players, alpha, bravo, ffa }] }`；`#lobbyModal` 内置零圆角 `#liveRoomsStrip` 实时房间胶囊列表与 `#btnRefreshRooms` 按钮，点击即刻跨房切入。
- `MultiplayerClient` 新增 `_closeSocketOnly()` 与 `_scheduleReconnect()` 指数退避断线重连（`1.2s × 1.8^n`，上限 `8s`，主动 `disconnect()` / 切房自动清除定时器防重复建连），并将背后离屏真人视锥冗余从 `144` 收紧至 `20.25`（`4.5m`）。
- `#inkFxCanvas` 新增第 8 段零 `shadowBlur` 友方真人 3D 菱形标牌 + 呼号/距离/语音指示（单机 `peers.size === 0` 时早退严格 `0` 开销）。

### 3. 16:40 暗房 `960×392` 弹道结案战报底片 & V5.6 全量实机验收
- `main.js` 实时追踪 `shotsFired`、`shotsHit`、`headshotKills`、`damageDealt`、`weaponKills`、`wallbangKills`、`fastRopeKills` 与 `throwbacks`，在 `#lobbyModal` 内 `#darkroomTelemetryLine` 实时更新，并将 `buildContactSheetCanvas()` 升级为 **`960×392`** 五栏结案弹道战报底片（零 `shadowBlur`）。
- **无头 CLI QA (`npm run test:sim`)**：**34/34 PASS（`5.70s`）**（新增 Check 34 完整验证 6 载具灯光与 `<= 24` 材质上限、探照灯 `intensity >= 120 / distance >= 110`、`vp[6]` Bits 12/13 联机往返、`/api/rooms` 实测、`MultiplayerClient` 自动重连调度与取消、及全量静态零 `shadowBlur` 守卫）。
- **RTX 4060 实机 1080p + `844×390` 横屏手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：南门稳态降至 **`417 DC`（`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿、180 帧综合 `68.8 FPS / p50 12.6ms / p99 24.7ms / max 25.1ms`）**；实拍 `v56_night_heli_searchlight_and_lights.png`（夜间 `21:30` MH-6 悬停开启 `135` 强光机腹探照灯、`199 FPS · 94 DC`）、`v54_darkroom_album_and_dossier.png`（验证 `960×392` 战报导出、在线房间胶囊与实时弹道结案条）及 `844×390` 手机步战/主驾（含 `#touchVehLight` + `#touchVehRepair`，`overlaps: []`）；实机浏览器纯键鼠操作验收 `SDZGTA V5.6`、`P` 召车 → `L` 开远光灯（`[车灯:开]`）→ `E` 离车 → `Esc` 打开总卷核验在线房 `sdz-main · 1人 (A:1/B:0)` 与暗房弹道战报条均 `0` 报错通过；`build_claude_fonts.py`（4,262 字形）、`restore_assets.py`、`check:git-size`（538 文件全部 `< 45 MB`）与合规扫描 `0` 命中。

---

## V5.7 – V5.8 44 骨全身仿真生物力学 × 跑酷翻越/滑铲跳/破窗突入 × 掩体架枪与灌木飞叶 × 浅角跳弹啸叫 × 伴战潜行与腿伤跛行 × 稳频防抖与 013 生涯卷宗（390 DC / 78.3 FPS）

### 1. 跑酷低障翻越、高台攀爬、滑铲跳衔接与破窗突入（`CampusCollider.js`, `WeaponSystem.js`, `MobileTouchHUD.js`, `main.js`）
- `CampusCollider` 新增 `proxyTopAt()`、`queryFoliageOverlap()`、`probeVaultOrMantle()` 与 `probeCoverBrace()`：面向 `0.43–1.16m` 护栏/课桌/矮墙按 `Space` 触发翻越（`vault`），面向 `0.43–1.74m` 平台/货箱触发高台攀爬（`mantle`），严格拒绝 `> 1.74m` 高墙；`tryStartPlayerVault` 联动滑铲中按 `Space` 实现 `0.88×` 加速翻越或 `1.14×` 滑铲跳动量延续（`slideCancelCount`），并在翻越 `'glass'` 窗台时自动触发破窗晶簇与 `playGlassShatter`（`glassVaultCount`）。
- 修正首次实拍复检在 `v57_parkour_vault_and_biomechanics.png` 捕获的 1P `leftHandGroup` 负向 `rx` 浮肘穿帮：改为正向 `rx = +0.22 * venv` 与 `position(-0.125, -0.085, +0.025) * venv`，复拍确认 1P 翻越左手由屏幕下缘连续自然前伸、零截断。
- 新增楼梯/路沿垂直平滑弹簧 `stepSmoothY`、软灌木绿篱穿梭飞叶粒子/摩擦音效（复用既有 `288` 槽 `sparks` 零额外 DC）、20Hz 掩体架枪稳镜（`-42%` 后坐力、`-80%` 开镜晃动与蹲姿开镜智能踮脚探射），以及移动端 `.tbtn-jump` 动态 `跳 ↔ 翻越/攀爬`。

### 2. 44 骨全身生物力学、AI 自主翻越/伴战潜行同步与腿伤跛行（`HumanoidBiomechanics.js`, `TacticalAvatar.js`, `BotAndHordeDirector.js`, `MultiplayerClient.js`）
- 44 根骨骼完整加入下身横移扭腰（`Spine1/Spine2/Chest` 逆向稳枪）、负速倒退步态、头颈视线注视（`Neck 35% + Head 65%`）、跑后呼吸起伏、深水浮力游泳姿态、翻越左手双骨撑障 IK、3P 胸袋换弹 IK 与腿部中弹不对称跛行步态（`limp`）；联机状态 `flags` 新增 **Bits 5..8**（`vaulting / swimming / sliding / reloading`，零额外字节）。
- `BotAndHordeDirector` 实装 AI 自主低障翻越（实机南门战局自主触发 `aiVaultCount = 5`）、14 发掩体下蹲换弹、5Hz 墙角探头（`aiCoverPeeks = 4`）、友方伴战队友 `20m` 内镜像玩家下蹲潜行（`companionStealthSyncs`）与敌方腿部受创 `2.4s` 跛行减速（`0.68×` 移速，`legStaggerHits`）。

### 3. 浅角跳弹物理反射与啸叫 × 稳频单帧毛刺免疫 × 013 持久化生涯卷宗（`WeaponSystem.js`, `ProceduralAudio.js`, `PerformanceOptimizer.js`, `main.js`, `server/index.mjs`）
- `WeaponSystem` 在子弹未穿墙且以 `< ~16.2°` 浅入射角击中 `'stone'`/`'metal'` 表面时（排除霰弹多丸），沿法线反射跳弹（`0.54×` 速度、`0.55×` 伤害，复用现有弹道与火花池 `0` 额外 DC）并触发 `ProceduralAudio.playRicochetWhine`（`3100→1180 Hz` 金属啸叫）。
- `AdaptiveQualityGovernor` 增加单帧 `>= 62ms` 截图/GC 尖刺屏蔽与连续 `>= 3` 慢帧滞回，并在 `resetPerfStats()` 还原 `postQuality = 0.85` 与 `fboResizes = 0`，根治连续截图读回引发的误降级。
- `main.js` 新增安全容错 `localStorage` 持久化 **`013` 生涯卷宗**（`sdzgta_career_v58`），累计记录撤离次数、带出资产、生涯淘汰与最高连杀，撤离/夺冠时自动冲洗一帧暗房高光底片并同步呈现在大厅 `#darkroomTelemetryLine` 与 `960×392` 战报 PNG；全端版本统一升至 `5.8.0`。

### 4. V5.8 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**36/36 PASS（`5.87s`）**（Check 35 + Check 36 全面验证 44 骨生物力学、翻越/攀爬/灌木/架枪、联机 Bits 5..8、浅角跳弹反射 vs 垂直终止、伴战潜行同步、腿伤跛行、稳频毛刺免疫及静态零 `shadowBlur` 守卫）。
- **RTX 4060 实机 1080p + `844×390` 横屏手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：南门稳态降至历史新低 **`390 DC`（`postQuality = 0.85` 满画质、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿）**，180 帧综合 **`78.3 FPS`（`hipfirePan = 86.2 FPS`、`walkAcrossTrees = 88.9 FPS / max 16.5ms`、`pipAdsFiring = 64.6 FPS / max 24.8ms`、`p50 = 12.5ms`、`p95 = 16.8ms`、`p99 = 21.0ms`、`max = 24.8ms`）**；视觉复查 `v57_parkour_vault_and_biomechanics.png`（1P 翻越无缝零穿帮、`翻越` 姿态标签与 44 骨队友同框）、`v56_night_heli_searchlight_and_lights.png`（`224 FPS · 92 DC` 夜间 `135` 强光机腹探照灯）及 `844×390` 移动端步战/主驾全绿 **`overlaps: []`**；实机浏览器纯键鼠操作验收 `SDZGTA V5.8`、`W/Space/C` 动作与 `Esc` 总卷 `生涯撤离` 遥测条 `0` 报错通过；字库重建 `4,263` 码位，全仓合规与 `< 45 MB` 体积守卫全通过。

---

## V5.9 战术爪刀五态 CS2 动作彻底重做 × 反握食指穿环开合手指组 × 零闲置 DC 3D 月牙刀光 × 3P/联机跨身挥砍（383 DC / 86.1 FPS）

### 1. 反握虎爪 1:1 重建、独立开合握指骨骼与视锥防断层前臂（`WeaponDefs.js`）
- 废弃原手枪扳机握持，为 `mode === 'karambit'` 单独建制 CS:GO/CS2 经典**反握虎爪右手**：固定 3 指节食指沿 `X` 轴同轴穿过顶部黄铜保护环（`knifePivot` 锚定在 `(0.012, 0.022, 0.010)`），中指/无名指/小指与拇指独立编组为 `karambitFingers` 关节组，在转刀瞬间向外张开避让手柄、接刀瞬间干脆合拢。
- 重建 `knifePivot` 内部 32 部件反握爪刀（黄铜保护环 + 尾刺、4 段向下人体工学 G10 握柄、青钛全龙骨内衬、3 枚黄铜星形螺钉、8 段 `C¹` 解析圆弧青钛曲刃 + 内凹银刃 + 暗钛血槽）；将 1P 双前臂延展过相机近裁剪面并将左手 CQB 招架位拉开至 `(-0.245, -0.115, -0.020)`，首次复拍后修正高角度横斩袖口露出并重构 `XZ` 水平斜切面预分配 `slashTrail` 3D 月牙刀光（闲置严格 `visible = false`、`0 DC`）。

### 2. 五态 1P 爪刀动作编排、长按连斩、3P 挥砍与多段拟音（`WeaponSystem.js`, `ProceduralAudio.js`, `HumanoidBiomechanics.js`, `TacticalAvatar.js`, `main.js`）
- **0.42s 出刀指环 360° 飞旋**：`equip('karambit')` 触发开指 `-2π` 穿环甩出、拍柄震动与 `ProceduralAudio.playKnifeDraw`（金属滑轨 + 转环 + G10 拍柄三层拟音），发起攻击立即清零 `drawTimer` 保持 `0ms` 响应。
- **长按三段轻挥连斩 (`LMB`) + 重击蓄力背刺 (`RMB`)**：解除 `main.js` 近战连发禁令，支持按住左/右键连续挥砍；三段轻斩（`① 反手外挂横撩 → ② 正手回环横割 → ③ 指环旋腕挑劈`）与重击蓄力反手下扎采用「蓄力 → 爆发甩腕 → 阻尼回位」非对称曲线，将剧烈刀身翻转放于独立 `knifePivot` 以保持前臂自然出画，同步驱动左手独立招架反平衡、1P 镜头微震与三段差异化 `playMeleeSwing` / 背刺共振和弦。
- **三幕开指检视 + CS2 连按 `F` 无限花式转环**：Act 1 开指 `+4π` 双圈飞旋（`ringSpin`）→ Act 2 侧刃逆光鉴赏 → Act 3 开指 `-2π` 反旋合指锁握（`knifeCatch`）；检视中途再按 `F` 无缝衔接连续转环循环。
- **3P 与联机同步**：修正 3P 爪刀左手高位贴胸招架，挥砍时 `HumanoidBiomechanics` 沿 `_vFwd`/`_vRight` 驱动右臂交替跨身斜斩，经既有 `fire` 通道实时广播至全房并播放空间挥刀风声。

### 3. V5.9 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**37/37 PASS（`5.68s`）**（新增 Check 37 完整校验 0.42s 出刀飞旋与 `0ms` 攻断、三段连斩 `0→1→2→0`、左手独立招架、`slashTrail` 挥砍点亮/闲置 `0 DC`、开指检视与 `F` 无限转环及 3P 跨身挥砍）。
- **RTX 4060 实机 1080p + `844×390` 手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：南门稳态刷新新低 **`383 DC`（`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿）**，180 帧综合 **`86.1 FPS`**（`hipfirePan 99.3 FPS / max 16.6ms`、`walkAcrossTrees 95.4 FPS / max 16.6ms`、`pipAdsFiring 69.9 FPS`、`p50 12.4ms`、`p95 16.7ms`）；复拍并肉眼逐帧复检 `v59_karambit_slash_and_ring_spin.png` 与 `v59_karambit_inspect_open_fingers.png` 确认水平斜切月牙刀光、反握食指穿环青锋与无断层双臂完全达标；实机浏览器纯键鼠检验 `SDZGTA V5.9`、`3` 切爪刀、三连轻斩、重刺与 `F` 转环检视 `0` 报错通过。


---

## V6.0 爪刀全屏动态挥砍与指环飞旋彻底修复 × 高带宽零阻尼跟踪 × 大臂连续袖管零穿帮 × 走跑摆环与长按 F 持续转刀（381 DC / 76.7 FPS）

### 1. 实机根因定位与连续大臂防穿帮几何（`WeaponDefs.js`, `WeaponSystem.js`, `public/index.html`）
- 定位 V5.9 实机挥刀幅度偏弱的三大根因：① `WeaponSystem.js` 末尾 `lerpPos = Math.min(1, dt * 16)`（`tau = 62.5ms`）对 `45ms` 蓄力 + `51ms` 反向甩腕造成 ~80% 低通衰减；② V5.9 为隐藏 `z=0.54` 前臂端盖而被迫收缩横扫位移，未能跨过中心准星 `x = 0`；③ 走跑/甩头时 `knifePivot` 静止锁死，且 `<script type="module" src="/dist/sdzgta.bundle.js">` 未带版本查询串。
- 在 `WeaponDefs.js`（`mode === 'karambit'`）将双臂升级为「手腕 → 前臂 → 圆肘 → 大臂直达相机后方肩点（`rShoulderPos=(0.54,-0.48,1.08)` / `lShoulderPos=(-0.54,-0.48,1.06)`）」完整连续袖管及配套双白校服条纹，数学验证所有极限挥砍/掏刺姿态下肩端均满足 `camZ > 0`（位于相机平面之后），全屏大弧扫掠 `0` 穿帮；放大 `slashTrail` 3D 月牙刀光至 `rOut = 0.28 / 2.10 rad`（闲置仍 `visible = false`、`0 DC`）。

### 2. 高带宽全屏跨准星三段连斩 × 准星重刺与拔刀 360° 旋环 × 活体摆环与长按 `F`（`WeaponSystem.js`, `main.js`, `server/index.mjs`）
- 爪刀在出刀/挥砍/检视激活期切换为 `Math.min(1, dt * 54)` 高带宽位置与旋转跟踪（且 `_qaMeleeProgress >= 0` 直通 `1.0`），彻底解除低通吞噬；严格保持 `rightHandGroup` 归零同轴，避免食指与黄铜指环脱节。
- **LMB 三段跨准星连斩（`0.36s / 0.36s / 0.42s`）**：① 反手外挂大横斩（左蓄力 `-0.145m` → 右扫 `+0.300m`）；② 正手回环割喉斩（右上 `+0.290m` → 左下 `-0.215m` 跨过准星）；③ 穿环 360° 旋刃挑劈（战中开指 `-2π` 整圈穿环飞旋 + 上挑斜切）。
- **RMB 蓄力格挡 + 准星中心掏刺 + 拔刀 360° 旋环（`0.52s`）**：左手前探招架接反拉收腰，右手曲刃直插屏幕正中准星（`z = -0.585m`），回抽阶段开指完成 `-2π` 旋环收刀。
- **走跑/待机/跳跃/甩头指环摆动 & 长按 `F` 持续转刀**：`knifePivot` 叠加呼吸微摆、走跑冲刺摆环、起跳落地惯性与鼠标甩头响应；`main.js` 允许按住 `F` 持续循环中心舞台开指转刀；全端版本升至 `6.0.0`，`public/index.html` 模块脚本改为 `/dist/sdzgta.bundle.js?v=6.0.0`。

### 3. V6.0 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**37/37 PASS（`5.36s`）**（Check 37 实跑 60 FPS 多帧实时 `meleeAttack` 与奔跑步进，验证 LMB 跨准星水平扫掠 `>0.34m`、`minX < -0.05` & `maxX > 0.24`、Combo 2 与 RMB 收刀 `<-5.2 rad` 整圈转环、走跑摆环 `>0.20 rad`）。
- **RTX 4060 实机 1080p + `844×390` 手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：真实 `MouseEvent` 实测爪刀实时跨屏扫掠 **`51.6 cm`（`x ∈ [-0.215m, +0.301m]`）、重刺前突 `-0.585m`、转环 `-6.482 rad`**；南门稳态 **`381 DC`（`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿、180 帧综合 `76.7 FPS` / `hipfirePan 87.8 FPS` / `walkAcrossTrees 85.7 FPS` / `pipAdsFiring 62.4 FPS` / `p99 25.3ms`）**；逐帧目视复检 `v60_karambit_crosshair_slash_live.png`、`v60_karambit_heavy_plunge_live.png` 与 `v59_karambit_inspect_open_fingers.png` 均无任何断层或穿模；实机浏览器纯键鼠检验 `SDZGTA V6.0`（`?v=6.0.0`）`3` 切爪刀、三连轻斩、重刺与 `F` 转刀 `0` 报错通过。


---

## V7.5 全面对齐上游 `messitecladillo-art/sdz` Release `v7.5` (`a903476` / `danyang-1640-v7`) × 1,230 万面零损分块量化 × 328 处逐层连廊速达（418 DC / 72.2 FPS / PiP 60.0 FPS）

### 1. 零磁盘爆盘 4 线程 HTTP Range 流式转换与 84m 无拆分量化分块（`scripts/sync_v75_campus.py`, `scripts/repack_v75_cells.py`, `scripts/restore_assets.py`）
- 同步上游 `messitecladillo-art/sdz@a903476` 全部 18 份 `src/viewer/*` 实测文件（新版 `map.jpg`、`trees7.npz`、`views7.json` 167 机位、`tours73.js` 140 逐层路线、`shots7.js` 21 处核验/上行机位、`terrain.js`、`surfaces.js`、`fullsurfaces.js` 等），生成 `public/assets/v75_routes.json`（`88.6 KB`）。
- 针对 C 盘剩余仅 `~3.3 GB` 与上游完整 `campus.glb` 高达 `1.315 GB` 的硬约束，开发 4 线程 `8 MB` HTTP Range 流水线直读转换器：仅流式读取架构 BIN 段（`0 .. 909.18 MB`，跳过末尾 `393.4 MB` Cycles 离线高模树叶，窗口内存峰值仅 `43.5 MB`，零 `1.3 GB` 临时文件），在 Node `three@0.170.0` `GLTFLoader` 实证规范（`UNSIGNED_BYTE` `COLOR_0` 线性解码 + `flatShading` 自动启用）下，以 `KHR_mesh_quantization`（`int16` 坐标 `<1.1mm` 精度 + 4 字节 `[r,g,b,role]`）与 `84m` 空间格无拆分 `uint16/uint32` 索引焊接输出 6 个 `< 34 MB` 扇区（`campus_v75_s0..s5.glb`，`3.35 / 28.90 / 33.66 / 33.55 / 33.88 / 33.80 MB`，合计 `167.14 MB`），100% 保留 **`12,299,412` 校内建筑三角面**、**`50` 类硬件实例化道具**与 **`1,063` 棵非量化 `float32` `trees7.npz` 植栽点位**（与 `canopy.bin` 1:1 米制同轴对齐）；删除已废弃 V1 `campus.glb` 与 V4 `interiors_*_v5.glb`（净释放 `146.4 MB`）。

### 2. 对齐上游 `v7.5` 毫米级碰撞、零拷贝釉面瓷砖着色与零损三阶渲染调度（`CampusCollider.js`, `CampusSurfaces.js`, `CampusNature.js`, `CampusWorld.js`, `PerformanceOptimizer.js`, `main.js`）
- **碰撞 (`CampusCollider.js`)**：在统一 `v7.5` 模型上关闭旧 V1/V4 `PORTAL_CUTS`，南北门机动车道仅将伸缩门/道闸栏杆 `7,208` 面标为 `skipcol` 保留外观同时畅通 SUV 驶入 1.4km 外环；移植上游 `terrain.js` `treadStrip` 窄踏面保留、`minArea2` 倒角细条过滤、`±7mm` 倒角踏步缝桥接、`±45mm` 连廊伸缩缝跨步、`limitLift` 门楣扫掠净空与嵌套楼板免壳检。
- **着色 (`CampusSurfaces.js`, `CampusNature.js`)**：实现 4 字节交错 `COLOR_0` 零拷贝 `campusRole` 挂载与 `flatShading` 偏导世界法线，新增 `TILEFLOOR = 14`（`0.60×0.60m` 室内地砖）与 `GLAZETILE = 15`（`0.30×0.20m` 走廊白釉墙裙），教室门顺延至 `DOOR = 16`；修正 `Canopy` 风动着色器 `#ifdef USE_INSTANCING` 以兼容非实例化静态花池/岸坡绿篱（0 WebGL 报错）。
- **零损性能攻坚 (`CampusWorld.js`, `PerformanceOptimizer.js`, `main.js`)**：初版 `72m / 42k-tri` 切片下南门曾达 `768 DC / 47 FPS` → 通过 `84m` 无拆分离线重打包（`521 -> 283` 静态网格）、`106m` 阴影视锥动态 `castShadow` 裁剪、`Metal/Light` 细构 `128m` HLOD、楼梯 `132m` HLOD 及 3D PiP `18°` 窄锥剔除（`pipCam.far = 285`），将南门降至 **`418 DC`**、真 3D PiP 开镜帧率由 `41.1 FPS` 拉升至 **`60.0 FPS`**、全程锁定满画质 `postQuality = 0.85`。

### 3. 34 处据点、328 处 `v7.5` 路线检索与 URL `#hash` 深链（`CampusCoords.js`, `public/index.html`, `src/game/main.js`, `server/index.mjs`）
- 扩展 `OPEN_INTERIOR_ZONES` 覆盖全部 `v7.5` 教学楼/连桥/场馆，新增 6 处 `v7.5` 旗舰战术部署点（大成二层红线斜桥、来秀五层错位玻璃连桥、西端弧形门阶与双北梯、成达食堂侧墨绿门与报告厅、濂溪二层与文昌苑转角廊、体育馆一层游泳馆门厅）；前端支持直接访问 `#walk73_north75_2` / `#walk73_east75_glass5` 等上游 `#hash` 深链并在 `M` 舆图 / `Alt+K` 内实时检索空降与 3D 终点路标投影；全端与 `/api/health`、`/api/rooms` 升至 `7.5.0`（缓存上限提至 `165 MB`），重新子集化 Claude 字体至 `4,267` 码位。

### 4. V7.5 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**38/38 PASS（`4.32s`）**（Check 38 全量校验 `danyang-1640-v7` 清单、6 分块 `<45 MB`、34 据点、全部 21 处 `reviewPoints + climbViews` 与 7 条跨层旗舰路线 2,090 步零卡死通行）。
- **RTX 4060 实机 1080p + `844×390` 横屏手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：南门稳态 **`418 DC`（`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`7/7` ADS 开镜全绿、180 帧综合 `72.2 FPS` / `hipfirePan 80.0 FPS` / `walkAcrossTrees 80.9 FPS` / `pipAdsFiring 60.0 FPS` / `p99 24.7ms` / `max 25.0ms`）**，手机横屏 `844×390` 步战/载具 **`overlaps = []`**；视觉逐帧复检 `v75_dacheng_2f_redline_bridge.png`、`v75_laixiu_5f_glass_bridge.png`、`v75_west_wing_north_stairs.png`、`v50_laixiu_grand_stairs_fixed.png`、`v50_laixiu_stairwell_fixed.png` 与 `v35_ads_pip_firing_muzzle.png` 零瑕疵；实机浏览器纯键鼠自检 `http://localhost:3000/#walk73_north75_2`、`M` 检索 `玻璃桥` 跳转来秀五层玻璃桥及 `3` 爪刀挥砍/检视（实机 HUD `64 FPS · 368 DC`）`0` 报错通过。

---

## V7.6 全图零穿模 × 奔跑跳跃与同轴奔跑射击 × 三态深潜与水底龙王 × 1:1 隐秘物资 × 炽热曳光 × 可摧毁场景 × 128 人并发压测与丹阳城调研（103.6 FPS / PiP 80.9 FPS）

### 1. 运动与射击连贯性重构（`main.js`, `CampusCollider.js`, `WeaponSystem.js`, `TacticalAvatar.js`, `HumanoidBiomechanics.js`）
- **奔跑跳跃根治**：在 `updatePlayerLocomotion` 中将 `player.vel.y > 0` 的上升位移提前于水平 `moveCharacter` 积分，修复 120–240Hz 及上坡奔跑被吸附回地面无法起跳的根因；新增 `0.13s` Coyote Time、`0.14s` Jump Buffer、HUD 按钮点击自动 `blur()` 防 `Space` 焦点劫持、空速水平动量继承及 `ceilingAt` 朝下法线 `<= -0.35` 严判防墙面/楼梯误判头顶空间不足。
- **防穿模防闪现二段攀爬**：`probeVaultOrMantle` 新增上部路径实心墙遮挡 raycast、楼梯踏面排除与预检无阻挡落点 + 正面安全站距 `standoffX/Z`；攀爬执行改为「前 42% 沿安全站距垂直攀升 → 后 58% 扫掠跨越至落点」，废弃螺旋瞬移 `depenetrateCharacter`，加入 `eyeHeightSmooth` 消除蹲起/翻越相机跳变。
- **1P/3P 奔跑射击同轴姿态修复**：定位 `main.js` 传入布尔 `opts.sprinting` 导致 `WeaponSystem.js` 的 `??` 短路忽略开火抑制，使 `QBZ-191` 奔跑射击时仍斜抱胸前（`ry +0.42`）并令绿色激光偏斜的缺陷；引入 `0.68s` 战斗持枪保持期（`combatHoldTimer`）、开火首帧瞬切归中、同轴抵肩行进突进姿态（`runGunBlend`，严格 `ry = 0` + 横向晃动衰减 58%）、行进间射击速度平滑过渡（`0.86×`）及 3P 冲刺低枪口→开火瞬抬抵肩同步。

### 2. 全图零穿模手术、三态水体深潜与水底「龙王」（`scripts/fix_v75_clipping_props.py`, `CampusCoords.js`, `CampusPond.js`, `PerformanceOptimizer.js`, `UnderwaterDragonShrine.js`, `public/index.html`）
- **零穿模修复**：编写离线碰撞审计脚本 `scripts/fix_v75_clipping_props.py` 扫描 `180,545` 墙面三角面与 `92` 辆停放静态车，对东围墙 `~car2.5` 等 `7` 处穿墙车沿垂直墙面方向精准外移，验证 **`0 / 92` 零穿墙** 并链入 `scripts/restore_assets.py`；动态地面载具升级 3 球纵向刚体碰撞；1P 枪管升级 60Hz 双射线收枪与贴墙镜头清障。
- **三态水体深潜与水底龙王坛**：下挖砚池至 `-4.35m`、练湖至 `-4.60m`、外环托盘下沉至 `-5.65m`；实现涉水 / 阿基米德水面漂浮 / `Ctrl`·`C` 下潜与 `Space` 上浮 3D 自由潜游与肺活量（`肺活`）氧气条；`CampusPond.js` 升级双面斯涅尔水下天窗，`PerformanceOptimizer.js` 集成 0 额外 DC 的 Beer-Lambert 翡翠水下吸收与实时动态焦散着色器（陆上直采 `varying coord` 保持 D3D11 硬件纹理预取）；水底建成 3D 实景 **砚池水府 · 龙王玄玉坛** 与 **练湖水府 · 龙王分坛**，近距按 `E` 打开无卡片墨卷 **`#dragonKingModal`** 执行 6 项龙王神通。

### 3. 1:1 真实物理隐秘物资 × 写实 HDR 炽热曳光 × 可摧毁载具与场景（`RealisticLootProps.js`, `VFXPool.js`, `DestructibleSceneSystem.js`, `VehicleSystem.js`）
- **28 处隐秘 1:1 写实物理物资**：打造 9 类按现实比例雕塑的多部件 3D 道具（曼德尔磁芯、Lv.4 金钟套组+头盔、青花陶瓷重甲、1998 CRT+绿色主板、红蜡密卷+钢笔、四联实体手雷托盘、SAPI 陶瓷插板、IFAK 急救包+纳米注射剂、M2A1 弹药盒+5 发黄铜弹），通过顶点色 `mergeGeometries` 合批为 **`1–3 DC`**（关闭微小道具投影），隐藏远距浮标直至 `<= 7.5m` 或 `X` 声呐扫描，并布置 2 处沉没于砚池水底龙王坛暗格。
- **非塑料炽热锥化曳光弹道**：在 `VFXPool.js` 以三面交叉锥化几何体 + 自定义 HDR 炽热灯丝着色器（`AdditiveBlending`, `toneMapped: false`, `customProgramCacheKey = 'sdzgta-incandescent-tracer-v76'`）彻底替代实心塑料方块柱；`WeaponSystem.js` 新增 1P 真实枪口→准星视差收敛、1:3 军规曳光配比、空气阻力衰减、跨水线溅起波纹与水下空泡减速。
- **可摧毁载具与场景**：移除动态载具 `Math.max(60, ...)` 不死锁，血量归零触发灾难殉爆 + `7.5m` 连锁溅射 + 20s 焦黑冒烟残骸与自动刷新；新建 `DestructibleSceneSystem.js` 挂载全校 `92` 辆静态停放汽车、`18` 只红色易爆燃料油桶与 `18` 处可击碎/撞毁木质路障，击毁即时爆炸/塌陷并实时注销 `CampusCollider` 动态代理。

### 4. 1→128 人高并发压力测试优化 × 丹阳城 `8.192 km` 开放世界拓展调研（`MultiplayerClient.js`, `BotAndHordeDirector.js`, `server/index.mjs`, `scripts/stress_test_multiplayer.mjs`, `scripts/survey_danyang_city_gis.mjs`）
- **高并发压测与二轮针对性优化 (`docs/MULTIPLAYER_STRESS_REPORT.md`)**：首轮摸底暴露 128 人同屏 `+839 DC`（每远程玩家 ~24 Mesh）与 `105.8 KB/s/p` 冗余广播；二轮落地 **客户端 2-DC GPU `InstancedMesh` 远距人群/Bot 代理（近距 `<=38m` 与开镜 `~17°` 瞄准锥保持 44 骨精模）+ Zero-GC 就地解包 + 6 人/帧分片入房 + 3P 枪械子网格阴影剥离** 以及 **服务端 3 级距离变频广播（`<=48m` 20Hz / `48m–AOI` 10Hz / `>AOI` 2Hz）+ 自适应 AOI（`240/175/135m`）+ `ws.bufferedAmount > 64KB` 背压护栏**。优化后 128 人同局由 `19.2 FPS / 1294 DC / 105.8 KB/s/p` 跃升至 **`38.1 FPS / 539 DC / 49.8 KB/s/p`**（`srvTick = 8.48ms`, `RSS = 186.5 MB`），100 人跃升至 **`49.1 FPS / 547 DC`**，32 人达 **`62.3 FPS`**，16 人达 **`87.4 FPS`**。
- **丹阳城拓展调研 (`docs/DANYANG_CITY_MODELING_RESEARCH.md` & `docs/danyang_city_gis_seed.json`)**：完成以省丹中（`31.9962°N, 119.5742°E`, 黄海 `7.2m`）为零点的 `8.192 km × 8.192 km` 丹阳主城大地仿射换算、6 大核心分区与 12 处地标（含 `46.65m` 明崇祯万善塔、丹阳站、国际眼镜城、`0.8 km²` 练湖、`36 万㎡` 金鹰天地、齐梁石刻广场与京杭大运河/九曲河/简渎河/香草河四水系）、5 套丹阳立面语法、`256m × 256m` 四叉树流式分块及 V8.0–V9.0 三期路线图。

### 5. V7.6 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**41/41 PASS（`2.89s`）**。
- **RTX 4060 实机 1080p + `844×390` 横屏手机双上下文验收 (`docs/qa_v35_perf_report.json`)**：180 帧综合 **`103.6 FPS`（`p99 20.8ms / max 20.9ms`）**、`hipfirePan = 120.0 FPS`、`walkAcrossTrees = 121.0 FPS`、`pipAdsFiring = 80.9 FPS`、`postQuality = 0.85`、`drawCalls = 458`、`fboResizes = 0`、`errors = []`、`runJumpLift = 1.13m`、奔跑射击 `viewModelRotY = 0.0494 / sprintBlend = 0 / runGunBlend = 0.988`；目视逐张核验 `v76_east_lot_zero_clip.png`、`v76_pond_dragon_king_shrine.png`、`v76_dragon_king_menu.png`、`v76_realistic_concealed_loot.png` 与 `v76_running_shoot_aligned.png` 全部达标；实机浏览器纯键鼠复验 `http://localhost:3000/`（奔跑转抵肩射击 + 奔跑跳跃 + 砚池深潜至水底龙王坛 + `E` 打开龙王菜单触发「镇海玄甲 + 夜明珠」获取 `Lv.4 金钟甲` & `+₩288,000`）`0` 报错通过。

---

## V8.0 P0 笔架山防穿模与全水域丝滑上岸 × 丹阳主城一期 `7.86 km²` 无缝开放世界拓展（45/45 QA / 南门 458 DC 77.3 FPS / 丹阳城 142–240 FPS）

### 1. P0 笔架山穿模掉水底与落水无法上岸根因定位与彻底修复（`CampusCoords.js`, `CampusCollider.js`, `main.js`）
- **根因诊断**：① 旧 `POND_BOUNDS` 矩形包围盒直接覆盖整个笔架山陆地半岛，在单面坡体陡面行走时 `floorAt` 遇 `f.naturalSlope` 返回 `null` 后，`tryStep` 的 `|| inWaterZone` 分支穿透坡面表皮，令 `useBasinBed` 接管并将角色拉入 `-4.35m` 山底空腔水域；② 进入 `player.swimming` 后角色高度被锁在 `WATER_Y - 0.68`（`-1.874m`）且 `tryStartPlayerVault()` 在游泳态早退，`Space` 无法翻越 `~0.0m` 驳岸。
- **彻底修复**：
  1. `CampusCoords.js` 新增 `isOnBijiashanHillCore(wx, wz)` 精准从 `isInPondXZ` 中排除笔架山半岛核心；`CampusCollider.js` 新增 `F_BRIDGE = 16`、`bucket.water`、`findHillSurfaceAbove()` 与 `isOpenWaterAt()`（脚下存在高于 `WATER_Y + 0.08` 的实心山体时拒绝水区判定）。
  2. `floorAt(..., forbidSteepSlope = false)` 将陡坡拦截严格限定于水平 `tryStep` 探测，垂直支承与落点查询不再被 `naturalSlope` 置空；移除 `tryStep` 对 `inWaterZone` 的陡坡放行，并在 `moveCharacter` 末尾加入笔架山防隧穿纠偏护栏，杜绝任何方向落入山底。
  3. 新增 `probeWaterEdgeClimb(pos, fwdX, fwdZ)` 扇形扫测（`[0, ±0.36, ±0.72] rad` × `[0.50..2.22]m`），在 `main.js` 落地 **双通道上岸**（近岸按 `Space` 撑岸攀上 + 水面向岸推 `W` ≥ `0.12s` 自动撑岸攀上），复用二段防穿模翻越轨迹稳落陆面 `0.30m` 处并提示「`按 Space 撑岸上岸（或向岸推 W 自动攀上）`」；同步升级 `unstuckNearest()` 水下/山底一键上提至干燥陆面。

### 2. 丹阳主城一期 `7.86 km²` 无缝拓展、地标 GLB 与 `256m×256m` 流式分块（`scripts/danyang/build_danyang_phase1_glb.py`, `DanyangCityStreamer.js`, `FullMapUrbanRing.js`, `CampusWorld.js`, `AtmosphereAndSpace.js`）
- **100% 无损保留校园底座**：6 个 `campus_v75_s0..s5.glb` 扇区（`12,299,412` 三角面）SHA-256 零改动；坐标域扩至 `DANYANG_BOUNDS`（`wx ∈ [-1280, 2120], wz ∈ [-1620, 1060]`，总面积 `7.86 km²`），练湖西扩至 `minX = -1220`（保持东岸 `-252m` 与码头/龙王坛不变），接入 **京杭大运河（58m 宽）**、**九曲河（34m）** 与 **简渎河（22m）** 三条实测折线水系。
- **6 大核心地标 GLB (`public/assets/danyang_phase1_heroes.glb`, `1.15 MB`, 23 网格 / 11,068 面)**：明崇祯十年 **万善塔（46.7m，1F–7F 可徒步登顶 `+31.75m` 狙击平座 + 斗拱飞檐 + 铸铁塔刹）**、**万善大桥（`+6.6m` 四车道系杆拱桥，支持地面车过桥与快艇穿洞水陆双层通行）**、**小东门历史广场 · 普宁寺碑亭 · 开泰古石拱桥**、**丹阳市人民医院（15F + `+58.0m` 屋顶可降落直升机停机坪）**、**中国丹阳国际眼镜城（6F 弧形蓝灰幕墙 + 可步入光学中庭）**、**丹阳站高铁枢纽（波浪钢网架雨棚 + 铝合竖挺 Low-E 幕墙 + 入口雨棚 + 128m CRH 动车组）**、**丹凤公园**与**九曲河交汇船闸**；已注册进 `scripts/restore_assets.py` 一键校验链。
- **`256m×256m` 流式分块与视觉打磨 (`DanyangCityStreamer.js`)**：构建 **`98` 个 256m 视锥+距离流式分块（`449` 栋苏南/江南/商贸建筑）**，省丹中南门自动剔除 `>90%`（仅 `9/98` 活跃）；首次截屏审查后补齐河道开槽苏南石材铺装地表、青石运河驳岸、万善/丹凤/站前公园绿带、实例化樟柳树阵（校内自动剔除保持低 DC）、16:40 暖金倒影翡翠运河水色与丹阳站铝合竖挺幕墙。

### 3. 全图玩法闭环升级（`VehicleSystem.js`, `UnderwaterDragonShrine.js`, `RealisticLootProps.js`, `BotAndHordeDirector.js`, `public/index.html`, `server/index.mjs`）
- **跨桥与运河载具**：`VehicleSystem.js` 新增 `hasBridgeDeck` 令地面车畅行万善大桥/开泰桥/练湖桥，开放京杭大运河/九曲河/简渎河快艇航道，抬升飞行器碰撞上限至 `70m` 适配 58m 医院停机坪，并在默认舰队新增京杭大运河武装快艇、万善公园 SUV、丹阳站轿跑、眼镜城 SUV 与医院 58m 停机坪 MH-6；AI 代驾 `getNavRoutePoints()` 跨运河自动走万善大桥。
- **三节点龙王水脉与 34 处隐秘物资**：新增京杭大运河 `-4.50m` **镇水龙王行宫**（`x=1838, z=38`），与砚池、练湖构成 3 节点古水脉闭环；新增 6 处丹阳城专属 1:1 隐秘物资（全图总计 `34` 处）；`M` 舆图升级 **丹阳主城 `8km²` / 外环 `1.4km` / 校园核心** 三档缩放（含右边缘防裁边标签）与 **40 处战术据点**；全端及服务端升级至 `8.0.0`。

### 4. V8.0 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**45/45 PASS（`5.56s`）**（新增 Check 42–45 覆盖笔架山 24 向陡坡零穿模 + 四大水系上岸、丹阳 6 大地标/中庭/58m 停机坪、万善塔 1–7F + 万善大桥水陆双层通行 + 运河龙王 + 256m 空间分块剔除）。
- **RTX 4060 实机 1080p 回归 + V8.0 五张高清视觉验收 (`docs/qa_v35_perf_report.json` & `scripts/qa_v80_danyang_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：`drawCalls = 458`、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、`overall180 = 77.3 FPS`（`hipfirePan 88.9 FPS` / `walkAcrossTrees 86.2 FPS` / `pipAdsFiring 62.6 FPS` / `p99 20.9ms` / `runJumpLift 1.12m`），手机 `844×390` `overlaps = []`。
  - 丹阳城五张 1080p 视觉图全绿目检：`v80_bijiashan_water_climb_fixed.png`（砚池上岸 `112 FPS / 341 DC`）、`v80_wanshan_pagoda_and_grand_canal.png`（万善大桥望 46.7m 万善塔 `142 FPS / 406 DC`）、`v80_wanshan_7f_sniper_view.png`（万善塔 7F 狙击平座 `177–182 FPS / 124 DC`）、`v80_danyang_station_and_glasses_city.png`（丹阳站幕墙与 CRH 动车 `231–240 FPS / 104 DC`）与 `v80_xiaodongmen_and_danyang_map.png`（三档 `7.86 km²` 舆图零裁边）。
  - 真机浏览器纯键鼠实测 `http://localhost:3000/`：笔架山行走稳守 `站立`（`53 FPS / 237 DC` 零穿模）、砚池落水→`Space` 攀爬上岸恢复 `站立`、`M` 舆图传送万善塔（`57–60 FPS / 100 DC`），**0 控制台/页面报错**。

---

## V8.5 丹阳全城 `23.07 km²` 建筑与街道全颗粒化重构 × 全 12 座精雕地标 × 四级市政街道 × 18 处可步入沿街底商（49/49 QA / 南门 427 DC 85.2 FPS / 丹阳全城 99–194 FPS）

### 1. 全城 `23.07 km²` 坐标拓展、四大水系与 `16m → 4m → 2m` 自适应岸线细分（`CampusCoords.js`, `DanyangCityStreamer.js`, `FullMapUrbanRing.js`）
- 保持 6 个上游 `v7.5` 校园扇区（`12,299,412` 建筑三角面）SHA-256 零改动，全城可玩范围扩至 `wx ∈ [-2420, 3220], wz ∈ [-1920, 1180]`（`23.07 km²`），新增第四条实测水系 **香草河（`26m` 宽）** 与练湖湖心干燥陆地岛屿 **曲阿观鹭洲（`LIAN_HERON_ISLAND`，在 `isInLianLakeXZ` 中精确排斥）**，同步下挖练湖视觉湖底至 `-4.75m`。
- 在 `DanyangCityStreamer.js` 实现 **`16m → 4m → 2m` 自适应岸线地表细分**（`tileWaterState` 五点检测），根治窄河道（香草河/简渎河）岸边因 `16m` 量化导致的 `> 2.2m` 地板缺口与干地探水悬挑，确保四大水系任一岸边皆可丝滑撑岸上岸。

### 2. 四级零重叠丹阳市政街道系统（`src/engine/world/DanyangStreetDesigner.js` [NEW]）
- 按丹阳真实路网层次落地四级道路体系：一级 `32m` 六车道东方路 / `28m` 站前大道（中央 `2.2m` 花岗岩绿化隔离带）、二级 `24m` 四车道主干道（京式白色中央隔离护栏）、三级 `18–20m` 商圈文化大道、四级 `9–12m` 社区支路与老东街江南青石板巷；
- 精确切割路口与河道区间并修复共线分段道路跨河区间相减缺陷（杜绝简渎河开泰桥与京杭大运河万善大桥下出现幽灵柏油路面），同时断开 `FullMapUrbanRing.js` 原横穿小东门的东外环段；全城配置 **`37` 处四向斑马线停止线路口**、`0.14m` 抬升花岗岩盲道人行道、**`34` 座 L 型悬臂红绿灯龙门架**、**`34` 块双语蓝底丹阳路名牌**（1 DC 图集）、**`10` 座丹阳公交候车亭**、**`420` 盏单双臂市政路灯**、`78` 辆路侧泊车与电信机柜。

### 3. 五套多部件地域建筑语法 × 18 处可步入沿街底商 × 有机分层树冠（`src/engine/world/DanyangBuildingArchitect.js` [NEW], `DanyangCityStreamer.js`, `FullMapUrbanRing.js`）
- 彻底淘汰 `1×1×1` 方块盒子：`170` 块 `256m×256m` 二级 LOD 分块承载 **`692` 栋复合地域建筑**（江南青瓦坡顶+马头墙、苏南住宅红/青坡顶+凸阳台+空调外机+屋顶太阳能热水器、眼镜城二层裙房+发光中文招牌、东岸 CBD 三层花岗岩裙房+竖挺+机房、工业厂房+装卸雨棚），将裙房/机房与着色坡顶合批为单 `InstancedMesh`（每块省 3 DC），近距 `<= 520m` 激活 LOD0 细件、校内地面层（`alt < 18m`）整组剔除城外遮挡细件并合并外环屋顶与有机行道树，**南门 Draw Calls 反较 V8.0 下降 `-31 DC`（`458 → 427 DC`）**！
- 沿核心干道布置 **`18` 处可从人行道直步入内的沿街底商**（`3.8m` 无遮挡门洞 + 室内地砖/柜台/货架 + 二三层主体 + 16 款中英文招牌）；以粗干 3 分叉 + 5 簇不规则立体分层树冠（`createOrganicTreeGeos`）全面取代全城圆球棒棒糖树。

### 4. 全 12 座丹阳精雕地标 GLB × 高楼直梯 × 40 处隐秘物资 × 缓存穿透（`scripts/danyang/build_danyang_phase1_glb.py`, `CampusWorld.js`, `CampusCollider.js`, `VehicleSystem.js`, `RealisticLootProps.js`, `main.js`, `public/sw.js`）
- 升级离线生成器输出 **`public/assets/danyang_phase1_heroes.glb`（`2.26 MB`, `34` 网格, `21,740` 三角面）**：
  - 既有 6 处细化：万善塔 1F 四向敞开入口+风铃+青铜香炉+临河六角亭+180m 运河青石栏杆；新增 5 座跨河市政桥 + **3 艘可登船 38m 大运河千吨级货船**；开泰桥重构为 **真圆弧空心石拱桥** + **10 栋老东街可穿行骑楼长廊/红灯笼** + 2 艘乌篷船；人民医院 1F 急诊大厅 + 120 救护车 + 屋顶冷却塔；国际眼镜城新增 **双自动扶梯直达 `+5.6m` 2F 光学回廊** + 南广场眼镜雕塑；丹阳站新增候车厅闸机座椅 LED 屏 + **可步入 `+6.6m` 过轨天桥直达 1/2 站台** + 10 座接触网门架 + 6 节受电弓 CRH380A。
  - 新增 6 处全城新地标：**⑧ 丹阳金鹰天地（`96m/80m` 双塔 + 1–2F 奢尚中庭 + `68m` 云端玻璃连廊 + `96m` 全城最高停机坪与苍穹 VTOL）**、**⑨ 丹阳市博物馆 & 南朝齐梁石刻文化广场（可步入展厅 + 精雕独角麒麟与双角天禄飞翼神兽 + 华表）**、**⑩ 练湖观鹭洲 & 九曲亲水木栈桥（双层曲阿观鹭阁）** 及东岸 CBD/货船/骑楼据点。
- 抬升 `CampusCollider` / `AtmosphereAndSpace` / `VehicleSystem` 高空碰撞与阴影上限至 `112–115m`；新增 `DANYANG_ELEVATORS`（`[E]` 直达电梯且与天台停机坪直升机/VTOL 登机区物理分离）；新增 6 处 1:1 隐秘物资（全图 **`40` 处**）与 4 台二期车队载具；`M` 键舆图及点击传送同步扩展至 `23.07 km²`（**`46` 处战术据点**）；`public/sw.js` 升级至 `sdzgta-v85-assets` 并为 `danyang_phase1_heroes.glb?v=8.5.0` 注入版本参数，彻底杜绝旧版 Service Worker 缓存旧地标 GLB。

### 5. V8.5 全链路验收结果
- **无头 CLI QA (`npm run test:sim`)**：**49/49 PASS（`6.00s`，0 告警）**（Check 46–49 验证香草河/观鹭洲岸线上岸、四级街道统计 + 实走 6 家沿街底商敞开门洞、全部 12 地标高程与校内 0 LOD0 分块）。
- **RTX 4060 实机 1080p 回归 + V8.5 六视角实景视觉验收 (`docs/qa_v35_perf_report.json` & `scripts/qa_v85_granular_city_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：**`drawCalls = 427`（`-31 DC` vs V8.0）**、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、**`overall180 = 85.2 FPS`**（`hipfirePan 109.1 FPS` / `walkAcrossTrees 84.2 FPS` / `pipAdsFiring 70.6 FPS` / `p99 21.0ms` / `runJumpLift 1.12m`），大成 2F `405 DC` / 来秀 5F `336 DC` / 西翼 `357 DC`，手机 `844×390` `overlaps = []`。
  - 丹阳全城 6 张 1080p 视觉图全绿逐张目检：`v85_streetscape_intersection_and_shops.png`（`144 FPS / 306 DC`）、`v85_xiaodongmen_water_street_and_arch_bridge.png`（`141 FPS / 398 DC`，纯净简渎河零重叠）、`v85_grand_canal_barges_and_wanshan_pagoda.png`（`99 FPS / 505 DC`）、`v85_golden_eagle_96m_cbd_and_dongfang_blvd.png`（`128 FPS / 139 DC`）、`v85_qiliang_museum_qilin_and_station.png`（`194 FPS / 258 DC`）与 `v85_glasses_city_2f_atrium_and_23km_map.png`（23.07 km² 舆图与 2F 中庭）。
  - 持久化浏览器纯键鼠复测 `http://localhost:3000/`：SW 缓存穿透成功加载 `danyang_phase1_heroes.glb?v=8.5.0`，金鹰天地 1F 中庭→`[E]` 直梯→`68m 云端玻璃连廊`→`[E]`→`96m 停机坪（◎ 苍穹 VTOL 12m）`、齐梁博物馆广场（`109 FPS / 201 DC`）、老东街骑楼水巷与开泰石拱桥（`69–98 FPS / 218 DC`，简渎河纯净无跨河柏油）全程 **0 控制台/页面/网络报错**。

---

## V8.6 丹阳活态全城：36 辆红绿灯联动动态车流 × 巡航运河货船 × 丹阳站 2 号线动车 × 24 栋真双层可登楼 CQB 商铺 × 21:30 夜景地标照明 × 城外动态矢量雷达（52/52 QA / 南门 408 DC 78.6 FPS / 71.0 PiP FPS）

### 1. 活态丹阳全城交通引擎与 24s 同步红绿灯相位（`src/engine/world/DanyangLiveTraffic.js` [NEW], `DanyangStreetDesigner.js`, `DanyangCityStreamer.js`）
- 新建低 Draw Call 动态交通引擎 **`DanyangLiveTraffic.js`**：驱动 **`36` 辆 GPU Instanced 实景丹阳车流**（出租车/私家车/公交车，含随 `nightFactor` 自动点亮的车灯与尾灯），严格同步读取 `DanyangStreetDesigner` 的 **`24s` 红绿灯相位**（`10s` 绿灯 / `2s` 黄灯 / `12s` 红灯）在路口停止线自动刹停排队，并在遇到前车或玩家横穿马路时平稳减速礼让；
- 新增 **`2` 艘 `32m` 京杭大运河动态巡航货船** 沿大运河航道穿行万善大桥通航孔，以及 **`1` 列 6 节 CRH380A 动车组** 在丹阳站 2 号线（`z = -1415.6`）进站停靠 `8s` 后再加速东出；
- 完善人行道微设施与路网对齐：新增 `56` 张木质长椅、`68` 颗花岗岩防撞石球、`38` 处共享电单车停放区与公交站双桶分类垃圾箱；将 `qiliang_rd` 与 `丹阳市博物馆站` 贴齐博物馆广场南沿（`z = -322.0`）消除广场内路网与龙门架侵入；新建 **人民医院急诊铺装进出车道（`22m` 宽，`y = -0.50m` 平顺两级坡过渡至 `-0.26m` 广场与 `-0.60m` 新民中路）** 并清空车道口公交站与路侧泊车。

### 2. 24 栋真双层可登楼 CQB 临街商铺 × 苏南小区院落（`src/engine/world/DanyangBuildingArchitect.js`, `CampusCoords.js`, `CampusCollider.js`）
- 将全城可步入商铺扩展并重构为 **`24` 栋全四朝向（`N/S/E/W`）真双层 CQB 建筑**：配备 `4.2m` 敞开 1F 门洞、条纹遮阳雨棚、无额外 DC 的光滑室内粉墙衬板、右侧 12 级室内木楼梯（平滑斜坡碰撞直登 `+3.24m` 2F）、**2F 楼梯井双边 `1.10m` 安全护栏**，以及三块无缝拼接的 **全宽 `12.6m × 1.5m` 悬挑 2F 临街狙击挑台**（彻底修复前右方 2F 地板缺口导致的跌落问题，`1.14m` 围栏精准触发 `probeCoverBrace` 架枪稳镜）；
- 为苏南多层住宅区补全真实小区口袋绿地、带 `6.8m` 敞开大门的砖垛围墙及蓝顶电动自行车棚；新增 `CampusCoords.registerDynamicOpenZones()` 动态注册全部 24 处商铺室内区，并在 `CampusCollider.js` 补强校外 `23.07 km²` 干地兜底判定以消除邻近代理所在空间格的空气阻挡。

### 3. 全城 `21:30` 动态夜景照明、地标近景精修、零资产声景与城外动态矢量雷达（`scripts/danyang/build_danyang_phase1_glb.py`, `DanyangCityStreamer.js`, `ProceduralAudio.js`, `main.js`, `public/index.html`, `public/sw.js`）
- 升级离线生成器导出 **`public/assets/danyang_phase1_heroes.glb`（`2.46 MB` / `35` 网格 / `23,708` 三角面，`sha256=aa1624898a13...`）**：精雕丹阳市博物馆洞石壁柱、藻井吊顶、鎏金青铜铭牌与三层莲瓣须弥座双翼独角麒麟/双角天禄神兽，细化老东街骑楼 1F 青瓦挑檐与开泰桥锁石吸水兽，并新增 `danyang_night_skipcol_lights` 夜景地标泛光层；
- 修复 `canalWaterMat` 夜间水体朝向判定缺陷（改用 `cameraPosition.y < vCanalPos.y - 0.02` + `uCanalNight` 深靛蓝夜色水面）；新增零资产 WebAudio 丹阳城市声景（大运河水浪与货船低鸣汽笛 + 丹阳站 3 音高铁进站提示音）；新增 **城外 380m 动态矢量圆形雷达（`#radarCityCanvas`，校内零开销）**；修复 `isUnfocusedIdle` 失焦节能逻辑未检测 `keys.size > 0` 导致嵌入式 WebView 长按行进降频问题，升级 `public/sw.js` 至 `sdzgta-v86-final`。

### 4. 南门/PiP 零损性能优化与 V8.6 全链路验收结果
- 实施省丹中南门外环遮挡剔除（`occludedOuterRing`）、2 射线 Bot 墙体遮挡剔除、自发枪声 `drawInkFxCanvas` 跳过、PiP 镜外区域免 CAS/Bloom 及连续慢帧 `_slowStreak` 稳定化，100% 保持满画质零降级。
- **资产完整性 (`python scripts/restore_assets.py --verify-only`)**：6 个上游 `v7.5` 校园扇区（`167.14 MB` / `12,299,412` 三角面）+ V8.6 12 地标 GLB（`2.46 MB`）全部校验通过。
- **无头 CLI QA (`npm run test:sim`)**：**52/52 PASS（0 报错/0 告警）**（Check 50–52 完整验证 24 栋双层商铺 1F→楼梯→2F 全宽挑台左右端走动零跌落与架枪、人民医院急诊车道南北畅通、36 辆动态车流红灯排队/巡航货船/丹阳站 2 号线动车组、人行道微设施、21:30 夜景发光与南门校内 0 泄漏）。
- **RTX 4060 实机 1080p 回归 + V8.6 四视角视觉验收 (`docs/qa_v35_perf_report.json` & `scripts/qa_v86_living_city_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：**`drawCalls = 408`（`<= 460`）**、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、**`overall180 = 78.6 FPS`**（`hipfirePan 86.7 FPS` / `walkAcrossTrees 79.6 FPS` / `pipAdsFiring 71.0 FPS` / `p50 12.5ms` / `p95 17.0ms`），7/7 ADS 实弹全绿，手机 `844×390` `overlaps = []`。
  - V8.6 四张 1080p 高清实景图逐张目检通过：`v86_2story_shop_balcony_and_live_traffic.png`（`104 FPS / 329 DC`）、`v86_danyang_night_2130_golden_eagle_lit.png`（`176 FPS / 148 DC`）、`v86_qiliang_qilin_close_and_station_dual_crh.png`（`164 FPS / 271 DC`）与 `v86_canal_cruising_barges_and_night_pagoda.png`（`82 FPS / 532 DC`）。
  - 实机持久化浏览器纯键鼠实测 `http://localhost:3000/?room=sdz-main`：完整验证万善路双层商铺 1F→楼梯→2F 全宽挑台左右端走动 `100% 站立` 零跌落（`final_step_742.png`）、36 号人民医院急诊广场北上台阶→180° 南下急诊车道畅通直达新民中路柏油主道 + 左下 380m 动态全城矢量雷达实时滚动（`final_step_756.png`）、`21:30` 夜间演训与丹阳市博物馆神道石刻广场，全程 **0 控制台/页面/网络报错**。

---

## V8.7 丹阳全城深度颗粒化：24 栋四类地域商铺室内 × 48 面破窗翻越与 24 处配电断电 × 可登乘公交/高铁/巡航货船 × 四大地标深雕中庭（55/55 QA / 南门 407 DC 94.7 FPS / 80.5 PiP FPS）

### 1. 24 栋地域主题商铺室内、48 面可击碎橱窗翻越与 24 处可射击配电箱断电（`DanyangBuildingArchitect.js`, `DestructibleSceneSystem.js`, `CampusCollider.js`, `WeaponSystem.js`, `CampusWorld.js`）
- 将全部 **`24` 栋双层 CQB 临街商铺**按丹阳地域业态划分为 **4 类主题室内** 并通过顶点色合批为单 `danyang_shop_regional_decor` 网格挂入 `shopGroup`（南门校内自动剔除 `0 DC`）：`optical`（丹阳眼镜视光店：蓝白光学展柜、4 层镜架墙柜、后墙背光 E 字视力表、验光椅与综合验光仪、2F 配镜台）、`noodle_tea`（丹阳肴肉锅盖面/封缸老酒/老东街茶社：灶台+木锅盖、木牌菜单、红泥封缸酒坛、1F/2F 方桌）、`pharmacy_market`（绿白药柜、医疗十字与货架）及 `books_craft`（书架与服务台）；
- 将 24 栋商铺 1F 盲墙重铸为 **`48` 处 `2.50m × 2.22m` 敞开落地窗洞 + `0.78m` 砖砌可翻越窗台**；在 `DestructibleSceneSystem.registerDanyangShops()` 注册 **`48` 面可击碎橱窗玻璃**（`28 HP`，完整时阻挡通行，枪击/爪刀击碎后播放 `playGlassShatter`、喷射碎玻璃片并即时解除碰撞代理）与 **`24` 处 1F 后墙配电箱**（`35 HP`，含绿/红指示灯 `InstancedMesh`，击爆后切断该店 `shopPowered[shopIdx]` 熄灭 1F/2F 暖光顶灯）；
- 升级 `CampusCollider.probeVaultOrMantle()` 新增二级深窗台落点探测（`d + 1.04` 最高 `1.82m`，严格保留上路径遮挡、顶棚净高与 `RADIUS + 0.03` 碰撞检验），令玩家击碎橱窗后可沿 `0.48m` 砖砌窗台一键 `Space+W` 破窗翻越直落 1F 室内。

### 2. 街道市政微设施补全 × 公交停靠站 × `[E]` 登乘公交/CRH380A × 巡航运河货船移动平台载人（`DanyangStreetDesigner.js`, `DanyangLiveTraffic.js`, `CampusCollider.js`, `main.js`）
- 在 `DanyangStreetDesigner.js` 新增 **`44` 座地上红色消防栓**、**`220` 处路缘铸铁雨水篦子与市政井盖** 与一级六车道斑马线中央 **行人过街安全岛**（全入 `furnitureGroup`，南门校内 `0 DC`）；
- 升级 `DanyangLiveTraffic.js`：**`12` 辆丹阳市政公交**（1/2/6/8/19 路）驶近公交站台时自动刹停 `5.0s` 上下客；新增 `findNearestBoardableTransit()` 与 `getTransitRidePose()`，配合 `main.js` 支持按 `[E]` 登乘停靠公交或丹阳站 2 号站台 **CRH380A 动车组** 随车巡游；
- 为 **`2` 艘 `32m` 京杭大运河动态巡航货船** 实装 `sampleFloorAt()` 与 `getPlatformCarryAt()` 每帧 `(dx, dy, dz, dyaw)` 移动平台随行携带物理，并在 `CampusCollider.floorAt()` 空单元格判断前接入 `_dynamicPlatformSampler`，确保站在运河水面行进货船甲板上始终干爽接地（`swimming === false`）且随船平滑巡航。

### 3. 四大地标深雕室内 GLB、46 处 1:1 隐秘物资与 5 处烽火撤离区（`scripts/danyang/build_danyang_phase1_glb.py`, `RealisticLootProps.js`, `BotAndHordeDirector.js`, `public/sw.js`）
- 重铸导出 **`public/assets/danyang_phase1_heroes.glb`（`2.58 MB` / `35` 网格 / `24,864` 三角面，`sha256=d8c8ac84863e...`）**：
  - **中国丹阳国际眼镜城**：新增中央八角发光光学展亭、4 座带 E 字视力表验光展位、穹顶放射钢肋与完整 U 型 2F 玻璃护栏；
  - **丹阳市人民医院**：根治 15 层病房主楼盒体从 `base_y` 起始导致 1F 急诊走廊 `z = -165.74` 被截断的历史缺陷（改为从 `base_y + 16.5` 坐落于 4 层裙房之上），实建 `4.8m` 敞开自动玻璃门厅、曲线护士分诊台与电子屏、东侧绿白 **24H 急诊药房**、西侧带隔帘推床的 **急诊抢救位**，中轴 `6.4m` 走廊畅通直达 58m 高速直梯；
  - **丹阳金鹰天地**：新增阶梯大理石中庭艺术喷泉与 4 座奢尚玻璃展柜；
  - **丹阳市博物馆**：新增南朝《竹林七贤与荣启期》砖画浮雕墙、4 座文物展柜与中庭/展墙夜光灯带。
- `RealisticLootProps.js` 新增 6 处室内隐秘 1:1 物资（总计 **`46` 处**）；`BotAndHordeDirector.js` 新增丹阳站南广场与万善公园古码头 2 处烽火绿烟撤离点（总计 **`5` 处**，`> 780m` 自动剔除保持南门 0 DC）；全端与 SW 升级至 `8.7.0` / `sdzgta-v87-final`。

### 4. V8.7 全链路验收结果
- **资产与体积门禁**：`python scripts/restore_assets.py --verify-only` 全绿（6 个上游 `v7.5` 扇区 `167.14 MB` / `12,299,412` 三角面 100% 无损 + V8.7 地标 GLB `2.58 MB`）；`npm run check:git-size` 扫描 608 文件全部 `< 45 MB`；`C:` 可用 `16.09 GB`。
- **无头 CLI QA (`npm run test:sim`)**：**55/55 PASS（`6.04s`）**（Check 53–55 完整覆盖 4 类商铺主题、破窗射击→`0.78m` 窗台翻越、配电箱断电、巡航运河货船甲板随行、公交停靠站与公交/动车登乘、人民医院 1F 急诊走廊直通电梯、46 处隐秘物资、5 处绿烟撤离区远距剔除及 44 消火栓/220 井盖）。
- **RTX 4060 实机 1080p 回归 + V8.7 四视角实景视觉验收 (`docs/qa_v35_perf_report.json` & `scripts/qa_v87_granular_city_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：**`drawCalls = 407`（`<= 460`）**、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、**`overall180 = 94.7 FPS`**（`hipfirePan 110.8 FPS` / `walkAcrossTrees 97.9 FPS` / **`pipAdsFiring 80.5 FPS`** / `p50 12.3ms` / `p95 12.8ms` / **`p99 16.7ms`** / `max 16.8ms`），7/7 ADS 实弹全绿，手机 `844×390` `overlaps = []`。
  - V8.7 四张 1080p 实景图逐张目检通过：`v87_shop_shattered_window_and_optical_interior.png`（`122 FPS / 280 DC`）、`v87_glasses_city_2f_atrium_and_kiosks.png`（`168 FPS / 321 DC`）、`v87_hospital_er_pharmacy_and_bus_stop.png`（`157 FPS / 333 DC`）与 `v87_cruising_barge_deck_ride_grand_canal.png`（`163 FPS / 328 DC`，`swimming: false`）。
  - 实机持久化浏览器纯键鼠复测 `http://localhost:3000/?room=sdz-main`：验证 `物资箱 46`、`M` 键部署 36 号人民医院急诊广场→步行穿过 `4.8m` 自动玻璃门直入 1F 急诊药房/抢救位抵达直梯门前（`106 FPS / 328 DC`，零空气墙，`站立`）与 38 号国际眼镜城弧幕中庭（`106 FPS / 229 DC`，八角展亭/双扶梯/2F 玻璃护栏清晰无穿模，`final_step_809.png`），全程 **`0` 控制台/页面/网络报错**。

---

## V8.8 PiP 实镜零穿帮根治 × 1.4km 外环龙门吊重铸 × 12 栋真 3F+天台居民楼 × 高压消火栓/射灭路灯/湿滑柏油 × 老东街 2F 茶楼/乌篷船与丹阳站二站台贯通（58/58 QA / 南门 428 DC 82.1 FPS / 71.7 PiP FPS）

### 1. 根治实机截图暴露的 PiP 3.2× 开镜建筑消失穿帮与 1.4km 外环重构（`src/viewer/scenery.js`, `FullMapUrbanRing.js`, `WeaponSystem.js`, `main.js`）
- **根因定位**：玩家在 `北环运河 · 货运集装箱堆场` 实机开 PiP 3.2× 截图中，镜外可见 7 层住宅而镜内建筑完全消失且测距为 `RNG ---.-M`、左下小雷达空白——追查定位为旧版 `scenery.js` `streets()` 生成 7 排无碰撞幽灵背景楼与浮于练湖水面之上 `15cm` 的 `#a6a69a` 悬空板，且 `main.js` PiP 通道执行了 `world.scenery.visible = false` 与 `world.plinth.visible = false`（`targetPipFar = 195m`）。
- **彻底根治与 1.4km 外环精修**：移除 `scenery.js` `streets()`（完整保留校内雨箅/麦冬/砚池落叶，南门立省 `-14 DC`）；PiP 渲染通道保持 `world.scenery` 与 `world.plinth` 可见并将远裁面扩至 `580m / 920m (AWM)`、`WeaponSystem.js` 激光测距扩至 `560m / 880m`；为 `FullMapUrbanRing.js` 补全混凝土铺装外环地坪、北环堆场硬化台面/28m 敞开门禁围墙、**2 座橙黑钢构集装箱龙门吊**（含立柱碰撞）与 15 栋真碰撞外环临街楼群；`#radarCityCanvas` 补齐省丹中校界、全部 `1.4km` 外环路网、集装箱阵、周边楼宇与 12 栋可登楼居民楼蓝标。

### 2. 12 栋真 3F+太阳能天台苏南多层步梯居民单元楼（`DanyangBuildingArchitect.js`, `DanyangCityStreamer.js`）
- 在丹阳全城 4 朝向沿街社区新增 **`12` 栋可步入真三层+天台苏南多层单元楼**（合批进 `aptGroup`，校内 `0 DC`）：敞开 `3.6m` 单元防盗门厅（不锈钢信报箱列 + 绿色门牌）→ 右侧 `3.06m` 净高宽幅双跑折返步梯（`Flight A → 休息平台 → Flight B`，中心护栏防跌落）→ 2F/3F 悬挑南向生活阳台（`1.14m` 架枪护栏 + 空调外机/晾衣杆）→ 出屋面楼梯间直达 **`+9.16m` 屋顶太阳能天台**（双座倾角蓝玻真空管太阳能热水器、不锈钢水箱与 360° `1.14m` 女儿墙精准触发 `probeCoverBrace`）；同步迁移 `shop_laodong_1`（`646, 112`）与 `shop_lianhu_1`（`-520, -1636.5`）消除老东街重叠与练湖浸水。

### 3. 高压消火栓水柱 × 单发熄灭市政路灯 × 零 DC 动态雨夜湿滑柏油（`DanyangStreetDesigner.js`, `DestructibleSceneSystem.js`, `WeaponSystem.js`, `CampusWorld.js`）
- 全城 **`44` 座地上红色消火栓** 支持枪击/爆炸/载具撞断，断桩后实时喷涌 **14s `5.6m` 高压水柱与水雾冠**（预分配 `InstancedMesh` 零 GC，校内及非激活 `0 DC`）；**`401` 盏市政路灯灯头** 升级为单灯独立着色并注册可破坏目标，单发击碎爆出火花并熄灭该盏路灯；
- 在一至三级丹阳柏油干道与十字路口材质注入零额外 DC `onBeforeCompile` **湿滑柏油微积水反射着色器**，随 `atmosphere.wetnessUniform` 与 `nightFactor` 动态呈现雨夜反光。

### 4. 老东街 4 座真双层临水江南茶楼 × 摇橹乌篷船 × 丹阳站二站台全程徒步贯通与 52 处物资（`build_danyang_phase1_glb.py`, `DanyangLiveTraffic.js`, `RealisticLootProps.js`, `main.js`）
- 重铸导出 **`public/assets/danyang_phase1_heroes.glb`（`2.73 MB` / `35` 网格 / `26,316` 三角面，`sha256=7cf25dfed0b0...`）**：老东街 4 座临河骑楼镂空为真双层可步入江南茶楼/老酒坊/古玩斋/面馆（1F 八仙桌/酒坛 → 木梯 → `+3.35m` 2F 临水美人靠凭栏俯瞰开泰石拱桥），补齐南北两岸亲水石阶；丹阳站开凿北幕墙 `+6.6m` 天桥门洞、将 1/2 站台雨棚抬高至 `9.6m` 并新增 **二站台下客坡道**、8 台 12306 售票机、双通道 X 光安检仪与站台黄线，实现候车厅→天桥→二站台全程徒步直达；
- `DanyangLiveTraffic.js` 新增 **2 艘简渎河摇橹乌篷船** 穿行开泰石拱桥桥洞（干甲板随行 + `[E]` 登船游览），新增 **`G7068` 实时到站/停靠倒计时提示**；全图隐秘 1:1 物资扩编至 **`52` 处**；全端/SW 升级 `8.8.0` / `sdzgta-v88-final`。

### 5. V8.8 全链路验收结果
- **资产、体量与合规门禁**：`python scripts/restore_assets.py --verify-only` 全绿（6 个上游 `v7.5` 扇区 `167.14 MB` / `12,299,412` 三角面 100% 无损 + V8.8 地标 GLB `2.73 MB`）；`npm run check:git-size` 613 文件全 `< 45 MB`；`C:` 剩余 `16.11 GB`；合规扫描 `0` 命中。
- **无头 CLI QA (`npm run test:sim`)**：**58/58 PASS（`6.12s`）**（Check 56–58 完整覆盖 PiP 零幽灵楼与龙门吊/外环建筑测距、12 栋 3F+天台四朝向登顶与女儿墙架枪、高压消火栓水柱、单发熄灭路灯、老东街听雨茶楼 1F→2F 凭栏架枪、乌篷船甲板/登船及丹阳站天桥直下二站台）。
- **RTX 4060 实机 1080p 回归 + V8.8 四视角实景图 (`docs/qa_v35_perf_report.json` & `scripts/qa_v88_granular_city_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：**`drawCalls = 428`（`<= 460`）**、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、**`overall180 = 82.1 FPS`**（`hipfirePan 90.0 FPS` / `walkAcrossTrees 87.2 FPS` / **`pipAdsFiring 71.7 FPS`** / `p50 12.5ms` / `p95 16.8ms`），7/7 ADS 实弹全绿，手机 `844×390` `overlaps = []`。
  - V8.8 四张 1080p 实景图逐张目检通过：`v88_north_freight_pip_scope_fixed_and_crane.png`（`105 FPS / 265 DC`，PiP 3.2× 实镜无穿帮 + `RNG 179.1M` + 满载小雷达）、`v88_sunan_apartment_rooftop_solar_sniper.png`（`113 FPS / 321 DC`）、`v88_hydrant_water_geyser_and_wet_asphalt.png`（`97 FPS / 494 DC`）与 `v88_old_east_teahouse_2f_and_wupeng_boat.png`（`132 FPS / 264 DC`）。
  - 实机持久化浏览器纯键鼠复测 `http://localhost:3000/?room=sdz-main`：验证 `物资箱 52`、北环货运堆场开 PiP 3.2× 镜内建筑与龙门吊 100% 清晰可见且测距 **`RNG 183.3M`**、左下小雷达完整显示集装箱/道路/楼宇，并实步走入丹阳站 1F 候车厅（`57 FPS / 144 DC`，`final_step_823.png`），全程 **`0` 控制台/页面/网络报错**。

---

## V8.9 渲染合批与 HLOD 降载 (-34 DC) × 全城 808 栋「万家灯火」夜景自发光 × 3 层动态水花水柱 × 78 辆可爆路侧轿车 × 36 扇居民楼狙击窗与声控感应灯（61/61 QA / 南门 394 DC 77.4 FPS / PiP 南向 112 DC 143 FPS）

### 1. 零损外环子分组剔除 × PiP 视锥合批 × 室外 HLOD 细化（`FullMapUrbanRing.js`, `PerformanceOptimizer.js`, `CampusWorld.js`, `main.js`）
- **外环空间子分组剔除**：将 `FullMapUrbanRing.js` 拆分为 `northFreightGroup`（集装箱、龙门吊、信号塔、北堆场围墙）、`eastPadGroup`（东停机坪、坡道、航标）、`lakeGroup`（练湖湖床与水面）及 `NE/NW/SE/SW` 四象限建筑，并导出 `pipCullEntries`（8 项包围球）；在 `urbanRing.update(nowMs, cam, nightFactor)` 中结合校内遮挡与视锥裁剪，南门朝南开 PiP 3.2× 实测低至 **`112 DC / 143 FPS`**（`northFreight/eastPad/lake` 全部剔除）；
- **PiP 18°/7.2° 通道外环与丹阳分块裁剪**：在 `main.js` PiP 双渲染前同步剔除视野外 `urbanRing.pipCullEntries` 与 `danyangCity.chunks`、渲染后立即还原，零损保持镜内建筑与测距 100% 一致的同时降低 PiP 渲染开销；
- **校园室外 HLOD 阈值精修**：在 `PerformanceOptimizer.js` `WorldPartitionHLOD.update` 收紧室外（`!indoorFlag`）不可见室内结构（`54m`）、远距金属细件（`68m`）与装饰微件（`66m`）剔除半径（进入室内仍保满距），将 **1080p 省丹中南门北向 Draw Calls 从 `428 DC` 降至 `394 DC`（`-34 DC`）**，实机浏览器低至 **`374 DC`**。

### 2. 全城 808 栋「万家灯火」夜景 `emissiveMap` × 5 部件水平挑板 × 瓦楞 ISO 集装箱（`FullMapUrbanRing.js`, `DanyangBuildingArchitect.js`）
- **零额外 DC「万家灯火」夜景系统**：为外环 `bldgMat`（`makeUrbanTexture('facade_emissive')`）与丹阳 5 套建筑语法（`makeGranularFacadeEmissiveTex`：`jiangnan`/`sunan`/`glasses_commercial`/`cbd_tower`/`industrial`）生成与立面窗洞像素精确对齐的自发光贴图，随 `nightFactor` 在正午 `0.0` → 梦核 `16:40` 柔和暖窗 → `21:30` 夜景 `1.35+` 动态变化；
- **去方块化外环立面与货运堆场**：`urban_roofs_all` 单 `InstancedMesh` 扩为每栋 5 部件（屋顶女儿墙、电梯机房、1F 商业雨棚及双层 `0.28m` 水平悬挑楼板檐口，视觉复查修复早期竖向块遮窗问题）；北环集装箱新增瓦楞钢肋、双门锁杆、夜间反光安全条与 `SDZ-PORT · ISO 45G1` 喷涂的 `map + bumpMap`，并为双龙门吊横梁加装暖白泛光灯条（`0` 额外 DC）。

### 3. UV 滚动 3 层发泡高压水柱 × 78 辆可引爆丹阳路侧停放轿车（`DanyangStreetDesigner.js`, `DestructibleSceneSystem.js`）
- **动态流体水柱质感**：`DestructibleSceneSystem.js` 新增无缝垂直循环发泡水丝/雾滴纹理 `makeHydrantGeyserTexture()`，将消火栓水柱升级为 **3 层实例化结构**（高流速发泡主柱 + 反向旋转喷雾外裙 + 地面扩张水花溅射环），每帧 `offset.y -= dt * 3.4` 向上滚动，彻底消除实心白锥观感；
- **78 辆可爆路侧停放车**：移除 `DanyangStreetDesigner.js` 路侧停放车静态不可注销盒体，改由 `DestructibleSceneSystem` 注册 `78` 台 `danyang_car` 动态可移除 OBB 代理（`145 HP`），枪击/爆炸触发 **`6.5m` 连锁爆炸**、`setParkedCarDestroyed()` 塌陷焦黑残骸冒黑烟并即时清空碰撞阻挡。

### 4. 36 扇可击碎居民楼狙击窗 × 36 盏楼道声控感应灯 × 56 处隐秘物资（`DanyangBuildingArchitect.js`, `DestructibleSceneSystem.js`, `RealisticLootProps.js`, `main.js`）
- 在 12 栋可步入 3F+天台苏南居民楼开凿 **`36` 扇 `2.40m × 1.56m` 临街窗洞**（1F 客厅 + 2F/3F 楼道平台，配 **`1.10m` 精准架枪窗台**、`22 HP` 可击碎 `apt_glass` 玻璃），并补全 0 DC 室内抹灰内衬消除外墙夜景自发光向楼道透光；
- 在 12 栋居民楼 1F/2F/3F 楼道顶棚加装 **`36` 盏声控/人体感应吸顶灯（`aptInductionLampInst`，校内 `0 DC`）**，人物进入 `14m` 或周边 `26m` 发生枪声自动亮起暖黄光并在 `10–12s` 后自动回暗；全图隐秘 1:1 物资点扩编至 **`56` 处**；全端/SW 升级 `8.9.0` / `sdzgta-v89-final`。

### 5. V8.9 全链路验收结果
- **资产、体量与合规门禁**：`python scripts/restore_assets.py --verify-only` 全绿（6 个上游 `v7.5` 扇区 `167.14 MB` / `12,299,412` 三角面 100% 无损 + V8.9 地标 GLB `2.73 MB`）；`npm run check:git-size` 618 文件全 `< 45 MB`；`C:` 剩余 `14.62 GB`；合规扫描 `0` 命中。
- **无头 CLI QA (`npm run test:sim`)**：**61/61 PASS（`7.70s`）**（Check 59–61 覆盖外环子分组剔除/PiP 视锥条目/瓦楞集装箱/808 栋万家灯火昼夜切换、3 层动态水柱 UV 滚动/78 辆路侧轿车爆炸与代理注销、36 扇居民楼破窗+`1.10m` 窗台架枪+36 盏声控灯及 56 处隐秘物资）。
- **RTX 4060 实机 1080p 回归 + V8.9 四视角实景图 (`docs/qa_v35_perf_report.json` & `scripts/qa_v89_granular_opt_visual.mjs`)**：
  - 省丹中南门 1080p 满画质：**`drawCalls = 394`（较 V8.8 `-34 DC`，`<= 460`）**、`postQuality = 0.85`、`fboResizes = 0`、`errors = []`、**`overall180 = 77.4 FPS`**（`hipfirePan 90.6 FPS` / `walkAcrossTrees 76.6 FPS` / **`pipAdsFiring 68.3 FPS`** / `p50 12.5ms` / `p95 16.9ms`），7/7 ADS 实弹全绿，手机 `844×390` `overlaps = []`。
  - V8.9 四张 1080p 实景图逐张目检通过：`v89_south_gate_culled_dc_and_pip_scope.png`（`143 FPS / 112 DC`，水平挑板零遮窗 + PiP 3.2× `RNG 491.7M`）、`v89_night_lit_windows_and_corrugated_containers.png`（`150 FPS / 312 DC`，21:30 万家灯火与龙门吊泛光）、`v89_foaming_hydrant_jet_and_parked_car_blast.png`（`90 FPS / 340 DC`，3 层发泡水柱+地面溅水环与路侧炸毁焦黑轿车同框）与 `v89_sunan_apt_2f_shattered_window_and_induction_light.png`（`138 FPS / 326 DC`，干净抹灰楼道破窗狙击位）。
  - 实机持久化浏览器纯键鼠复测 `http://localhost:3000/?room=sdz-main`：验证南门 **`374 DC`** 与 `物资箱 56`、切换 `夜间演训 · 21:30` 空降北环货运堆场（**`90 FPS / 242 DC`**）、确认「万家灯火」夜景与满载小雷达、按住右键开 PiP 3.2× 实镜测距 **`RNG 357.6M`** 并发射点射（弹药 `30 -> 20 / 180`，`final_step_848.png`），全程 **`0` 控制台/页面/网络报错**。

---

## V9.0 五维全面跃升：边缘雨滴镜头折射 × 高空微家具/低档自适应 LOD × 12 条跨街战术滑索 × 反应式车流避障 AI × 一键战术集结 F2 × 128 人全城 AOI 联机优化（65/65 QA / 南门 380 DC 118.4 FPS / 128p 109.1 FPS）

### 1. 提升画质：边缘权重物理雨滴镜头折射、湿雾散射与动态刹车/双闪警示灯（`PerformanceOptimizer.js`, `DanyangLiveTraffic.js`, `main.js`）
- **零额外 Pass/DC 雨滴镜头折射 (`uRainLens` / `evalRainLens`)**：在 `createDeltaPostPipeline` 后处理片元着色器内实现双层凸面水珠折射与重力挂流尾迹，采用 `edgeMask = smoothstep(0.032, 0.22, dist2)` 边缘聚焦掩膜——让自然水珠分布于镜头四周并折射背景树冠与建筑，**屏幕中心准星区保持 100% 锐利零遮挡**（室内与 PiP 镜内/低画质档位自动关闭），叠加 `depth > 90m` 远距湿雾大气散射；
- **活态车流逐车动态灯光**：为 `DanyangLiveTraffic.js` `lightInst` 启用每实例 `instanceColor`，正常行驶白/暖黄，红灯驻停或急刹切换猩红刹车尾灯，绕障变道同步以 `11.5 rad/s` 高频闪烁琥珀色双闪警示灯。

### 2. 提升帧率：街道微家具高空剔除、商铺/单元楼高空裁剪与自适应低档城块 LOD（`DanyangStreetDesigner.js`, `DanyangCityStreamer.js`, `CampusWorld.js`）
- 将人行道长椅、防撞柱、共享电单车、分类垃圾桶与排水箅归入 `microFurnitureGroup`（校内及 `alt >= 95m` 飞行态整组隐藏），`alt >= 360m` 高空进一步剔除 `shopGroup` 与 `aptGroup`；
- 在 `DanyangCityStreamer.update()` 中根据 `governor.postQuality` 动态自适应收紧移动端/低档城市流式视距（`lod0Range 520m → 330m`、`maxRange 1650m → 1150m`），实现桌面 1080p 与手机端兼得高帧稳态。

### 3. 优化游戏体验：12 条高空双向跨街战术滑索 × 反应式丹阳车流避障 AI（`TacticalZiplineSystem.js`, `DanyangLiveTraffic.js`, `ProceduralAudio.js`, `CampusWorld.js`, `main.js`）
- **12 条跨街/屋顶双向战术滑索**：覆盖校园（成达 4F ⇄ 来秀北广场、体育馆 2F ⇄ 田径场）、1.4km 外环（北环龙门吊 ⇄ 货运场、东环停机坪 ⇄ 东环主道）与丹阳全城 8 条标志性天台/2F 露台跨街索道；合批为 2 个顶点色网格（丹阳 8 条挂于 `danyangCity.root`，校内 `0 DC`），首人称挂钩采用 `+0.22m` 侧向偏移与顺索俯仰角，使钢缆以真实斜透视延伸至远端黄黑滑轮塔（彻底消除中心垂直挡线），支持 `14.5 m/s` 疾行中 360° 自由开镜/射击与 `[Space]` 空中脱钩免摔伤 + `playZiplineSlide` 钢缆风啸音效；
- **反应式市政车流避障**：`CampusWorld.update()` 零 GC 汇总当前燃烧汽车残骸与断桩高压水柱喂入 `DanyangLiveTraffic.update()`；车流在前方 `28m` 探测到偏侧障碍即减速至 48%、横向 `±3.1m` 平滑变道绕行并触发 `playTrafficHorn`（410Hz+515Hz 双音防撞喇叭），正中阻断则急刹停并打双闪。

### 4. 降低游戏门槛：脱战智能自动补甲 × 一键战术集结 `集结 F2` 与窄屏自适应顶栏（`main.js`, `public/index.html`）
- **脱战自动插板**：智能辅助开启时，脱战 `>= 3.2s` 且护甲 `< 45%` 且背包有防弹插板时自动插板（`4.5s` 冷却防空耗，绝不打断刚枪），累计计入 `autoPlatesUsed`；
- **一键战术集结 (`#btnQuickRally` / `F2`)**：位于 `.tape-tab-row-sub`（手机 `844×390` 自动隐藏零重叠，桌面 `<= 1360px` 窄屏响应式折行零侵占罗盘区），按下即按当前模式自动安全空降最近高价值红箱/撤离点/争夺据点/空投/交火热点侧翼并点亮 3D 导航路标（车内 `F2` 自动让位给换座快捷键）。

### 5. 多人流畅同玩：空间事件 AOI 裁剪 × 全房破坏同步 × 航位推算与最短弧偏航（`server/index.mjs`, `MultiplayerClient.js`, `DestructibleSceneSystem.js`）
- **服务端 `broadcastAOI` + 全房破坏同步**：开火（`450m`）、投掷物/反投（`520m`）与无线电语音（`380m`）按空间距离精确裁剪（`netTelemetry.aoiCulledEvents` 实时统计），彻底根除 23.07 km² 跨城无关广播；新增 `prop_break` 与 `welcome.brokenProps`（最多 256 条）同步全房可破坏油桶/路障/橱窗/消火栓/轿车，配合 `DestructibleSceneSystem.destroyPropById` 防止同步回环；
- **客户端丝滑网络插值**：新增基于包间速度外推的航位推算（`<= 0.16s` 预测上限、`> 36m` 瞬移防拉扯）、`±π` 最短弧 `renderYaw` 平滑旋转（消除跨 `±180°` 抽风回转）以及压缩状态帧标志位 `2048`（`ziplining` 滑索态同步）；全端/SW 升级 `9.0.0` / `sdzgta-v90-final`。

### 6. V9.0 全链路验收结果
- **无头 CLI 全量仿真 (`npm run test:sim`)**：**65/65 PASS（`4.04s`）**（新增 Check 62–65 完整验证雨滴折射/高空微家具与低档 LOD 裁剪、12 条双向滑索与音效、反应式车流避障鸣笛+`#btnQuickRally` HUD、以及真实多客户端 WebSocket 空间 AOI 事件裁剪 + `prop_break`/`welcome.brokenProps` + 航位推算/`±π` 最短弧偏航/标志位 `2048`）。
- **RTX 4060 实机 1080p 性能 & 开镜矩阵 (`docs/qa_v35_perf_report.json`)**：省丹中南门北向 **`drawCalls = 380`（较 V8.9 `-14 DC`）**、`postQuality = 0.85`、`fboResizes = 0`、**`overall180 = 118.4 FPS`**（`hipfirePan 148.4 FPS` / `walkAcrossTrees 134.6 FPS` / **`pipAdsFiring 89.5 FPS`** / `p99 = 16.8ms`），7/7 ADS 实弹全绿，手机 `844×390` `overlaps = []`，`0` 报错。
- **V9.0 四视角 1080p 实景视觉验收 (`scripts/qa_v90_flagship_visual.mjs`)**：`v90_rooftop_zipline_cross_street_action.png`（`176–240 FPS / 414 DC`，斜向钢缆跨新民中路疾行）、`v90_traffic_swerve_around_car_blast_and_geyser.png`（`119–169 FPS / 336 DC`，发泡水柱+爆毁轿车）、`v90_rain1640_lens_refraction_and_mist_scatter.png`（`240 FPS / 274 DC`，`rainLens=0.877`，边缘折射水珠与零遮挡中心准星）与 `v90_quick_rally_and_zero_barrier_hud.png`（`122–128 FPS / 414 DC`），全部 **`0` 报错**。
- **1 → 128 人全城实机并发联机压测 (`docs/MULTIPLAYER_STRESS_REPORT.md`)**：**32 人 `156.5 FPS / 440 DC / 0.76ms Tick`**、**64 人 `129.3 FPS / 487 DC / p99 12.5ms / 1.15ms Tick / 435 AOI 裁剪`**、**128 人 `109.1 FPS / 485 DC / p99 12.6ms / 2.56ms Tick / 188MB RSS / 38.70 KB/s/p / 2,529 AOI 裁剪事件`**。
- **实机浏览器纯键鼠复测 (`http://localhost:3000/?room=sdz-main`)**：验证南门 `111–127 FPS`、`物资箱 56`、`集结 F2` 瞬间侧翼部署、`雨后 16:40` 切换与 PiP 3.2× 开镜实弹点射（`RNG 129.0M`、弹药 `30 -> 27 / 180`）及窄屏顶栏零重叠修复，全程 **`0` 控制台/页面/网络报错**。

---

## V9.1 开源顶流架构「拆件换血」：物理天空 IBL/空气透视 × 线性 HDR 草坪防反射 × 664 处小区院落与 1,817 棵梧桐（0 额外南门 DC）× 四轮弹簧阻尼悬挂 × 抖动自适应联机（69/69 QA / 南门 389 DC 86.1 FPS）

### 1. 物理天空 IBL 对比度升级 × Rayleigh/Mie 方向性空气透视 × 线性 HDR 归一化草坪防反射（`AtmosphereAndSpace.js`, `PerformanceOptimizer.js`）
- **零开销高对比物理 IBL**：将 5 档天气 `envIntensity` 全面升级（`dream1640: 0.82`、`rain1640: 0.78`、`noon: 0.80`、`dusk: 0.68`、`night: 0.38`），在 `buildSkyTexture()` 中合成 Rayleigh 天顶蓝、Mie 太阳地平散射带以及下半球城市天际线+热灰沥青反射对比带，显著强化 1:1 枪械金属机匣、光学瞄具镀膜、载具清漆与 CBD 玻璃幕墙质感；
- **全天候室外物理空气透视**：在 `PerformanceOptimizer.js` 中对所有室外场景（`depth > 75m`、`uPostQuality > 0.25`）启用指数消光 `1 - exp(-(depth - 75) * (0.00020 + uWetness * 0.00028))`，按与太阳屏幕夹角混合冷调 Rayleigh 散射与暖金 Mie 前向散射；
- **根治晴阴公园草坪假镜面 SSR**：视觉自检发现线性 HDR 缓冲中树荫暗部草坪绝对 `c.g - c.b` 偏小导致 SSR 泄漏；升级为亮度归一化线性色度守卫 `turfScore = (c.g - c.b) / cLum - max(0, c.r - c.g) / cLum * 1.4`（`1 - smoothstep(0.11, 0.22, turfScore)`），经万善公园与东方路绿化带 1080p 复拍确认草坪 100% 恢复自然哑光，毗邻湿润柏油路仍保留锐利倒影。

### 2. 丹阳超大街区「去白板化」664 处合围院落 × 7 簇顶点色 1,817 棵法国梧桐（0 额外南门 DC，`DanyangBuildingArchitect.js`, `DanyangCityStreamer.js`）
- **0 额外 Draw Call 院落填充**：新增严格避让市政道路、水系与铁路高架的 `isParcelClear` 矩形校验，将院落元素直接压入现有每区块 `InstancedMesh` 批次（`podiumItems` 石材基底、`flatParapetCaps` 深岩灰柏油/青石车道、`courtyardLawnItems` 绿化带、`balconyItems` 四面低矮围墙与花坛压顶、`solarItems` 双蓝色电动车棚），零新增 DC 且零卡人碰撞盒，全城落地 **`664` 处合围院落与商业广场**；
- **7 簇 2 级细分法国梧桐/香樟冠层**：`createOrganicTreeGeos()` 升级为 4 枝干树干 + 7 簇 `IcosahedronGeometry(1, 2)`（`3,780` 顶点）带逐顶点阳面/阴面 AO 自遮蔽色的有机树冠，沿 10 条丹阳主干道与居民区院落密植 **`1,817` 棵实景树**（全城仅 2 个 `InstancedMesh`，校园南门 100% 剔除）。

### 3. `Sketchbook / RaycastVehicle` 四轮二阶弹簧阻尼悬挂与轮拱独立行程（`VehicleSystem.js`）
- 在 `buildVehicleMesh()` 中为猛士 SUV 与猎影 GT 轿跑保存 4 只 `wheelPivots`，在 `VehicleSystem.update()` 中按真实纵向加速度 `aLong` 与向心侧向加速度 `aLat = speed * yawRate` 积分二阶弹簧阻尼系统：
  - 弹射起步抬头坐尾（`+susp.pitch`）、急刹点头前倾（`-susp.pitch`）、高速过弯离心向外侧倾（`-susp.roll`，GT 轿跑刚度高于 SUV）、飞坡落地压缩回弹（`susp.heave`）；
  - 每轮 `wheelPivots[wi].position.y` 依地形高差与车身俯仰/侧倾同步实时补偿（`[-0.11m, +0.14m]`），高速左弯实测外侧右轮压缩较内侧左轮抬升 **`+14.7cm`**，轮胎紧贴地面零穿模、零浮空。

### 4. 手机端一键「集结」对齐 × 抖动自适应航位推算 × `9.1.0` 升级（`MobileTouchHUD.js`, `public/index.html`, `MultiplayerClient.js`, `server/index.mjs`）
- 移动端 `.touch-context-bar` 新增 `#touchRallyBtn`（`data-tap="quickRally"`），同步收紧触屏上下文按钮内边距（`2px 5.5px` / `9.5px` / `gap: 3px`），`844×390` 手机横屏实测严格零重叠（`overlaps = []`）；
- `MultiplayerClient.js` 新增单 peer 包间间隔与网络抖动 EMA（`jitterMs` / `getPerfStats().avgJitterMs`），动态放缩外推视窗（`0.06–0.20s`）并在 `> 65ms` 弱网断包时施加指数阻尼衰减（`exp(-(age - 0.065) * 9.5)`），抑制远端角色穿墙超调；全端/SW 升级 `9.1.0` / `sdzgta-v91-final`。

### 5. V9.1 全链路验收结果
- **资产、体量与合规门禁**：`restore_assets.py --verify-only` 全绿（6 扇区 `12,299,412` 无损建筑三角面）；`npm run check:git-size` 625 文件全 `< 45 MB`；`C:` 剩余 `8.66 GB`；合规扫描 `0` 命中。
- **无头 CLI 全量仿真 (`npm run test:sim`)**：**69/69 PASS（`6.69s`）**（新增 Check 66–69 验证物理天空 IBL + Rayleigh/Mie 空气透视 + 归一化 `turfScore` 草坪守卫、664 处院落 + 1,817 棵 3,780 顶点色梧桐 + 校内 0 LOD0、四轮弹簧阻尼起步坐尾/急刹点头/跑车硬于 SUV 外倾/外侧轮拱压缩、以及手机 `quickRally` 与抖动 EMA + 260ms 断包指数衰减防穿墙）。
- **RTX 4060 实机 1080p 性能 & 手机触屏矩阵 (`docs/qa_v35_perf_report.json`)**：省丹中南门北向 **`drawCalls = 389`（`<= 400`）**、`postQuality = 0.85`、`fboResizes = 0`、**`overall180 = 86.1 FPS`**（`hipfirePan 99.3 FPS` / `walkAcrossTrees 98.6 FPS` / **`pipAdsFiring 68.3 FPS`**），7/7 ADS 实弹全绿，手机 `844×390` 含 `#touchRallyBtn` `overlaps = []`，`0` 报错。
- **V9.1 四视角 1080p 视觉目检 (`scripts/qa_v91_transplant_visual.mjs`)**：`v91_danyang_compound_infill_and_platanus_boulevard.png`（`150 FPS / 348 DC`，深岩灰柏油车道+绿化带+围墙+梧桐+空气透视）、`v91_wanshan_park_matte_wet_turf_and_aerial_perspective.png`（`144 FPS / 283 DC`，晴阴草坪 100% 哑光零假反射）、`v91_vehicle_spring_suspension_cornering_body_roll.png`（`131 FPS / 219 DC`，`suspRoll=-0.0755`、外侧右轮压缩差 `+14.7cm`、`12` 道胎印）与 `v91_ibl_metallic_weapon_and_sky_reflection.png`（`87–99 FPS`，`0` 城市 LOD0 泄漏）全部逐张复核通过，含 `#btnQuickRally` DOM 点击回归，**`0` 报错**。
- **实机持久化浏览器纯键鼠复测 (`http://localhost:3000/?room=sdz-main`)**：验证 V9.1 顶栏零重叠、`60–64 FPS · 364–408 DC`、`F2` 一键侧翼集结（`南门灌木石墩暗角 · 6m`）与 `P` 召唤猛士 SUV 实驾过弯急刹，全程 **`0` 控制台/页面/网络报错**。


---

## V9.1.1 – V9.2 公网生产级联机加固 × 云端一键部署套件 × 爆头击杀视听脉冲反馈 × AWM `.300 Win Mag` 超音速音爆气浪（72/72 QA / RTX 4060 99.1 FPS）

### 1. V9.1.1 `Shift` 战术奔跑重绑 × 六层实感开枪反馈（`main.js`, `WeaponDefs.js`, `WeaponSystem.js`, `VFXPool.js`, `ProceduralAudio.js`）
- **`Shift` 冲刺重构**：`Shift` 绑定为 `7.25 m/s` 战术奔跑（对比 `4.85 m/s` 常规移动，`Shift+W+C` 触发 `13.2 m/s` 滑铲，`Shift+WASD` 自动起立取消下蹲，`78.5°` 冲刺微 FOV，开镜状态下保留 `Shift` 屏息稳镜）；
- **六层枪感联调**：口径分层 1P 机身冲击与 `110ms` AWM 延迟拉栓、镜头 `hitPunchPitch/Roll` + `fireFovKick` 冲击回正、`2.35–2.85×` HDR 橙金枪口火焰与双斜向制退器 V 型喷焰 + 零额外 DC 冲击波光晕/火药火星/弹着扬尘、240Hz 抗剔除曳光弹（`segL >= 0.22m`）、`.firing-kick` 准星金闪与 `WaveShaperNode` 饱和枪声 + 城峡混响尾音。

### 2. V9.2 公网服务端安全加固 & HTTP 206 续传（`server/index.mjs`）
- **单 IP 并发限流 & 反代真实 IP**：支持 `TRUST_PROXY=1` 解析 `CF-Connecting-IP` / `X-Real-IP` / `X-Forwarded-For`，默认单公网 IP 上限 `MAX_CONNS_PER_IP=12`（超限回发 `TOO_MANY_CONNECTIONS` 并以 `1008` 断开；本机回环默认放行以兼容本地 128 人压测，支持 `enforceLoopbackIpCap: true` 严格单测）；
- **128 人房间无感自动分片 (`resolveJoinRoom`)**：单房达到 `MAX_ROOM_PLAYERS=128` 自动分流至 `<room>-2 .. <room>-16`（上限 `MAX_ROOMS=64`），`welcome.roomId` 回传真实分片 ID，`netTelemetry.roomShardSpillovers` 实时统计；
- **服务端反作弊防线**：内置 14 种武器/车载炮塔权威伤害天花板 `SERVER_WEAPON_MAX_DMG`（`qbz191: 108`、`akm: 155`、`awm: 385` 等）、每客户端 `<= 24/s` 命中频控、爪刀 `<= 9.0m` 3D 距离校验，以及 `t:'s'` / `state` 帧 `NaN` 与地图边界坐标/速度清洗（`antiCheatClamps` / `antiCheatDrops` 实时暴露于 `/api/netstats`）；
- **RFC 7233 `HTTP 206 Partial Content` / `416` / `HEAD`**：在 Gzip 分支之前优先处理 `Range: bytes=start-end` 字节分片流，支撑公网弱网与 CDN 边缘回源断点续传大体积 GLB 与音频资源。

### 3. 公网一键部署套件 & 动静分离钩子（`docker-compose.yml`, `deploy/Caddyfile`, `fly.toml`, `DEPLOY.md`, `MultiplayerClient.js`, `public/index.html`）
- 新增 `<meta name="sdzgta-ws" content="" />` 静态配置钩子，与 `?ws=` 及 `window.__SDZGTA_WS__` 组成三级回退并自动规范 `https:// → wss://`，支持 **185 MB 静态资源托管 CDN + 独立轻节点跑 WSS**；
- 交付 **Docker Compose + Caddy 2**（自动 Let's Encrypt HTTPS/WSS + HTTP/3 QUIC `443/udp` + `/ws` 零缓冲反代）与 **Fly.io `fly.toml`**（`hkg`、`force_https`、`/api/health` 探针），配套中文上线手册 [DEPLOY.md](./DEPLOY.md)。

### 4. 爆头/击杀视听脉冲反馈 × AWM `.300 Win Mag` 超音速音爆气浪（`ProceduralAudio.js`, `main.js`, `public/index.html`, `WeaponSystem.js`）
- **多层命中音效 (`playHitConfirm`)**：身甲凯夫拉闷击（`210 → 92Hz` + `980 → 620Hz`）+ 爆头双谐波钢盔清脆鸣响（`2520Hz + 3780Hz` + 2800Hz 冲击噪声）+ 淘汰三音晶格数字解构和弦（`880 → 1320 → 1760Hz`）；
- **命中标识与微 FOV 触觉反馈**：`#hitMarker` 新增猩红金光 `.kill.pop`（`1.54×`）、`.head.pop`（`1.44×`）、电青金 `.break` 样式与连发脉冲重触发（`offsetWidth` 强制重排 + 可取消定时器），爆头/击杀同步叠加 `+0.55°`（开镜 `+0.38°`）微 FOV 触觉回弹；
- **AWM 超音速马赫锥音爆气浪**：`WeaponSystem.js` 对 `awm` 实弹在零额外 Draw Call 下额外发射 `18m` 滞留银金色音爆凝结拖尾（`0xfff6dc`, `widthScale: 1.05`, `brightness: 1.28`, `life: 0.16s`）；全端与 Service Worker 升级至 `9.2.0` / `sdzgta-v92-final`。

### 5. V9.2 全链路验收结果
- **资产与体量门禁**：`restore_assets.py --verify-only` 全绿（`12,299,412` 无损建筑三角面）；`npm run check:git-size` 全量 `< 45 MB`；递归合规扫描 `0` 命中。
- **无头 CLI 全量仿真 (`npm run test:sim`)**：**72/72 PASS（`4.71s`）**（新增 Check 71 验证 HTTP 206/416 精确字节切片、单 IP `1008` 限流、超员自动分片 `shard-qa-2`、99999 伤害钳制至 `108`、50m 全图爪刀丢弃与 `NaN`/越界坐标清洗；Check 72 验证云端部署套件、`sdzgta-ws` 解析、双谐波爆头音效、`.kill.pop` 标识与 AWM 超音速音爆双拖尾）。
- **RTX 4060 实机 1080p 性能 & 视觉验收**：`qa_v35_perf_and_ads_fire.mjs` 录得 **`overall180 = 99.1 FPS`**（`hipfirePan 137.1 FPS` / `walkAcrossTrees 125.2 FPS` / `pipAdsFiring 66.7 FPS`，`postQuality = 0.85`、`fboResizes = 0`、7/7 ADS 实弹全绿、手机 `844×390` `overlaps = []`、`0` 报错）；`qa_v92_feedback_visual.mjs` 实拍 [v92_awm_vapor_trail_and_headshot_feedback.png](./docs/qa_screenshots/v92_awm_vapor_trail_and_headshot_feedback.png)（`79–92 FPS`，橙金 AWM 制退器喷焰 + 猩红金光 `.kill.show.pop` 击杀准星 + `04` OLED 实时弹数），**`0` 报错**。
