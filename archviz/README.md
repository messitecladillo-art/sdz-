# 新民西路 138 号 · 雨后 16:40   /   v4

**`danyang-1640-v4`**  ·  江苏省丹阳高级中学老校区  ·  Blender 4.3.2 / Cycles  ·  每单位 1 米

![环青桥下的砚池与生态浮岛](previews/f000144.png)

主片为三组 1.65 米视高的短推轨，每组 4 秒，按 24 fps 硬切。另有可在 Blender 中选择的静帧机位。片长、镜头路线和天气为创作选择。

[下载农场任务包](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/archviz-job.zip) · [在 Colab 打开笔记本](https://colab.research.google.com/github/messitecladillo-art/sdz/blob/main/archviz/colab.ipynb) · [云端派单回执](云端派单回执.md) · [实拍机位索引](实拍机位.md)

| 帧段 | 核对帧 | 焦距与光圈 | 核对重点 |
|---|---|---|---|
| 1–96 | 48 | 28 mm · f/4 | 校门、旧址门牌、校名和路面反射 |
| 97–192 | 144 | 50 mm · f/3.2 | 环青桥长圆孔石栏、浮岛、青碧池水与驳岸 |
| 193–288 | 240 | 28 mm · f/3.5 | 来秀楼折返梯、银灰小方砖门架、路侧圆柱和过街连廊 |

![来秀楼东南侧的折返楼梯与跨路通廊](previews/f000240.png)

![校门](previews/f000048.png)

三条路线共选取 12 张核对帧，另有 150 个细节机位，合计 162 张构图小样。仓库中的原图与 `worker.py --mode preview` 都是 960 × 540、16 位 RGB，预览采样上限为 12。任务包里的浏览缩略图为 320 × 180、8 位 RGB。正式画幅为 1920 × 1080、16 位 RGB，验收图和独立静帧的采样上限为 512，动画为 384。配置了自适应采样，实际采样次数会随像素而变。

## v4 实拍补充

这一版加入 20 个建模模块。已能判断楼栋的区域尽量接入校园底模。只拍到局部、楼层或相邻关系尚不明确的空间，另放在场外工作台。例如成达楼的活动室（13）有门牌，具体楼层和通往露台的路线仍待核实。

| 文昌楼 · 西门大台阶 | 学生食堂 · 彩色连排座 | 体育馆 · 典礼舞台 |
|---|---|---|
| ![文昌楼青花瓶与大台阶](previews/details/wenchang_steps.png) | ![学生食堂桌椅与吊扇](previews/details/dining_students.png) | ![体育馆舞台与分色看台](previews/details/gym_stage.png) |
| 成达楼 · 黑铁扶手 | 场外工作台 · 实验台 | 场外工作台 · 高窗翼楼 |
| ![楼梯黑铁卷花](previews/details/cd_iron.png) | ![水槽与实验台](previews/details/lab_benches.png) | ![高窗侧门与书架](previews/details/wing_side_door.png) |

| 位置与实拍线索 | 可以核对的构件 | 定位和取舍 |
|---|---|---|
| 成达楼，P004、P143、P187、P324 及补充照片 | 集备室、楼梯、露台门槛、黑框廊窗和活动室（13） | 北翼东端和楼层按模型空间推定。黑窗内廊和露天外廊另放工作台 |
| 大成楼，P082、P345、P388、V020 | 端塔、内庭柱廊、三级台阶与窗边红管 | 大成楼、成达楼分别建模。内庭尺度按影像估计 |
| 文昌楼，P034、P070、P149、P152、P370 | 挑空西厅、大台阶、青花瓶、圆洞廊和 302 语文组 | 门厅与旧楼相接。办公室所在楼层根据门牌推定 |
| 两组食堂，V015 与 P064、P159、P183、P198 等 | 蓝檐外廊、彩色连排桌、吊扇、红屏售餐口和临窗桌椅 | 彩色座位放在学生食堂。另一组依据窗外楼体暂放文昌苑，不能据此认定拍摄楼址 |
| 体育馆和球场周边，P025、P101、P120、P237、P333、P016、P234 | 分色看台、毕业典礼舞台、活动篮架、乒乓球台、地下坡道与停车带 | 乒乓球室层位、坡道与地下车库的接合位置推定 |
| 校史馆、孔子广场和笔架山，P028、P035、P114、P137、P197、P374、P401 | 木棂窗、校庆景牌、围链与景墙、花架、休息台、双列行书和路边展架 | 花架沿用原位置，林间坐凳和题石落位近似。展架仅示意版式 |
| 教学与交通空间，P048、P053、P104、P122、P185、V022 等 | 显微镜工位、阅览角、教研办公室、活动室、折梯、电梯厅、宣传窗和盥洗台 | 以局部单元保存。相似的面砖、扶手和门窗不足以确认属于同一层或同一栋楼 |
| 其他楼翼和树院，P002、P013、P030、P045、P068、P133、P236 等 | 整面高窗、侧门、棕榈院、许杏虎纪念院和弧墙外梯 | 翼楼窗内能看到书架，尚不能确认就是图书馆。纪念院落、棕榈院的校内位置待核 |
| 后巷与小路，P228、P243、P269、P280、P336、V012、V017 等 | 食堂后巷参考、树下木亭、停车地、粉砖窄院和蓝窗小路 | 短片只补证部分后巷构造。相邻展示的片段未必来自同一栋楼 |
| 成达楼门厅和楼梯下，CD47、CD48、CD49 | 回望玻璃门的视角、楼梯下的小门、杂物角和楼道高窗 | 大门按门厅朝向复原。楼梯下和通道未拍到连续转场，另作局部对照 |
| 室外楼梯与隔窗远景，P137、P261、P126、V022 的 01:08 附近 | 白砖折梯、蓝色三轮车、绿框窗外车位、河道、拱桥和白色栏杆 | 依照拍摄方向展示实景中的重叠关系，桥位、车位数量及院子尺寸为估计 |
| 外廊与院角，P003、P107、P108、P131、P226、P363、V014、V029 等 | 白瓷砖外廊高差、红格铺地内院、文昌和大成两处题石、林下停车台阶 | 题石分开保存，周边建筑只补出照片可见的局部，未按石上题字直接归入相应教学楼 |

编号 P 对应照片，V 对应视频，CD 对应成达楼补充照片。表中列举代表性依据。不同时间的照片可能拍到不同家具、标牌和临时展览。模型保留主要构件及其相对尺度，未逐张复制照片，也未据此补全所有房间。

## 在 Blender 中找机位和工作台

用下方命令打开工程后，在三维视图顶栏点击“校园机位”，可按楼名、机位英文键、照片或视频编号查找。按 N 展开侧栏，在“校园”中切换前后机位。菜单仅在本次会话运行，无须安装插件。移动时间轴会切回路线相机。

```sh
blender campus_1640.blend --python camera_book.py
```

补充机位包含成达楼回望正门、梯下储物角、白砖外梯与三轮车、窗下水道及窗外停车院。楼间水道的桥洞只按 V022 中露出的形状搭建，尚未判断是哪一座桥。

1. 用 Blender 4.3.2 打开解压后的 `campus_1640.blend`。在[实拍机位索引](实拍机位.md)中找到中文标题与英文键。例如 `lab_benches` 对应实验台与水槽，`wing_side_door` 对应侧门与窗内书架。
2. 在右上方大纲视图搜索“实景核对”或中文标题中的关键字，选中相机对象。将鼠标移入三维视图，按 **Ctrl + 数字键盘 0** 将所选相机设为活动相机。只按数字键盘 0 会切换当前相机视图。播放或拖动时间轴时，路线标记可能重新切换相机。
3. 想检查模型本身，可以在大纲视图搜索“实拍单元”“待定位”“定位待核”或“层位待核”。展开集合，选择其中的空物体，将光标移回三维视图，再按 **数字键盘句点** 聚焦原点。查看整个单元时，在大纲视图选中该集合内的对象，再聚焦选择。物体自定义属性中的 `reference_ids`、`registration` 或“实拍与推断”记录了依据和限制。
4. 工作台位于校园范围之外，单元原点的 Z 为 −90 米，便于同时保留多组局部模型。这个高度和各单元间距只用于排放。需要试放时，先另存副本，再移动单元的根空物体。已绑定的相机会随根物体移动，可在相机的父级或 `registration` 属性中确认。

英文键保存在相机自定义属性 `detail_key` 中。在 Blender 的 Python 控制台依次运行以下两行，可直接指定活动相机。回到三维视图后用数字键盘 0 查看。

```python
import bpy
bpy.context.scene.camera = next(o for o in bpy.context.scene.objects if o.get("detail_key") == "lab_benches")
```

在任务包根目录也能按英文键单独渲染小样。这条命令只写入指定的局部图目录，不生成动画。

```bash
blender -b campus_1640.blend --python-exit-code 1 -P views_v2.py -- --output ./details-v4 --device CUDA --views wenchang_steps dining_students gym_stage lab_benches wing_side_door
```

## v3 复原记录

前一版 `danyang-1640-v3` 确定了主片、南门、成达楼三条路线及 38 个细节机位。当时的 12 张路线帧和 38 张局部图由 Linux Blender 4.3.2、Cycles 与 RTX 4060 Laptop GPU 的 CUDA 后端渲染，场景审计为 348 项。以下沿用的机位和构件说明可与本版对照，当前统计以 [v4 审计记录](audit.json) 为准。

## 成达楼 · 从正门到露台

| 双柱正门 · 16 mm | 科创中心门厅 · 15 mm | 上层草坪 · 22 mm |
|---|---|---|
| ![双柱正门 · 16 mm](previews/chengda_f000048.png) | ![科创中心门厅 · 15 mm](previews/chengda_f000144.png) | ![上层草坪 · 22 mm](previews/chengda_f000240.png) |

门楣上的“成达楼”和 CHENGDA BUILDING 确认了入口。两张相反方向的门厅全景把蓝黄条玻璃门、金色浮雕、科创中心红门和借阅柜连在一起。另一组照片拍到楼上的两块草坪、中央连廊和外沿斜撑。分别向外能看见蓝檐学生食堂和体育馆。模型据此将成达楼置于两者之间，沿用底图的路网尺度。入口朝向、上下层的精确衔接和各层标高仍属推定。

| 草坪方台与横幅 | 另一侧的三角斜撑 |
|---|---|
| ![草坪方台与横幅](previews/details/court.png) | ![另一侧的三角斜撑](previews/details/truss.png) |
| 朝学生食堂看 | 倒扣椅和讲台 |
| ![朝学生食堂看](previews/details/canteen.png) | ![倒扣椅和讲台](previews/details/chengda_desks.png) |
| 高考倒计时 | 木地板教室 |
| ![高考倒计时](previews/details/chengda_countdown.png) | ![木地板教室](previews/details/chengda_timber.png) |
| 后墙储物格 | 报告厅内装推演 |
| ![后墙储物格](previews/details/chengda_cabinets.png) | ![报告厅内装推演](previews/details/theatre.png) |

两间教室分开表现倒扣椅和木地板两组照片。模型布置了 64 个座位、27 把倒扣椅和 32 格储物箱。倒计时照片的读数不同，模型取其中的 013。教室与草坪暂放在四层，不据此判断实际班级或楼层。

原来试放报告厅的过街廊东翼已恢复普通教室。[南京大学转载的讲座报道](https://www.nju.edu.cn/info/1056/354921.htm)可佐证成达楼有报告厅。照片没有给出报告厅内部，模型在草坪下方留出一间可整体移动的 14 排、168 座阶梯厅。座席、舞台、灯光和层位都是推演，只在 `theatre` 静帧展示。

在 Colab 执行单元 1–3 后勾选并运行第 12 单元，或在命令行加 `--sequence chengda`。第 13、14 单元可独立渲染 12 秒片段并合片，输出目录为 `chengda`。

## 砚池、学思桥与笔架山

| 环青桥文保碑 | 长圆孔与卵石拼花 | 驳岸与生态浮床 |
|---|---|---|
| ![环青桥文保碑](previews/details/stele.png) | ![长圆孔与卵石拼花](previews/details/stone.png) | ![驳岸与生态浮床](previews/details/pond.png) |
| 学思桥向牌坊望 | 學思橋题名和狮柱 | 下沉弧阶与地灯 |
| ![学思桥向牌坊望](previews/details/xuesi.png) | ![學思橋题名和狮柱](previews/details/xuesi_name.png) | ![下沉弧阶与地灯](previews/details/sunken.png) |
| 有顶读书长廊 | 翼兽与暗红砖座 | 上山石阶 |
| ![有顶读书长廊](previews/details/gallery.png) | ![翼兽与暗红砖座](previews/details/beast.png) | ![上山石阶](previews/details/steps.png) |
| 笔架山书页牌 | 来秀楼外梯面砖 | 南门东侧楼群 |
| ![笔架山书页牌](previews/details/sign.png) | ![来秀楼外梯面砖](previews/details/tiles.png) | ![南门东侧楼群](previews/details/gate.png) |

P012 的桥名和 P072、P079 的牌坊方向确定了学思桥。桥面中间为坡道，两侧分段设踏步。P083、P292、P310 用于核对弧阶和地灯。沿水向北另有环青桥和锁翠桥。P312 补足了环青桥的正向细节，桥上 12 跨和内岸 128 跨采用长圆孔，外岸 184 跨保留成对如意孔。模型合计 508 个通孔。[审计记录](audit.json)逐跨检查贯通射线和中部实心区，并记录场景 SHA-256，本版报告共 604 项检查。

## 教学区、图书馆和运动场

| 图书馆正面 | 图书馆入口 | 文昌楼圆洞与挑棚 |
|---|---|---|
| ![图书馆正面](previews/details/library.png) | ![图书馆入口](previews/details/library_entry.png) | ![文昌楼圆洞与挑棚](previews/details/wenchang.png) |
| 音美展廊的外窗 | 球场边四层立面 | 双层英文弧厅 |
| ![音美展廊的外窗](previews/details/art_glazing.png) | ![球场边四层立面](previews/details/art_north.png) | ![双层英文弧厅](previews/details/curve.png) |
| 美术成果墙 | 学生作品展 | 音乐展墙 |
| ![美术成果墙](previews/details/art_wall.png) | ![学生作品展](previews/details/art_studies.png) | ![音乐展墙](previews/details/art_music.png) |
| 体育馆入口双梯 | 主席台与看台 | 挑篷下的网架 |
| ![体育馆入口双梯](previews/details/gym.png) | ![主席台与看台](previews/details/grandstand.png) | ![挑篷下的网架](previews/details/canopy.png) |
| 东直道与旗杆 | 绿架白板篮球场 | 来秀楼转角梯 |
| ![东直道与旗杆](previews/details/trackside.png) | ![绿架白板篮球场](previews/details/backboard.png) | ![来秀楼转角梯](previews/details/laixiu_landing.png) |
| 教室前墙 | 后墙与课桌 | 教学外廊 |
| ![教室前墙](previews/details/laixiu_class.png) | ![后墙与课桌](previews/details/laixiu_rear.png) | ![教学外廊](previews/details/laixiu_gallery.png) |

- P155 的外窗能看到 V007 连续经过的音美展墙。球场侧立面、首层展廊和英文弧厅据此分组建模。尚无楼牌能把整翼对应到某个楼名。展板用简化图形表现，未复刻照片中的人物。V020 开篇与 P082 对应的是题有“大成楼”的端塔，它与成达楼分开记录。
- P207、P257 可见图书馆中英文馆名和双开间立面，模型暂将它对齐到底图钟楼南面。P112、P215 对应来秀楼外立面与外梯。其三层设置 7 间样板教室，采用校内照片所见的课桌、吊扇和黑板做法。具体内构和位置未实测。
- 体育馆南面保留双梯和幕墙，临跑道一侧按主席台、看台和网架照片修订。模型补有 14 个篮球架和 4 个练习球门，数量和间距按现有场地估算。

使用随包的 `views_v2.py` 可另拍局部。省略 `--views` 会输出全部 150 个细节机位，包括场外工作台。静帧相机不改变三条动画的剪辑点。

```bash
blender -b campus_1640.blend --python-exit-code 1 -P views_v2.py -- --output ./details --device CUDA --views xuesi_name court truss chengda_timber art_wall
```

## 南门片区专线

这条独立的 12 秒补充路线覆盖六个地面机位。直接在 Colab 执行第 1–3 单元，再勾选第 9 单元核对南门六帧。第 10、11 单元分别渲染和合片，写入单独的 `south` 目录。主片仍为 12 秒。

| 新民西路侧看 | 铭墙值班室 | 门内林荫道 |
|---|---|---|
| ![校门侧景](previews/f000024.png) | ![门卫室](previews/f000072.png) | ![门内](previews/f000120.png) |
| 万理澄澈坊 | 文昌苑食堂 | 濂溪楼门厅 |
| ![牌坊](previews/f000168.png) | ![食堂](previews/f000216.png) | ![门厅](previews/f000264.png) |

P144、P395 石坊横额从右向左读作“萬理澄澈”。P307、P313 对应题有“濂溪楼”的玻璃门厅，侧墙写有“智慧英语课程基地”。南门东侧高楼按两层基座与九层排窗估算。

单独渲染此路线时，在下面的命令末尾加 `--sequence south`。preview 取 24、72、120、168、216、264 六帧。verify 取其中的 72、168、264 三帧。动画和验收的采样上限分别为 384 和 512，焦距 28 mm，走拍视高 1.65 米。六台相机在 Blender 中的名称以 S01–S06 开头。

## 在 Colab 运行

将下载的 `archviz-job.zip` 原样放入 Google Drive 的「我的云端硬盘 / 省丹中」。打开 `colab.ipynb`，先执行单元 1–3。默认所有任务开关都关闭。第 4 单元看预览，第 5 单元验收，确认后再运行第 6 单元整片，第 8 单元合片。第 7 单元可另选静帧。默认输出目录为 `archviz-renders-v4`。第 2 单元可改路径。主片写入该目录，南门和成达楼路线分别写入其中的 `south`、`chengda` 子目录。各条路线用 `.sdz-job` 标记任务版本，旧版目录和含无标记旧帧的目录会被拒绝，避免断点续渲和合片时混入旧版帧。

打开 `campus_1640.blend` 可直接看到完成工程。`Danyang.blend` 是重建用的旧版底模，仍保留升级前的外观。材质、转换后的中文字形、程序化植物和几何都保存在工程内。首次运行需下载 Blender 官方二进制并校验 SHA-256，或通过 BLENDER_PATH 选定已有的 4.3.2。没有在线贴图或付费 API 依赖。指定的 4.3.2 是 4.3 维护版本，[官方版本记录](https://developer.blender.org/docs/release_notes/4.3/corrective_releases/)与 [LTS 列表](https://www.blender.org/download/lts/)可查。

## Linux 命令行

以下命令在已解压的任务包根目录执行。需要 Linux x86_64、Python 3.10 以上、NVIDIA 驱动和足够的主机内存。建议至少 16 GiB 主机内存，预留 10 GiB 以上磁盘空间。Colab 笔记本会检查无头 Blender 依赖。独立容器请先确认 Blender 能运行并可见 GPU，合片需要 FFmpeg。

```bash
python3 worker.py --mode preview --device CUDA --output ./renders-v4
python3 worker.py --mode verify --device CUDA --output ./renders-v4
python3 worker.py --mode animation --device CUDA --output ./renders-v4
python3 worker.py --mode encode --output ./renders-v4
```

- 默认路线为 `--sequence main`。渲染或合片时都可以加 `--sequence south` 或 `--sequence chengda`，沿用同一个 `--output` 根目录即可。切换路线后，`--frames` 使用各自的 1–288 帧编号。
- A100 用 CUDA。AUTO 识别其他设备时优先 OptiX，无法使用时尝试 CUDA。找不到合格 GPU 会报错。G4 的具体可用后端取决于运行时 GPU、驱动和 4.3.2 内核实际支持情况。
- 单帧可用 `--mode still --frames 240`。如果只想小范围试跑连续帧，可指定 `--mode animation --frames 239-241`。预览、验收、独立静帧和动画分别放入独立目录。
- 多台机器共用一个输出位置，分别加 `--world-size 2 --rank 0` 和 `--world-size 2 --rank 1`。每个分片默认一次加载 8 帧。长任务中断后按原参数重启，完整帧会跳过，截断或 CRC 出错的 PNG 会重算。更换镜头、场景或参数时换输出目录。
- 每条路线的 288 张动画帧齐全后，由一台机器执行一次 `--mode encode`。合片时省略 `--frames`、`--rank` 和 `--world-size`，输出 H.264、yuv420p、24 fps 无声预览片。16 位 PNG 序列保留为母版。合片阶段不需要 GPU。
- 材质和模型可离线重建。已装 Blender 时，给 worker 额外传入 `--offline --blender "$(command -v blender)"` 即可禁用下载。

## 重建与审计

```bash
blender -b --factory-startup --python-exit-code 1 -P build_scene.py -- --source Danyang.blend --output rebuilt.blend
blender -b rebuilt.blend --python-exit-code 1 -P audit_scene.py
```

审计对镜头实际切换、视高与地面、教室洞口、着色器、实例、色彩管理、采样设置和外链执行检查。v4 还会复查模块几何、材质和变换、文字对象、工作台根节点，地下车库灯光与地面之间是否有遮挡，以及新增机位正前方 0.39 米内的网格遮挡。近距离射线检查只能发现贴近镜头的障碍，构图仍需看小样。失败时返回非零状态。包内含 `audit.json` 和 `SHA256SUMS`，可在任务包根目录执行 `sha256sum -c SHA256SUMS`。重建文件的二进制哈希可能因 Blender 内部数据块顺序而变化。

## 依据与边界

- 位置与比例继承老校区影像底模。1 单位等于 1 米，局部尺寸从照片估计，未做实地测绘。不能将其作为施工或测量数据。教学楼简化内构、课桌数量、树种分配、校内生活物件、雨后痕迹与灯光均有艺术推演。
- [丹阳融媒 2021 年校庆图集](https://www.sohu.com/a/493346347_121117475)的第 14、15 张为来秀楼两侧对照。移除了旧版面向镜头的通长直梯和低位横梁。正面改为阶梯状侧墙、折返登楼、独立高门架、圆柱和带格栅的过街连廊。西侧挑台后、前后梯段间连接和精确踏步数仍是推定。按图中街道视线调整了雪松和花箱位置。P112、P215 在梯侧拍到小幅宣传牌，其他时期的照片中该处为空。模型沿用无临时宣传牌的状态，保留深浅石材踢脚、银灰墙砖与横梁细管栏。
- 南门片区参考[市融媒校庆图集](https://www.sohu.com/a/493346347_121117475)的第 8、21、25 和 26 张、[校门斜视旧照](https://k.sina.cn/article_2711872800_a1a3e520027014gh4.html)及旧址航图。门卫室内家具、石材尺度、树池收边和停车数量为推定。多张原照的时代与季节不同，本工程选取接近 2021 年校庆的布置。
- 砚池采用东环青、西锁翠两座来秀桥，参照[地方史料](https://www.dy001.cn/2017/0304/24086.shtml)与[校友回访第 18 页](https://xb.buct.edu.cn/_upload/article/files/53/83/db5684a14d708c1311810ac2e717/2f06d042-6a18-40ec-b3fb-522ac74ff05b.pdf#page=18)。学思桥依据本次拍摄的桥名另行建模。
- 原始照片、视频和本机素材索引不随任务包分发。任务包提供模型、脚本、校验记录与渲染预览。本次修订针对任务包中的电影工程。仓库原有 Web 漫游和根目录底模保留此前版本。更多区域的依据见[旧版外景资料表](https://github.com/messitecladillo-art/sdz/blob/main/COVERAGE.md)。
