---
layout: project
lang: en
title: "Sub-Nanosecond System for Continuous Wireless Time and Frequency Traceability"
description: "A shared FPGA SDR platform for outdoor reference acquisition, two-way wireless time transfer, and timing regeneration at indoor and mobile terminals."
project_key: pwts
header:
  image: research/pwts-assembly.webp
permalink: /portfolio/pwts/
---

## Research objective

Distributed radar, integrated sensing and communications, and indoor positioning all need a common timebase across nodes. GNSS can provide a reference outdoors, while indoor and mobile terminals can lose satellite reception. I developed a prototype in which the reference station and the terminal use the same hardware. The project investigates how to deliver that reference over radio and maintain timing through interruptions and reacquisition. The target is a standard deviation below 1 ns for the time difference between the terminal's physical 1PPS and the reference station's output.

<div class="research-photo-grid timing-scenarios timing-scenarios--three">
  {% include academic-photo.html photo=site.data.research_photos.timing_distributed_radar language_key="en" %}
  {% include academic-photo.html photo=site.data.research_photos.timing_isac language_key="en" %}
  {% include academic-photo.html photo=site.data.research_photos.timing_indoor_gnss language_key="en" %}
</div>

## From the reference timescale to the terminal output {#signal-path}

<ol class="timing-path" aria-label="End-to-end time and frequency transfer">
  <li><strong>Outdoor station · PTPS</strong><span>GNSS and network corrections</span></li>
  <li><strong>Two-way radio link</strong><span>Short bursts and hardware timestamps</span></li>
  <li><strong>Indoor or mobile terminal · PTPC</strong><span>Tracking, holdover, and 1PPS regeneration</span></li>
</ol>

Both roles use a Zynq UltraScale+, an AD9361 radio, and the same timing expansion board. At the reference station, the FPGA combines a coarse counter with a self-calibrated carry-chain time-to-digital converter to capture the ZED-F9T receiver's 1PPS edge. The processor combines dual-frequency observations with BeiDou Wide-Area Precise Timing (WPT) network products to estimate clock bias using precise point positioning (PPP). It pairs the estimate with the pulse quantization correction for the same epoch. The prototype uses relative changes in the estimated bias for continuous correction. Absolute UTC traceability still requires independent calibration of fixed delays.

The station derives a frequency correction from the GNSS pulse sequence and uses it to discipline the radio reference. The FPGA real-time counter (RTC) advances monotonically and supplies a common time coordinate for transmit and receive events. For the physical pulse, the FPGA schedules the whole-cycle part of the correction and a SY89297U supplies the fractional delay. The dedicated 10 MHz output can be disciplined separately, so output corrections preserve the radio timebase.

The radios complete a request and reply using short bursts with a π/2-BPSK payload. The receiver detects arrival by correlation and refines the estimate near the peak to fractional-sample resolution. The FPGA timestamps the actual transmit and receive events. The station returns the midpoint of its receive and actual transmit times. The terminal combines that midpoint with its own transmit and receive timestamps to estimate its offset from the station. A shorter exchange limits the effect of motion on forward and reverse delays. Tests under motion and multipath remain part of the evaluation.

<div class="timing-signal-figure">
  {% include academic-photo.html photo=site.data.research_photos.timing_timestamp_layers language_key="en" %}
</div>

Successive exchanges let the terminal track relative frequency and apply the estimated time offset to its physical pulse output. The local oscillator provides holdover when the reference is unavailable, and the terminal resumes tracking after reacquisition. End-to-end tests will measure the wireless timestamp estimates, physical 1PPS error, and output behavior through interruptions and recovery.

[See the four hardware revisions ↓](#development)
