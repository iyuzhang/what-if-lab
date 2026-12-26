# 001　借一天光 · Borrowed Daylight

[← 奇想实验室](../../README.md)　/　[看影片](https://iyuzhang.github.io/what-if-lab/#film)　/　[动手做](BUILD.md)　/　[English build guide](BUILD.en.md)

一扇窗每天都在放一部电影，主角是桌上那块缓慢移动的影子。如果能预先决定影子的形状，能不能让它演一段故事？

我想让鲸鱼在上午跃出海面，在正午悬在空中，在下午落回海里。如果当天中午恰好有一朵云，观众就会错过鲸鱼跃得最高的那一刻。

[![窗边的相框与同一时刻放大的描图纸。示意画面，亮度未标定。](media/poster.jpg)](https://iyuzhang.github.io/what-if-lab/#film)

**目前做到哪儿了**　有一部 52.75 秒的无声 3D 动画、一份可打印小样和一组几何检验。还没有实物照片、印刷透光率测量或户外放映记录。金线标示光路，亮度经过调整。

## 先看一遍

| 片中时间 | 观察什么 |
| --- | --- |
| 00:08.5 | 窗影和鲸鱼一起变化 |
| 00:19 | 两张透明片和一张描图纸如何叠放 |
| 00:25.5 | 为什么鲸背上的一点只在中午亮起 |
| 00:33.5 | 三幅画的交界处会发生什么 |
| 00:44 | 云遮住太阳后，图案会不会留在纸上 |

[下载完整 MP4](https://raw.githubusercontent.com/iyuzhang/what-if-lab/main/ideas/001-solar-cinema/media/solar-cinema.mp4) · [旋转相框、拖动太阳、遮光](https://iyuzhang.github.io/what-if-lab/ideas/001-solar-cinema/lab/window.html) · [切换六个观察位置](https://iyuzhang.github.io/what-if-lab/ideas/001-solar-cinema/lab/viewpoints.html)

## 把时间印在两张片上

![拆开后的三层，A 编码片朝窗，B 取景片居中，描图纸靠近观众。](media/layers.jpg)

把每幅画切成 44 列。取三幅画的第一列，并排印在 A 片上，再印三幅画的第二列，直到排完。每组三小列共宽 3.6 mm。B 片在每组中央只留一道宽 0.6 mm 的透明细缝。

盯住纸上的一点，沿着光线穿过 B 片，往回找 3 mm。早上可能遇到 A 片上的黑墨，中午却恰好对着透明区。把整幅画的每一点都按这个办法排好，就能把三个时刻印在同一张片上。

```text
窗外阳光  →  A 编码片  →  3 mm 间距  →  B 取景片  →  紧贴的描图纸  →  观众
```

沿左右方向改变平行光的入射角。设光线相对板面法线的横向角度为 θ，遮光层间距为 g。由 B 往 A 看，横向偏移为 **x = g × tan(θ)**。

| 当地真太阳时 | 相对法线的横向角度 | 偏移 | 看到的画面 |
| --- | ---: | ---: | --- |
| 10:33 | −21.8° | −1.2 mm | ① 跃出水面 |
| 12:00 | 0° | 0 mm | ② 腾空 |
| 13:27 | +21.8° | +1.2 mm | ③ 入水 |

这些是三个帧中心。太阳扫过两格交界时，两幅画会短暂混合。影片设定为北纬 55° 的春分，窗户朝正南，面板法线对准正午太阳。当地真太阳时和手机显示的时间可能不同。其他日期、地点和朝向需要重新校准。

**看哪儿？** 看紧贴 B 片的描图纸。它把光散向多个方向，所以室内左侧和右侧的观众能看见同一个姿势。桌上的阴影只是日照方向的参照。普通描图纸不会保存上一帧。实际可视范围和亮度要等选定材料后测量。

<details>
<summary>同一时刻的六个视角</summary>

![正面与左右斜看是同一帧，绕到窗边往回看可见交织的胶片图案。](media/viewpoints.png)

</details>

## 怎么判断它能不能做出来

[数字检验](kit/check.py) 从 [A4 打印稿](kit/whale-a4.pdf) 光栅化后的实际图案入手。程序沿 B 片每道细缝采样，再按入射角找到 A 上的对应位置，最后才和[三幅原画](kit/whale.txt)逐点比对。以缝内平均透过率超过一半为亮点，每组三幅画共核对 44 × 72 × 3 = 9,504 个格点。

| 条件 | 第 1、2、3 帧各有多少格与原画不符 |
| --- | --- |
| 3 mm 间距，三个方向的平行光 | 0、0、0 |
| 3 mm 间距，点光源距板 1.5 m，左右各移动 60 cm | 0、0、0 |
| **反例**　间距归零，只改变平行光方向 | **458、0、484** |

在 300 和 600 dpi 两次数字光栅化中结果一致。间距归零后，三次都读到中间那幅画。这个对照解释了垫条的用途。手动抽动一张片能换帧，仍不能证明固定装置在日光下可读。

要复算，安装 Python 3 和 Poppler 的 `pdftoppm`，在仓库根目录运行以下命令。打印和看影片都不需要安装它们。

```sh
python3 ideas/001-solar-cinema/kit/check.py
```

**下一步**　做一张小样，固定相机、锁定曝光，移动点光源，检查数字能否按顺序读出。如果黑墨漏光、胶片翘曲或环境散射使三幅画分不开，就先解决这一步。[材料、操作顺序与排错 →](BUILD.md)

## 想让不同季节播放不同的片子

设想一座候车厅。夏至的阳光放映鲸跃，春秋分换成鹤迁，冬至只看见梅花盛开。日落后，若另装一张感光纸并校准曝光，还可以尝试留下当天的累计光照。连续几天的记录，可能变成一本由天气决定画面的书。

[看 22 秒概念短片](https://iyuzhang.github.io/what-if-lab/ideas/001-solar-cinema/media/seasonal-study.mp4) · [打开进阶制版间](https://iyuzhang.github.io/what-if-lab/ideas/001-solar-cinema/lab/seasons.html)

这个版本每条片道 11 帧，三条片道共用一对间距 **2.20 mm** 的精细掩膜，B 孔宽 0.14 mm。它与上面的家用三帧版分开打样。网页里可以导入本地视频、切换季节、试错位和导出 SVG。天气回放使用 [NOAA SURFRAD 的 Bondville 数据](https://erddap.gml.noaa.gov/erddap/tabledap/radiation_surfrad_bon_minute.html)中 2024 年 3 月 15、17、19、20、25 日通过质控的直射分量。蓝色显影是数值示意。春分和秋分在此模型中共用一条片道。普通描图纸不能代替感光材料。

## 创作文件与来路

- [可编辑 Blender 场景](scene/solar-window.blend) 内含两张贴图、三台相机和 252 帧窗边日照。用 Blender 4.5 的渲染模式查看。太阳和纸面偏移已同步写入关键帧，修改板间距时要同时修改材质。成片的字幕、辅助线和独立的微距剖面不在这个文件里。
- 三个 `lab/` 网页下载后都可离线打开。立体相框使用 [Three.js](https://threejs.org/)，许可声明保留在页面内。
- [太阳位置计算](https://gml.noaa.gov/grad/solcalc/solareqns.PDF)用于区分真太阳时与钟表时间。[Shadow Art](https://graphics.stanford.edu/~niloy/research/shadowArt/shadowArt_sigA_09.html) 和 [Gnomon](https://www.zintaglio.com/gnomon.html) 是理解多方向投影和日照艺术的好参照。这里探索怎样让人自己制版、在窗边放映和检验效果，不主张首创这些光学原理。
