---
layout: project
lang: zh-CN
title: "YOLO"
description: "目标检测模型训练与 RKNN 部署流程。"
project_key: yolo
permalink: /zh/portfolio/yolo/
---

## 项目概述

这个项目围绕目标检测模型从数据到边缘设备的转换流程展开。训练管线支持不同数据集配置，并将模型训练、检查点恢复、ONNX 导出和 RKNN 转换串联起来。

## 研究与实现

- 编写数据准备与审查工具，完成标注检查、训练集划分和可视化复核。
- 组织 YOLO26 训练流程及断点续训，区分不同数据集的模型与输出。
- 验证 GPU 小样本训练、ONNX 导出与 RKNN INT8 构建，为后续设备部署做准备。

## 当前进展

训练与模型导出流程已经完成小样本验证；完整数据集训练和目标设备上的端到端效果仍需继续评估。
