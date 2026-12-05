---
layout: project
lang: en
title: "Wireless time transfer with a satellite reference"
description: "A shared FPGA SDR platform for outdoor reference acquisition, two-way wireless time transfer, and timing regeneration at indoor and mobile terminals."
project_key: pwts
header:
  image: research/pwts-assembly.webp
permalink: /portfolio/pwts/
---

## Research objective

How closely can an indoor clock follow an outdoor reference when satellite signals do not reach the receiver? I built both ends of the radio link and tested the timing hardware through four board revisions. My end-to-end target is a standard deviation below 1 ns for the time difference between the two physical one-pulse-per-second (1PPS) outputs.

The [station bench test](#pwts) compares the outdoor station’s pulse output with a lab reference. The [EFTF experiment](#eftf-2026) measures the time offset between two radios on an indoor line-of-sight link. Measuring the terminal’s physical output through a loss and recovery of the reference is the next step.

## From the reference timescale to the terminal output {#signal-path}

<ol class="timing-path" aria-label="End-to-end time and frequency transfer">
  <li><strong>Outdoor station · PTPS</strong><span>GNSS and network corrections</span></li>
  <li><strong>Two-way radio link</strong><span>Short bursts and hardware timestamps</span></li>
  <li><strong>Indoor or mobile terminal · PTPC</strong><span>Tracking, holdover, and 1PPS regeneration</span></li>
</ol>

Both roles use a Zynq UltraScale+, an AD9361 radio, and the same timing expansion board. At the reference station, the FPGA combines a coarse counter with a self-calibrated carry-chain time-to-digital converter to capture the ZED-F9T receiver's 1PPS edge. The processor combines dual-frequency observations with BeiDou Wide-Area Precise Timing (WPT) network products to estimate clock bias using precise point positioning (PPP). It pairs the estimate with the pulse quantization correction for the same epoch. The prototype uses relative changes in the estimated bias for continuous correction. Absolute UTC traceability still requires independent calibration of fixed delays.

The station uses the GNSS pulse sequence to discipline the radio reference frequency. An FPGA real-time counter timestamps both transmit and receive events. The FPGA schedules the pulse output in whole clock cycles and a SY89297U adds the fractional delay. The dedicated 10 MHz output has a separate adjustment.

The radios complete a request and reply using short bursts with a π/2-BPSK payload. The receiver detects arrival by correlation and refines the estimate near the peak to fractional-sample resolution. The FPGA timestamps the actual transmit and receive events. The station returns the midpoint of its receive and actual transmit times. The terminal combines that midpoint with its own transmit and receive timestamps to estimate its offset from the station. A shorter exchange limits the effect of motion on forward and reverse delays. Tests under motion and multipath remain part of the evaluation.

<div class="timing-signal-figure">
  {% include academic-photo.html photo=site.data.research_photos.timing_timestamp_layers language_key="en" %}
</div>

Successive exchanges let the terminal track the relative frequency and adjust its pulse output. During an interruption the terminal relies on its local oscillator until it can track the reference again.

[See the four hardware revisions ↓](#development)
