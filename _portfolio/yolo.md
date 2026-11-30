---
layout: project
lang: en
title: "YOLO · Object Detection for Edge Deployment"
description: "An object detection workflow covering data validation, training, ONNX export, and RKNN conversion."
project_key: yolo
permalink: /portfolio/yolo/
---

## Project question

How can an object detector move from annotated data to a reproducible build for an edge device? This project connects dataset preparation, model training, checkpoint recovery, ONNX export, and RKNN conversion.

## System implementation

- Developed data preparation and review tools for annotation checks, dataset splits, and visual inspection.
- Organized YOLO26 training and checkpoint recovery with separate configurations and artifacts for each dataset.
- Exercised GPU training on a small dataset, ONNX export, and an RKNN INT8 build.

## Experimental status

Small-scale training and export have been verified. Full-dataset training and end-to-end performance on the target device are still to be evaluated.
