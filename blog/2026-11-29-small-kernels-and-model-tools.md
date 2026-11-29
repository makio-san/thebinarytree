---
title: Small kernels and model tools
date: 2026-11-29
summary: Since 28 November the tree grew from 1,140 to 1,175 nodes, with real time kernels for small devices, the tools around machine learning models, and new data stores.
---

Since the last post, on 28 November, 35 nodes have reached the tree, and it now has 1,175 across 20 lineages. Nothing was removed. Most of the new nodes fall into three groups: kernels for small machines, the software around machine learning models, and places to keep data.

## Kernels for small machines

Operating systems gained the most. Three are real time systems for embedded hardware. [VxWorks](node:vxworks) came out of Wind River Systems in 1987 and runs equipment in aerospace, medicine and cars. [FreeRTOS](node:freertos), written by Richard Barry around 2003, has been looked after by Amazon Web Services since 2017. [Zephyr](node:zephyr) was released by the Linux Foundation and Wind River on 26 July 2016. The boards they run on arrived too: the [BeagleBoard](node:beagleboard) of July 2008 and the [ESP32](node:esp32), a Wi-Fi microcontroller from September 2016.

Older systems filled in the history. [THE Multiprogramming System](node:the-multiprogramming-system), led by Edsger Dijkstra in Eindhoven, was built in layers that depend only on the ones below. [TOPS-20](node:tops-20) shipped in 1976 and began as TENEX at BBN. [GNU Hurd](node:gnu-hurd) has been in development since 1990. [Inferno](node:inferno) took Plan 9 ideas to more devices in 1996, and [RISC OS](node:risc-os) ran Acorn's ARM machines from 1987. Newer ones are [ChromeOS](node:chromeos), first on Chromebooks in June 2011, and [KaiOS](node:kaios), a 2017 fork of Firefox OS for keypad phones. [Linux Namespaces](node:linux-namespaces) date from kernel 2.4.19 in 2002 and are half of what containers are built on.

## Around the models

[Theano](node:theano) started at the Montreal Institute for Learning Algorithms in 2007 and stopped major development in 2017. [Caffe](node:caffe) was released from Berkeley in December 2013. [Keras](node:keras) followed on 27 March 2015 and now runs on JAX, TensorFlow or PyTorch. [ONNX](node:onnx) lets a model trained in one framework run in another. On the language model side, [GPT-3](node:gpt-3) was described in May 2020, [LangChain](node:langchain) launched in October 2022, and [llama.cpp](node:llama-cpp) appeared on 10 March 2023 to run models on ordinary hardware.

## Places to keep data

[RocksDB](node:rocksdb) forked LevelDB at Facebook in 2012. [Snowflake](node:snowflake) was founded the same year and came out of stealth in October 2014. [Apache Iceberg](node:apache-iceberg) began at Netflix in 2017, and [Apache Flink](node:apache-flink) grew out of a Berlin research project. Two ideas underneath them arrived as well: the [Bloom Filter](node:bloom-filter) from 1970 and [Consistent Hashing](node:consistent-hashing) from 1997, on which Akamai was founded.

## The rest

- The [Euclidean Algorithm](node:euclidean-algorithm), described by Euclid around 300 BC and still in common use.
- [OpenMP](node:openmp), first published for Fortran in October 1997.
- [Apache Maven](node:apache-maven), 1.0 in July 2004, and [Gradle](node:gradle), April 2008.
- The [Python Package Index](node:pypi), launched in 2003, and [ESLint](node:eslint), from June 2013.
- [GNU Guix](node:gnu-guix), [RDRAND](node:rdrand) and [Microsoft HoloLens](node:hololens).
