---
layout: project
lang: en
title: "WTSIMU · Synchronized Inertial Sensing"
description: "A wireless multi-node inertial sensing system with BLE acquisition and a cross-platform host application."
project_key: wtsimu
permalink: /portfolio/wtsimu/
---

## Research question

How can a gateway collect inertial data from multiple wireless nodes and organize the streams on a common timeline? WTSIMU uses an nRF54L15 and LSM6DSV16X, with shared firmware for gateway and sensor roles. The design targets up to seven sensor nodes per gateway.

## System implementation

- Implemented IMU sampling, timestamping, FIFO reads, BLE transport, and multi-node session handling in firmware.
- Developed a companion service and Flutter application for device connection, live traces, data-quality summaries, and raw-frame and CSV capture.
- Added automated checks for protocol parsing, firmware behavior, and the host-side data path.

## Experimental status

Bench experiments with one gateway and two sensor nodes exercised synchronized capture, live mobile monitoring, and recording to disk. The test workflow checks raw frames, CSV exports, and session close-out records against each other. It tracks sample retention and continuous acquisition separately so pauses and session boundaries stay visible.

Further work covers longer runs, synchronization against an independent timing reference, and acceptance tests for latency, power consumption, power-loss recovery, and firmware updates.
