---
layout: project
lang: en
title: "MSSP · Client–Server Speculative Decoding"
description: "A SpecEdge-based prototype for exploring distributed speculative decoding and evaluation."
project_key: mssp
permalink: /portfolio/mssp/
---

## Research question

How should draft generation and verification be scheduled across a client and server when network and compute resources vary? MSSP uses the SpecEdge project as its starting point to examine how candidate-tree construction and scheduling affect inference latency and throughput.

## System implementation

- Extended candidate-tree and sampling-quality controls in the existing speculative decoding framework to explore adaptation across workloads.
- Organized client and server configurations, request scheduling, and inference logs for comparison across runs.
- Built an interactive client and baseline evaluation scripts for single-request and multi-client experiments.

## Experimental status

The system is a research prototype. Evaluation focuses on comparisons under matched workloads and network conditions. The original SpecEdge work is credited to its authors.
