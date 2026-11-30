# Wishzone 学术主页

Jekyll 站点，展示无线时间同步、网络化感知与边缘推理方向的研究项目。英文默认入口为 `/`，中文入口为 `/zh/`。项目详情使用相同的项目标识，例如 `/portfolio/pwts/` 和 `/zh/portfolio/pwts/`。

## 更新内容

- 修改首页简介、研究方向和界面文字时，编辑 [学术主页词条](_data/academic.yml) 中的 `en` 和 `zh`。
- 修改项目摘要、进展或关键词时，编辑 [项目资料](_data/projects.yml) 对应项目的两种语言。
- 修改项目正文时，对照编辑 `_portfolio/<slug>.md` 和 `_portfolio/zh/<slug>.md`，共用 `project_key`。
- 研究照片放在 `images/research/`，图片尺寸、替代文字和双语图注放在 [照片资料](_data/research_photos.yml)。项目资料中的 `photos` 决定详情页图集，首页重点项目使用其中第一张作为封面。
- 修改测试数据时，编辑 [实测汇总](_data/measurements.yml) 和 [双语说明](_data/measurement_text.yml)。页面及 CSV 下载共用同一份汇总，图表在 `images/measurements/`。
- 更新姓名、头像和联系信息时，编辑 [站点配置](_config.yml) 的 `author`。公开论文、教育经历和 CV 的资料需求见 [个人资料清单](PROFILE_CONTENT_CHECKLIST.md)。

新增项目时，在项目资料中添加一个 `slug`，再按现有项目创建两篇详情。两篇的 `permalink` 保持相同路径结构，由页眉自动生成语言切换链接。

本轮照片来自用户提供的实物照片目录。双节点、单节点、台架、上电调试和圆形原型分别取自 `IMG_2157.jpeg`、`IMG_2158.jpeg`、`IMG_1688.JPG`、`IMG_0813.jpeg` 和 `IMG_1670.jpeg`。站内使用去除拍摄元数据的 WebP 版本。

## 本地预览

```bash
bundle install
bundle exec jekyll serve
```

英文访问 `http://localhost:4000/`，中文访问 `http://localhost:4000/zh/`。GitHub Actions 在 `master` 推送时构建并发布 GitHub Pages。

## 致谢

网站沿用 [Academic Pages](https://github.com/academicpages/academicpages.github.io) 和 [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 的 Jekyll 基础结构。许可见 [LICENSE](LICENSE)。
