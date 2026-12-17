# 从南门步行进入旧校区

解压仓库根目录的 Danyang-offline.zip 后直接打开 HTML，支持断网使用。网页只需 WebGL 2。双击分离版 index.html 时，浏览器限制本地文件互读，可点“选择模型”或将仓库内的 campus.glb 拖入页面。

## 路线和控制

单击画面捕获鼠标，Esc 释放。拖动和方向键也能转动视角。W A S D 行走，Shift 跑步，空格跳起。M 打开地图，可从 14 个地点出发。1 至 9 和 0 对应前 10 个地点。R 返回最近一次选择的落脚点，Home 回南门。F 切换鸟瞰，L 切换光照，H 收起界面。手机用左侧摇杆移动，在其余区域滑动转向。

从砚池北岸往南走，石桥和两条山径均可到山顶东亭。草地、道路、楼前台阶按真实模型高度通行。封闭楼体和水面不通行。跳跃为视点起落，保持行人的水平碰撞限制，无法越栏进入水中。当前只开放户外空间。

## 重新打包

在本目录调用 Python 3。前两条生成独立网页或带独立 GLB 的静态站点，第三条只更新仓库的入口 HTML。

```shell
python pack.py ../../campus.glb ../../out/Danyang.html
python pack.py ../../campus.glb ../../out/site/index.html --external
python pack.py --index ../../index.html
```

Three.js r169、OrbitControls、GLTFLoader 和 BufferGeometryUtils 已打进 viewer.bundle.js。LICENSE-three.txt 的许可文本随 HTML 分发。修改源码后需先重建运行库，开发依赖可安装到仓库之外。

```shell
esbuild viewer.js --bundle --minify --format=iife --target=es2020 --legal-comments=inline --outfile=viewer.bundle.js
```

开发版本使用 three@0.169.0 与 esbuild@0.24.2。若改动校舍或地形，请按[重建说明](../../MODEL.md)重新运行 Blender。bake_walk.py 从精细场景提取六种高精度树木并烘焙 3000 × 3600 的地面遮蔽图。地图使用 plan 机位的 4:5 正投影渲染，按以下命令用 Pillow 生成缩略图，然后重新打包。

```shell
python -c "from PIL import Image; Image.open('../../out/images/plan.jpg').resize((864,1080),Image.Resampling.LANCZOS).save('assets/map.jpg',quality=90,optimize=True)"
```

## 各模块

| 文件 | 用途 |
| --- | --- |
| [walk.js](walk.js) · [terrain.js](terrain.js) | 视线、惯性、触摸、地图、声音与基于 GLB 三角面的地表高度和墙面碰撞 |
| [batching.js](batching.js) · [nature.js](nature.js) | 重复网格实例化，近景替换树冠、风动和地面遮蔽 |
| [surfaces.js](surfaces.js) · [scenery.js](scenery.js) | 13 类程序表面、铺地接缝、玻璃、落叶与校外街景 |
| [pond.js](pond.js) · [contact.js](contact.js) | 砚池平面反射、波纹和基于深度的局部环境遮蔽 |
| [viewer.js](viewer.js) · [view.html.in](view.html.in) | 场景、光照、设备适配、操作界面和键盘事件 |

高性能设备优先使用近景树、半浮点渲染和屏幕空间遮蔽。软件渲染、触屏设备和持续低帧率时降低开销。地图与脚步声无需联网。尊重系统的减少动态效果设置。

## 验证

在仓库根目录运行。地形测试依赖 Node.js 和可解析的 three 包。网页检查使用 Python Playwright 和 Chromium，也可让 SDZ_CHROME 指向本机 Chrome。它会临时启动只监听本机的 HTTP 服务，并在断网上下文中另测 ZIP 内的 HTML。

```shell
node src/viewer/test-terrain.mjs
python src/viewer/test_walk.py
```

地形测试覆盖南门、过街廊、双桥上山、池岸和建筑边界。网页测试检查起点、移动、地图、池面、光照、鸟瞰和步行状态恢复。
