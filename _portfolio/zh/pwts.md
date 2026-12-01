---
layout: project
lang: zh-CN
title: "亚纳秒无线连续时频溯源系统"
description: "从室外 GNSS 基准接入，经 FPGA SDR 双向无线时间传递，到室内及移动终端守时与输出。"
project_key: pwts
header:
  image: research/pwts-assembly.webp
permalink: /zh/portfolio/pwts/
---

## 系统目标

分布式雷达、通感融合和室内定位需要不同节点共享可比较的时间基准。室外可通过 GNSS 获取时频参考，室内或移动终端则可能间歇失去卫星信号。我开发了一套共用硬件的主从站样机，研究如何将室外基准送到终端，并在参考中断和恢复时维持时间服务。研究目标是将终端的物理 1PPS 与主站比较，把时间差的标准差控制在 1 ns 以内。

<div class="research-photo-grid timing-scenarios timing-scenarios--three">
  {% include academic-photo.html photo=site.data.research_photos.timing_distributed_radar language_key="zh" %}
  {% include academic-photo.html photo=site.data.research_photos.timing_isac language_key="zh" %}
  {% include academic-photo.html photo=site.data.research_photos.timing_indoor_gnss language_key="zh" %}
</div>

## 从参考时标到终端输出 {#signal-path}

<ol class="timing-path" aria-label="端到端时频传递链路">
  <li><strong>室外主站 PTPS</strong><span>接入 GNSS 和网络改正</span></li>
  <li><strong>双向无线链路</strong><span>短突发帧与硬件时间戳</span></li>
  <li><strong>室内或移动终端 PTPC</strong><span>跟踪、守时与 1PPS 再生</span></li>
</ol>

主从站共用 Zynq UltraScale+、AD9361 和授时扩展板。主站用 ZED-F9T 接收卫星信号，FPGA 将粗计数与经自校准的进位链 TDC 细时间合成，捕获接收机的 1PPS 边沿。在处理器侧，接收机双频观测与北斗广域时间服务（WPT）的网络改正数用于精密单点定位（PPP）钟差解算，再与同历元的脉冲量化误差配对。样机目前用网络钟差的相对变化量做连续补偿，绝对 UTC 溯源还需独立标定固定偏差。

在主站，GNSS 脉冲测频用于驯服无线电参考频率，FPGA 的实时时钟（RTC）保持单调运行，为收发事件提供统一的计数坐标。输出端在整数时钟周期上安排秒脉冲，再由 SY89297U 补偿周期内的余量。专用 10 MHz 输出也可独立调节，使输出相位和频率的改正不打断无线电时钟和时间戳计数。

两站通过定制短突发帧完成一次请求和回复，帧载荷采用 π/2-BPSK。接收端先用相关检测确定粗到达位置，再在峰值附近估计分数采样偏移。FPGA 在实际收发事件上锁存时间戳，并用主站接收和实际发射时刻的中点作为回包时间戳。终端将这个中点与自己的发送、接收时间戳配对，估计相对主站的钟差。缩短往返交换间隔可以减小运动造成的双向传播时延差，高动态和多径场景下的表现仍需外场验证。

<div class="timing-signal-figure">
  {% include academic-photo.html photo=site.data.research_photos.timing_timestamp_layers language_key="zh" %}
</div>

终端用连续的双向观测跟踪相对频差，并将估计的钟差施加到物理脉冲输出。参考不可用时由本地时基守时，参考恢复后重新跟踪。端到端验证将分别测量无线时间戳解算误差、终端物理 1PPS 误差，以及中断与恢复期间的输出偏差。

[查看四版样机的开发历程 ↓](#development)
