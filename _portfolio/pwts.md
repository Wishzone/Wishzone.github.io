---
layout: project
lang: en
title: "PWTS · Wireless Time Synchronization"
description: "A bidirectional FPGA SDR testbed for wireless time transfer, hardware timestamps, and clock discipline."
project_key: pwts
header:
  image: research/pwts-dual-node.webp
permalink: /portfolio/pwts/
---

## Research question

How can two radios keep a common timebase when packet arrival, hardware delays, and oscillator drift all affect the measured timing offset? PWTS studies this question using a two-node prototype built around Zynq UltraScale+ and AD9361 software-defined radios.

## System implementation

- Implemented FPGA transmit triggers, receive-event capture, and hardware timestamping.
- Combined whole-clock counts with fractional-cycle arrival-time estimates and used the resulting measurements for bidirectional time transfer.
- Built a test workflow that records timing estimates, clock-control state, and physical 1PPS output measured with an SR620 time-interval counter.

## Measurement workflow

An oscilloscope is used for signal checks during board bring-up. For timing runs, the SR620 measures the time interval between the two physical 1PPS signals at its inputs. Each run records the signal connections, trigger settings, and firmware version. Board logs and instrument samples can then be compared around a reference interruption, a clock correction, or a timing step.

## Experimental status

The dual-board prototype supports end-to-end timing experiments. The measurements track relative output stability under shared test conditions. Experiments across different radio links, independent replication, and traceable absolute time alignment remain part of the evaluation.

The same hardware also supports [GNSS-disciplined timing]({{ '/portfolio/gnss-timing/' | relative_url }}), with separate control of the radio reference and dedicated timing outputs.
