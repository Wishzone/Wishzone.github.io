---
layout: project
lang: en
title: "Hider · Low-Power Motion Sensing"
description: "A low-power motion sensing and BLE HID device built around the nRF54L15."
project_key: hider
permalink: /portfolio/hider/
---

## Project question

Can an inertial device stay in a low-power state and still recognize a gesture in time to trigger a Bluetooth shortcut? Hider brings motion sensing, BLE HID interaction, and device provisioning together on a custom nRF54L15 and LSM6DSV16X board.

## System implementation

- Developed the board firmware with Nordic Connect SDK and Zephyr, including IMU control, motion detection, power-state transitions, and BLE HID.
- Connected the device provisioning workflow to a browser interface and FastAPI service, with tools for device registration and maintenance.
- Used hardware tests and logs to exercise board functions and support repeatable validation.

## Motion-trigger workflow

A low-power IMU mode monitors for movement. The hardware interrupt wakes the firmware and starts higher-rate sampling to confirm the gesture. After a confirmed action is sent over BLE HID, the device returns to low-power monitoring. The evaluation focuses on trigger latency, false activations, and current consumption across these states.

## Development status

Firmware and provisioning workflows have working implementations. Device security configuration and production workflows are still being evaluated.
