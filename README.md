# NieR:Automata Cursors HD

一套以《尼尔：机械纪元》黑客空间为灵感的 Windows 高清鼠标指针。沿用米白机体、深色核心和青绿方块，覆盖 Windows 全部 17 种标准指针场景，每款都有动态和静态版本。

![17 款指针在深浅背景下的动态预览](preview.gif)

[下载 ZIP](https://github.com/RicostTempest/nier-automata-cursors-hd/archive/refs/heads/main.zip) · [原版指针与作者](https://www.deviantart.com/juliodrai/art/Nier-Automata-Cursor-Hack-Edition-v2-736152335)

## 原作与致谢

感谢 **[JulioDRai](https://www.deviantart.com/juliodrai)** 于 2018 年 3 月 18 日在 DeviantArt 发布的 [Nier:Automata Cursor [Hack Edition] v2](https://www.deviantart.com/juliodrai/art/Nier-Automata-Cursor-Hack-Edition-v2-736152335)。原作者在作品说明里记录了箭头描边、文本指针在深色背景下的可见度，以及忙碌圆环与游戏动画的对应关系。这些细节也是本次重绘的参考。

这套指针的来源可以从两处交叉核对。

- [Xiaorui-Huang 的 Windows 安装清单](https://gist.github.com/Xiaorui-Huang/9a905c61ee65455e7429506b072d91bf) 直接链接到上述作品。用于本次重绘参考的 15 个文件名全部出现在清单中。清单还列出了位置选择和人员选择。
- 这 15 个原始 `.ani` 文件的 RIFF `INFO/IART` 作者字段均为 **Shuls**。目前没有可靠资料能确认 Shuls 与 JulioDRai 是否为同一人，因此保留两处署名。

本仓库是非官方爱好者项目。矢量重绘、分辨率适配、动效与安装脚本由本项目制作。仓库没有收录原版指针包或上述第三方安装文件。游戏及原作相关权利归各自权利人所有。

## 安装与恢复

1. [下载完整 ZIP](https://github.com/RicostTempest/nier-automata-cursors-hd/archive/refs/heads/main.zip) 并解压，进入 `cursors` 文件夹。
2. 双击 `Install.cmd`，当前用户的 17 项指针将切换到 **Hack HD Full 1**。无需常驻程序。
3. 若要恢复，在此方案仍启用时运行 `Restore.cmd`。还原会保留完整版文件和方案。

安装目录为 `%LOCALAPPDATA%\Cursors\Hack-HD-Full-1`。安装前的方案名和指针路径保存在该目录的 `previous.json`，请保留原指针文件。从试用版升级后，运行还原脚本即可切回试用版。在完整版已启用时重复安装会保留原有备份。

如需单独替换某一项，按 Win + R，输入 `main.cpl`，在“指针”选项卡中选择对应的 `.ani` 动画或 `.cur` 静态文件。

## 离线试用

解压后用浏览器打开根目录的 `Hack-HD-Lab.html`。悬停可切换指针，点击列表后可在测试区拖动、调整方框大小、书写、编辑文本或测试点击位置。

“系统优先”模式通过浏览器请求 13 种指针样式，实际外观取决于浏览器和系统。候选选择、手写、位置选择、人员选择使用内嵌动画。“全部模拟”模式可在未安装主题时查看完整效果。模拟尺寸以 CSS 像素计，默认 48，可切换到 32 或 64。

## 完整版动效

![水平、垂直和两个对角方向的伸缩循环](resize.gif)

四款窗口调整指针沿各自方向展开、停留、收回，中心热点保持固定。每轮 48 帧，时长 1.6 秒，悬停即可播放，无需按下鼠标。

| 场景 | 文件名 | 动效 |
| --- | --- | --- |
| 正常选择 | Normal | 辅助方块交替亮起 |
| 链接选择 | Link | 方形信号飞向目标，青色模块依次激活 |
| 帮助选择 | Help | 三角标记的节点依次点亮 |
| 位置选择 | Location | 红色菱形向中心收拢 |
| 人员选择 | Person | 扫描线掠过头像 |
| 不可用 | Unavailable | 三角警告灯轮流闪动 |
| 忙碌 | Busy | 深色弧段绕核心旋转 |
| 后台运行 | Working | 机体旁的小型圆环独立旋转 |
| 文本选择 | Text | 沿加长竖杆分段扫描 |
| 精确选择 | Precision | 准星收拢后变为青色 |
| 候选选择 | Alternate | 梭形机体内的信号向上移动 |
| 手写 | Handwriting | 笔迹上的短线依次显现 |
| 水平、垂直调整 | Horizontal、Vertical | 双箭头水平或垂直伸缩 |
| 两种对角调整 | NWSE、NESW | 双箭头沿两条对角线伸缩 |
| 移动 | Move | 四个方向依次亮起 |

每款均提供 `.ani`、`.cur` 和静态矢量稿 `.svg`。两种 Windows 指针格式均内置 32、40、48、56、64、80、96 和 128 像素八档尺寸。

## 从源码构建

直接安装无需 Node.js。要修改设计，在装有微软雅黑字体的 Windows 环境中安装 Node.js 和 npm，然后在项目根目录执行以下命令。

```sh
npm ci
npm run build
```

[build.cjs](build.cjs) 定义造型、动画时序和热点。构建会重新生成 `cursors/` 内的 17 组指针、两张 GIF 和离线试验场，保留系统设置。修改试验场请编辑 [lab.template.html](lab.template.html)，重新构建时会自动嵌入动画帧。
