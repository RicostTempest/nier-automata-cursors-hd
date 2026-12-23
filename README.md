# NieR:Automata Cursors HD

一套以《尼尔：机械纪元》黑客空间为灵感的 Windows 高清鼠标指针。沿用米白机体、深色核心和青绿方块，为七种鼠标状态重绘了轮廓和动画。其余指针沿用你正在使用的方案。

![七款指针在深浅背景下的动态预览](preview.gif)

[下载 ZIP](https://github.com/RicostTempest/nier-automata-cursors-hd/archive/refs/heads/main.zip) · [原版指针与作者](https://www.deviantart.com/juliodrai/art/Nier-Automata-Cursor-Hack-Edition-v2-736152335)

## 原作与致谢

感谢 **[JulioDRai](https://www.deviantart.com/juliodrai)** 于 2018 年 3 月 18 日在 DeviantArt 发布的 [Nier:Automata Cursor [Hack Edition] v2](https://www.deviantart.com/juliodrai/art/Nier-Automata-Cursor-Hack-Edition-v2-736152335)。原作者在作品说明里记录了箭头描边、文本指针在深色背景下的可见度，以及忙碌圆环与游戏动画的对应关系。这些细节也是本次重绘的参考。

这套指针的来源可以从两处交叉核对。

- [Xiaorui-Huang 的 Windows 安装清单](https://gist.github.com/Xiaorui-Huang/9a905c61ee65455e7429506b072d91bf) 直接链接到上述作品。用于本次重绘参考的 15 个文件名全部出现在清单中。清单还列出了位置选择和人员选择。
- 这 15 个原始 `.ani` 文件的 RIFF `INFO/IART` 作者字段均为 **Shuls**。目前没有可靠资料能确认 Shuls 与 JulioDRai 是否为同一人，因此保留两处署名。

本仓库是非官方爱好者项目。矢量重绘、分辨率适配、动效与安装脚本由本项目制作。仓库没有收录原版指针包或上述第三方安装文件。游戏及原作相关权利归各自权利人所有。

## 安装与恢复

1. 下载并完整解压 ZIP，打开其中的 `cursors` 文件夹。
2. 双击 `Install.cmd`。脚本会在当前 Windows 用户下启用 **Hack HD Trial 03**，无需常驻程序。
3. 想切回安装前的方案时，在该方案仍启用的情况下运行 `Restore.cmd`。恢复操作会保留已安装的文件和方案。

脚本将动态指针复制到 `%LOCALAPPDATA%\Cursors\Hack-HD-03`，并将原方案名和七项指针设置保存到其中的 `previous.json`。如需手动选择静态版，可按 Win + R，输入 `main.cpl`，在“指针”选项卡中浏览并选择对应的 `.cur` 文件。

## 动效一览

预览从左到右依次排列。上排为放大展示，下排为浅色背景下的 40 像素效果。

| 文件 | Windows 场景 | 动效 |
| --- | --- | --- |
| Normal | 正常选择 | 两个辅助方块交替亮起，机体保持稳定 |
| Link | 链接选择 | 方形信号向目标飞行，青色模块依次激活 |
| Busy | 忙碌 | 深色弧段绕核心旋转 |
| Text | 文本选择 | 分段扫描沿加长的竖杆向下移动 |
| Horizontal | 水平调整 | 方向信号从中心传向两侧 |
| Precision | 精确选择 | 四角收拢，锁定后变为青色 |
| Working | 后台运行 | 箭头旁的小型圆环独立旋转 |

每款均包含动态 `.ani`、静态 `.cur` 和首帧 `.svg`。两种 Windows 指针格式内置 32、40、48、56、64、80、96 和 128 像素八档尺寸。同一尺寸下，点击热点在动画各帧间保持固定。

## 从源码构建

直接安装不需要 Node.js。修改造型或动画时，在项目根目录使用 Node.js 和 npm 运行以下命令。

```sh
npm ci
npm run build
```

[build.cjs](build.cjs) 定义了几何形状、动画时序与点击热点。构建会覆盖 `cursors/` 内的七组指针文件和根目录的 `preview.gif`，不会更改系统设置。
