---
layout: project
lang: zh-CN
title: "WMU · 无线 IMU 传感器"
description: "WTSIMU 多节点采集和 Hider 动作触发蓝牙交互共用的无线惯性传感器。"
project_key: wmu
header:
  image: research/compact-circuit-boards.webp
permalink: /zh/portfolio/wmu/
---

## 共用传感器硬件

我用 nRF54L15 微控制器和 LSM6DSV16X 六轴 IMU 搭建了 WMU，把低功耗蓝牙、加速度和角速度测量集成在一块小板上。同一套硬件支持两个实现。[WTSIMU](#wtsimu) 对齐并记录多个无线节点的数据，[Hider](#hider) 监听动作并触发蓝牙快捷键。
