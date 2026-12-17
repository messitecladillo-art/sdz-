# 新民西路旧址的建模记录

## 哪些地方能从资料里看见

[分区核对与更新记录](COVERAGE.md)收录本轮照片、航拍时间点、落位判断和证据不足的部位。下表说明整校建模依据。

| 区域 | 可以交叉核对的特征 | 仍需推定的部分 |
| --- | --- | --- |
| 校址与总图 | [旧址地图](https://map.gaode.com/place/B01FF00WKY)与[迁建报道](https://www.dy001.cn/2024/1019/204606.shtml)用于区分新民西路和练湖。结合 [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9) 等公开影像，在局部网格上比对楼翼、运动场、道路和水体。 | 图面经过旋转和比例估计。比例以跑道、桥和相邻建筑交叉检查，未用经纬控制点测绘。 |
| 南门与南区 | [丹阳市融媒体中心 2021 年校庆图集](https://www.sohu.com/a/493346347_121117475)中的正门、国际部、文昌苑及玻璃连廊，主要看第 8、21、25、26 张。 | 门后空间、楼体背面和屋顶设备按可见尺度推定。门前标线、彩旗、车辆采用近似布置。 |
| 笔架山与砚池 | [《从来秀桥到来秀楼》](https://www.dy001.cn/2017/0304/24086.shtml)记载了桥的尺度、名称和两座亭子。结合校庆图集第 9 至 15 张，沿南岸布置山径、长廊和花架。 | 两座单孔石桥按长约 10 米、宽约 4 米建模。水位、山体标高、树冠、叠石及栏板浮雕根据影像近似。 |
| 牌坊与校史陈列室 | [校友记述，第 17 页附近](https://xb.buct.edu.cn/_upload/article/files/53/83/db5684a14d708c1311810ac2e717/2f06d042-6a18-40ec-b3fb-522ac74ff05b.pdf#page=17)、[旧址馆舍资料](https://www.sina.cn/news/detail/5345875325094442.html)和校庆图集中的石坊。 | 门窗和题额依据照片。校史陈列室放在食堂南、教学楼北的深色屋面处，这一落位置信度有限。孔子像、石狮、碑身等为近似雕塑。 |
| 教学区 | [2019 年升旗仪式航拍](https://www.bilibili.com/video/BV1KE411Q7Tr/)约 00:24 可见大成楼字样，02:35 左右可见红色山墙方钟、蓝窗及升旗台。校训依据[江苏宣传网的校园报道](https://www.jsxc.gov.cn/wmxj/wmcj/wmxy/202509/t20250908_86494.shtml)。 | 部分楼栋仅按朝向或形态命名。连廊净高、楼层高度、楼梯、屋顶采光带和背面窗格均有估计。 |
| 操场与东区 | [2018 年运动会](https://www.bilibili.com/video/BV1EW411m7JH/?p=1)及[开幕式](https://www.bilibili.com/video/BV14W411m7Gq/)约 06:34 至 08:10 可辨看台、弯道和周围楼体。 | 运动区选用有草坪和白色划线的状态。不同年份草地颜色、篮球场地坪和临时设施有变化。 |
| 空间关系 | [学生的方块版校园](https://www.bilibili.com/video/BV1X5SHY2E4k/)约 00:52 的俯视、02:25 附近的过街连廊，辅助检查院落开口、树带和上方网架。 | 视频用于比对相对位置，未抽取网格、角色、画面或游戏材质。 |

原始实拍、底图和第三方视频没有随工程分发。模型中的校名、校徽和建筑题字用于表现原貌。作品为独立制作的校园外观复原，非校方发布。

## 组织方式

- 局部坐标单位为米。在平面图上，x 向右、y 向下、z 为地面以上高度。Blender 坐标为 `(x - 150, 213 - y, z)`，WebGL 坐标为 `(x - 150, z, y - 213)`。画面上方指向校园北端，和地理正北有偏转。
- 在 Blender 的大纲视图按片区查找，南门、教学区、北苑、东区、南区、总图、南苑及体育区可分别隐藏。集合 08 放相机、摄影棚地面与主光源，09 为可选的校外街景。09 在默认鸟瞰中关闭，出近景时脚本会启用渲染可见性。
- [总图和水体](src/land.py)、[窗墙和连廊](src/buildings.py)、[南区](src/south.py)、[校门](src/gate.py)、[校门前场](src/forecourt.py)、[体育场](src/sports.py)、[古建](src/heritage.py)、[屋顶和场地细节](src/detail.py)、[树木](src/grove.py)、[岸石及水草](src/shore.py)、[车辆与灌木](src/props.py)均为独立模块。枝叶和车辆通过共享网格重复摆放。
- 贴近地面的图可以看到石材颗粒、沥青、细浪与树叶透光。这些是 [Cycles 材质节点](src/finish.py)的效果，GLB 用普通 PBR 材质和轻量几何。浏览器端在 GLB 之上叠加程序材质、近景树木、动态光影和水面反射。离线渲染与实机截图分别标注。

## 重新生成与检查

已在 Windows 和 Blender 4.5.9 LTS 中生成。下载后直接打开成品无需 Python 或额外字体。重新运行脚本时，需让 Blender 能读取支持简体中文的字体。Windows 默认尝试楷体和黑体，其他环境可将环境变量 `SDZ_FONT` 指向本机的 CJK 字体。

在仓库根目录运行以下命令。将 `blender` 替换为可执行文件的完整路径也可以。输出到独立的 out 目录，避免覆盖已有成品。

```shell
blender -b --factory-startup -t 14 --python-exit-code 1 -P src/build.py -- all ./out none
blender -b --factory-startup -t 10 --python-exit-code 1 -P src/check.py -- ./out
blender -b --factory-startup -t 14 --python-exit-code 1 -P src/build.py -- render ./out gate,lake,aerial,garden,court,field,gatearch,plan,ball,hall,dusk,south,bridge
blender -b --factory-startup -t 12 --python-exit-code 1 -P src/bake_walk.py -- ./out/Danyang.blend ./src/viewer/assets
python src/viewer/pack.py out/campus.glb out/Danyang.html
python src/viewer/pack.py --index out/index.html
```

`draft` 快速试渲染，`glb` 仅导出轻量版，`studio` 生成精细工程及渲染图，`all` 同时建两版，`render` 从已有的工程重渲染。最后一项是以逗号分隔的机位名，填 `none` 时跳过渲染。可选环境变量 `SDZ_WIDTH`、`SDZ_SAMPLES` 控制输出宽度和采样数。兼容的 NVIDIA 显卡可设 `SDZ_DENOISE=OPTIX` 加速降噪。

[校验脚本](src/check.py)在新进程里重新打开 Blender 工程并导入 GLB，检查地标、外部依赖、有限坐标、相机和边界。以下统计仅计入校园及街廓，排除摄影棚地面和校外衬景。

| 项目 | Blender | GLB |
| --- | ---: | ---: |
| 校园网格对象 | 1,295 | 1,295 |
| 独立网格 | 144 | 144 |
| 独立网格三角面 | 891,103 | 627,879 |
| 按摆放展开的三角面 | 20,920,363 | 2,960,111 |
| 预设相机 | 17 | 查看器提供 8 个鸟瞰机位和 14 个步行落脚点 |

查看器源代码、打包及键盘操作见 [查看器说明](src/viewer/README.md)。[离线压缩包](Danyang-offline.zip)中的 HTML 已验证内嵌模型与仓库中的 GLB 逐字节一致。

