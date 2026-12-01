# 魏仕荣学术主页

Jekyll 站点，展示无线时间同步、网络化感知与边缘推理方向的研究项目。英文默认入口为 `/`，中文入口为 `/zh/`。项目详情使用相同的项目标识，例如 `/portfolio/pwts/` 和 `/zh/portfolio/pwts/`。

## 更新内容

- 修改首页简介和界面文字时，编辑 [学术主页词条](_data/academic.yml) 中的 `en` 和 `zh`。研究项目入口为 `/portfolio/` 和 `/zh/portfolio/`。
- 「关于我」的研究方向、教育经历、导师和学术交流维护在 [个人经历](_data/profile.yml)。港大暑期项目的证书取自 `/Data/Figure/HKU.png`。
- 修改项目摘要、进展或关键词时，编辑 [项目资料](_data/projects.yml) 对应项目的两种语言。
- 修改项目正文时，对照编辑 `_portfolio/<slug>.md` 和 `_portfolio/zh/<slug>.md`，共用 `project_key`。
- 研究照片放在 `images/research/`，图片尺寸、替代文字和双语图注放在 [照片资料](_data/research_photos.yml)。项目资料中的 `photos` 决定详情页图集，首页重点项目通过 `cover` 选择封面。
- 亚纳秒无线连续时频溯源系统沿用 `pwts` 项目路径，四版样机的开发历程在 [开发历程资料](_data/pwts_development.yml)。主站实测位于项目页的 `#pwts`。WMU 的 WTSIMU、采集台架实测和 Hider 分别通过 `#wtsimu`、`#wtsimu-data`、`#hider` 定位。
- 首页成果摘要、`/publications/` 双语论文与荣誉页和时频项目的论文海报共用 [会议成果](_data/timing_research.yml)。海报 PDF 取自 `/Data/Figure/Poster.pdf` 的第 1、2 页，站内按会议提供单页版本。两组会议实验图、OFDM 导频相位示意图、方案图和三幅应用场景图（含通感融合）选自 `/Data/Figure/figure`，应用场景插图注明由 AI 生成；论文条目附带一键复制 BibTeX。
- 「论文与荣誉」的授权专利维护在 [专利条目](_data/patents.yml)，其中申请号、专利号和授权公告号分别记录。
- 两个项目的实测和 CSV 汇总共用 [实测数据](_data/measurements.yml)，页面文字在 [双语说明](_data/measurement_text.yml)。原测量页地址会跳转至对应项目。首页与论文与荣誉页共用 [荣誉条目](_data/honors.yml)。
- 主站 1PPS 对比同时提供采集序号、轮次内累计计时和实测时间差的逐点 CSV。2026-12-01 数据采用 `wpt.wishzone.top` 正在采集的轮次导出时最后 1800 个样本，图表及汇总均按这个固定窗口生成。
- 无线共钟测试的钟差图来自 `/Data/Figure/WRST.png`，网页保留原图内容并在时频溯源项目的台架验证中展示。
- 更新姓名或联系方式时，编辑 [站点配置](_config.yml) 的 `author`。页眉使用 `images/profile-icon.webp`，从 `images/profile.png` 缩小得到。教育经历和 CV 的资料需求见 [个人资料清单](PROFILE_CONTENT_CHECKLIST.md)。

新增项目时，在项目资料中添加一个 `slug`，再按现有项目创建两篇详情。两篇的 `permalink` 保持相同路径结构，由页眉自动生成语言切换链接。

PWTS 各版实物、WMU 板卡、门后装配图和 Hider 演示视频来自 `/Data/Figure` 中已命名的素材。站内照片使用去除拍摄元数据的 WebP 版本。WTSIMU 采集界面来自本地 WTSIMU 项目的 `test-results/phone-audit-20261018/phone-100hz-capturing.png`，裁去系统栏和设备标识。Hider 使用 `files/demos/hider-demo.mp4`，视频封面取自原片。

## 本地预览

```bash
bundle install
bundle exec jekyll serve
```

英文访问 `http://localhost:4000/`，中文访问 `http://localhost:4000/zh/`。GitHub Actions 在 `master` 推送时构建并发布 GitHub Pages。

## 致谢

网站沿用 [Academic Pages](https://github.com/academicpages/academicpages.github.io) 和 [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 的 Jekyll 基础结构。许可见 [LICENSE](LICENSE)。
