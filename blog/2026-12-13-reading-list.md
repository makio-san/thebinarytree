---
title: Reading list for 13 December
date: 2026-12-13
summary: Four pieces from 12 and 13 December about what happens below the surface of familiar tools, from router firmware and printer drivers to a deep learning engine written for Perl.
---

Four pieces from the last two days, all about the layer people rarely look at. One is a long list of flaws in the Wi-Fi driver inside many home routers, one rebuilds deep learning for Perl, one shows how to find your way in a huge code library, and one brings an old printer back on a modern Mac.

## MediaTek mt_wifi AP driver: WPA2/WPA3 authentication bypass, SAE key recovery, pre-auth DoS, and more

*Mohammed al-Ramadany, on the oss-security mailing list, 12 December*

A researcher lists flaws in MediaTek's closed source [Wi-Fi](node:wifi) access point driver, which runs the whole login inside the kernel and ships in routers from GL.iNet, ASUS, Xiaomi, TP-Link and others. He shows how a device that does not know the password can join WPA2 and WPA3 networks, recover WPA3 session keys from a weak random number generator in about ten seconds, and reboot the router with a few frames. His practical advice is to move to OpenWrt and its open source driver, which runs on [Linux](node:linux). [Read it on Openwall](https://www.openwall.com/lists/oss-security/2026/12/12/5)

## Living Perl: From a Python Bridge to a Native GPU Deep Learning Framework (AI::Telar)

*Marcontk, on Medium, 13 December*

A scientist who works in [Perl](node:perl) tells how he first sent tensors to [TensorFlow](node:tensorflow) through a Python bridge, then tried MXNet, and finally wrote his own framework. AI::Telar began as a network to clean up satellite radar images and now has automatic differentiation and the same code running on [Metal](node:metal), [CUDA](node:cuda) or the plain processor, with no Python at all. [Read it on Medium](https://medium.com/@marcontk/living-perl-from-a-python-bridge-to-a-native-gpu-deep-learning-framework-ai-telar-61231f7b6b81)

## How to Understand a Large Codebase

*Donald Raab, on Medium, 13 December*

The author of a book on the Eclipse Collections library for [Java](node:java) explains how he tames an interface with a very large number of methods: sort them into groups of no more than about nine, draw them as a mind map, and mark each method with a category annotation that an editor such as [IntelliJ IDEA](node:intellij-idea) could one day group by. [Read it on Medium](https://donraab.medium.com/how-to-understand-a-large-codebase-e03e6c7619eb)

## Canon never made a Mac driver for my printer. So I asked AI to make one work.

*Rajkumar Radhakrishnan, on Medium, 13 December*

![A Canon LBP2900 laser printer on a desk](https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Canon_LBP2900.JPG/960px-Canon_LBP2900.JPG "Photo: Ho Tuan Kiet, CC BY-SA 3.0, via Wikimedia Commons")

A short, honest account of getting a Canon laser printer with no [macOS](node:macos) driver to print from an Apple silicon laptop. The AI assistant did not write a driver from nothing: it took captdriver, an open source Linux driver built by people who worked out Canon's private protocol, rebuilt it for the Mac's printing system and fixed a stuck status check by reading the logs. [Read it on Medium](https://medium.com/@rrk.iitm/canon-never-made-a-mac-driver-for-my-printer-so-i-asked-ai-to-make-one-work-bbfa4c5284eb)
