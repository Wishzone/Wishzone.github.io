---
layout: project
lang: zh-CN
title: "基于卫星参考的无线时间传递"
description: "从室外 GNSS 基准接入，经 FPGA SDR 双向无线时间传递，到室内及移动终端守时与输出。"
project_key: pwts
header:
  image: research/pwts-assembly.webp
permalink: /zh/portfolio/pwts/
---

## 系统目标

当室内接收不到卫星信号时，室内时钟与室外参考时钟能同步到什么程度？我搭建了无线链路两端的样机，经过四版硬件迭代来测试授时电路。端到端的实验目标是比较两端实际输出的秒脉冲（1PPS），使时间差的标准差低于 1 ns。

[主站台架实验](#pwts)比较了主站与实验室参考时钟的秒脉冲输出。[EFTF 实验](#eftf-2026)测量了室内视距链路上两台无线电节点之间的时间偏差。下一步是测量参考信号中断和恢复期间终端的物理秒脉冲输出。

## 从参考时标到终端输出 {#signal-path}

<ol class="timing-path" aria-label="端到端时频传递链路">
  <li><strong>室外主站 PTPS</strong><span>接入 GNSS 和网络改正</span></li>
  <li><strong>双向无线链路</strong><span>短突发帧与硬件时间戳</span></li>
  <li><strong>室内或移动终端 PTPC</strong><span>跟踪、守时与 1PPS 再生</span></li>
</ol>

主从站共用 Zynq UltraScale+、AD9361 和授时扩展板。主站用 ZED-F9T 接收卫星信号，FPGA 将粗计数与经自校准的进位链 TDC 细时间合成，捕获接收机的 1PPS 边沿。在处理器侧，接收机双频观测与北斗广域时间服务（WPT）的网络改正数用于精密单点定位（PPP）钟差解算，再与同历元的脉冲量化误差配对。样机目前用网络钟差的相对变化量做连续补偿，绝对 UTC 溯源还需独立标定固定偏差。

主站利用 GNSS 脉冲序列驯服无线电参考频率。FPGA 用同一个实时计数器记录发送和接收事件。输出秒脉冲时，FPGA 安排整数周期延迟，SY89297U 补偿周期内的余量。专用的 10 MHz 输出可以独立调节。

两站通过定制短突发帧完成一次请求和回复，帧载荷采用 π/2-BPSK。接收端先用相关检测确定粗到达位置，再在峰值附近估计分数采样偏移。FPGA 在实际收发事件上锁存时间戳，并用主站接收和实际发射时刻的中点作为回包时间戳。终端将这个中点与自己的发送、接收时间戳配对，估计相对主站的钟差。缩短往返交换间隔可以减小运动造成的双向传播时延差，高动态和多径场景下的表现仍需外场验证。

<div class="timing-signal-figure">
  {% include academic-photo.html photo=site.data.research_photos.timing_timestamp_layers language_key="zh" %}
</div>

终端通过连续的双向观测跟踪相对频差，用估计出的钟差调整秒脉冲输出。参考信号中断时，终端由本地振荡器守时，信号恢复后再继续跟踪。

[查看四版样机的开发历程 ↓](#development)
