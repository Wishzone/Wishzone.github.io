---
layout: project
lang: en
title: "GNSS-Disciplined Timing · PWTS Platform"
description: "A GNSS timing receiver and FPGA measurement chain that disciplines the radio reference and generates physical timing and frequency outputs."
project_key: gnss-timing
permalink: /portfolio/gnss-timing/
header:
  image: research/pwts-assembly.webp
---

## Research question

How can a receiver's GNSS timing observations serve both a software-defined radio timebase and dedicated timing outputs? This work extends the [PWTS radio platform]({{ '/portfolio/pwts/' | relative_url }}) with an FPGA capture path, separate frequency and phase controls, and an external measurement workflow.

## From satellite timing to clock control

1. **Capture a physical edge.** The ZED-F9T supplies a one-pulse-per-second signal on the GPS time grid. A calibrated, multi-chain FPGA time-to-digital converter timestamps the edge. Firmware pairs that capture with the receiver's timing message and its quantization error, qErr, for the same pulse.
2. **Discipline the radio reference.** Cycle counts across the GNSS pulses and the matching qErr terms provide a fractional frequency estimate. The controller trims the LMK synthesizer's 40 MHz output, which feeds the AD9361 and the FPGA timebase.
3. **Apply a separate UTC correction.** Dual-frequency observations and network satellite orbit and clock corrections support a local precise point positioning (PPP) clock solution. Qualified network estimates drive the dedicated output controls. When an estimate becomes stale or loses quality, the controller records a hold state and waits for qualified observations to resume.

## Physical outputs

- **40 MHz radio reference.** The disciplined reference drives the radio and the monotonic FPGA timebase used for wireless timestamps.
- **1PPS timing output.** An independent phase-control path and a programmable delay stage align the delivered pulse while the radio timebase continues to run.
- **10 MHz frequency output.** A separate tuning path uses the rate of change of qualified network clock estimates to steer the output frequency toward the UTC timescale.

## Bench validation

The evaluation records the GNSS-based frequency residual separately from the physical SR620 measurement. The clock model is assessed using the input-pulse fits and applied tuning commands. The output measurement compares the generated 1PPS against a GNSS reference pulse. Those bench results characterize relative timing with the reference and cable delays in the measurement path. Absolute UTC traceability requires independent reference and path calibration.
