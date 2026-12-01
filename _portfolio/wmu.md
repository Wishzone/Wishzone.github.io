---
layout: project
lang: en
title: "WMU · Wireless IMU Sensor"
description: "A shared wireless inertial sensor board used for WTSIMU data acquisition and Hider motion-triggered Bluetooth interaction."
project_key: wmu
header:
  image: research/compact-circuit-boards.webp
permalink: /portfolio/wmu/
---

## Shared sensor hardware

I built WMU around an nRF54L15 microcontroller and an LSM6DSV16X six-axis IMU. The compact board pairs Bluetooth Low Energy with acceleration and angular-rate sensing. The two implementations use the same hardware for different tasks. [WTSIMU](#wtsimu) synchronizes and records data from multiple nodes. [Hider](#hider) monitors motion and sends a Bluetooth shortcut after detecting an action.
