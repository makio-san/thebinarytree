---
title: Reading list for 29 December
date: 2026-12-29
summary: Six pieces from 22 to 28 December on a singing minicomputer, the pioneer of Chinese character input, and new hardware and model designs trying to outgrow modern transformers.
---

Six pieces from the last week. They span a 1961 music compiler on a restored minicomputer, a tribute to the inventor of the Cangjie input method who died on Christmas Day, three looks at post-transformer AI architectures and low-power chips, and a year-end reflection from a DeepSeek kernel engineer.

## Celebrating 20 years of PDP-1 Holiday Singalongs

*Wes Fenlon, on the Computer History Museum blog, 25 December*

![The restored DEC PDP-1 minicomputer in the Demo Lab at the Computer History Museum](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/DEC_PDP-1_Demo_Lab_at_Mountain_View%27s_Computer_History_Museum.jpg/960px-DEC_PDP-1_Demo_Lab_at_Mountain_View%27s_Computer_History_Museum.jpg "Photo: Alexey Komarov, CC BY-SA 4.0, via Wikimedia Commons")

In 1961, MIT student Peter Samson wrote the Harmony Compiler so the [PDP-1](node:pdp-1) could play polyphonic music from paper tape. Twenty years ago, Samson helped restore the museum's working machine using surviving tapes and a printout found in his basement, starting an annual holiday singalong. [Read it on computerhistory.org](https://computerhistory.org/blog/celebrating-20-years-of-pdp-1-holiday-singalongs/)

## He Brought Chinese Characters into Computing, and Led Me into the World of Open Source, Remembering Chu Bong-Foo

*Wan Leung Wong, on Medium, 26 December*

![Diagram showing how the Chinese characters for Cangjie input method break into QWERTY key codes](https://upload.wikimedia.org/wikipedia/commons/4/4a/%E5%80%89%E9%A0%A1%E8%BC%B8%E5%85%A5%E6%B3%95_%E6%8B%86%E7%A2%BC.jpg "Photo: Samwingkit, public domain, via Wikimedia Commons")

Chu Bong-Foo, who invented the Cangjie input method in 1976 and released its patent in 1982 so computers could handle Chinese characters on standard keyboards, died on 25 December at 89. The author traces how seeing Chinese on an [Apple II](node:apple-ii) and learning Cangjie opened a path into [Linux](node:linux) and open source software. [Read it on Medium](https://wanleung.medium.com/he-brought-chinese-characters-into-computing-and-led-me-into-the-world-of-open-source-ec529cabb1d4)

## AI's Next New Thing Could Be an Old Idea

*Matthew Hutson, on IEEE Spectrum, 22 December*

As long contexts push the quadratic cost of the [Transformer](node:transformer) to its limits, researchers are returning to recurrent designs like state-space models that scale linearly with sequence length. The piece traces the path from S4 and [Mamba](node:mamba) to hybrid models like Jamba and [Qwen](node:qwen) that pair linear layers with a small share of attention. [Read it on IEEE Spectrum](https://spectrum.ieee.org/recurrent-neural-network)

## Power-Hungry Data Centers Welcome Analog Chips in 2027

*Rahul Rao, on IEEE Spectrum, 26 December*

Moving model weights between memory and processors wastes most of a GPU's energy budget, a limit known as the von Neumann bottleneck. Chipmakers Mythic and EnCharge AI are pairing analog in-memory computation with digital control logic so future inference chips can run large language models at a fraction of the power. [Read it on IEEE Spectrum](https://spectrum.ieee.org/analog-ai-chips)

## Brain-Like Computing Is Coming to Consumers in 2027

*Dina Genkina, on IEEE Spectrum, 28 December*

Spiking neuromorphic chips compute only when a sensor detects change, cutting edge power draw enough for multi-year battery life in always-on devices. Companies like Innatera and BrainChip are now wrapping their hardware in [PyTorch](node:pytorch) and [TensorFlow](node:tensorflow) tooling so consumer gadgets can run local AI without the cloud. [Read it on IEEE Spectrum](https://spectrum.ieee.org/neuromorphic-gadgets)

## Inside the Mind of a DeepSeek Engineer

*Fred Gao, on Inside China, 28 December*

Fred Gao translates a year-end essay by DeepSeek kernel engineer Liu Shengyu, who spent 2026 hand-optimizing attention kernels while watching coding agents begin to automate his own craft. It is a candid look from inside a frontier lab at recursive self-improvement and why engineers keep building tools that may replace their jobs. [Read it on fredgao.com](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer)
