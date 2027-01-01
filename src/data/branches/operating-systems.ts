import type { ComputerDatum } from '../types'

/**
 * Operating systems, arranged by actual descent rather than by vendor.
 *
 * The two big trunks are Multics -> Unix (which forks into practically
 * everything running on a server or a phone today) and CP/M -> DOS -> Windows.
 * NeXTSTEP is where the Unix trunk quietly grows back into the desktop.
 */
export const operatingSystems: ComputerDatum = {
  id: 'operating-systems',
  name: 'Operating Systems',
  era: 'network',
  kind: 'group',
  summary:
    'Two trunks: Multics to Unix, and CP/M to Windows. Almost every system running today descends from one of them.',
  children: [
    {
      id: 'early-os',
      name: 'First Operating Systems',
      era: 'transistor',
      kind: 'group',
      summary: 'The idea of queueing work and keeping the machine busy.',
      children: [
        {
          id: 'gm-naa-io',
          name: 'GM-NAA I/O',
          year: 1956,
          era: 'transistor',
          kind: 'os',
          origin: 'USA',
          summary:
            'Written for the IBM 704, the first operating system to finish one job and load the next automatically.',
        },
        {
          id: 'ctss',
          name: 'CTSS',
          year: 1961,
          era: 'integrated',
          kind: 'os',
          origin: 'USA',
          summary:
            'The first usable time sharing system, at MIT. Several people using one machine at once started here, and so did the earliest form of email.',
        },
        {
          id: 'os-360',
          name: 'OS/360',
          year: 1966,
          era: 'integrated',
          kind: 'os',
          origin: 'USA',
          summary:
            'The operating system for System/360. Its delays and complexity made Fred Brooks write "The Mythical Man-Month".',
          children: [
            {
              id: 'mvs',
              name: 'MVS',
              year: 1974,
              era: 'micro',
              kind: 'os',
              origin: 'USA',
              summary:
                'Multiple Virtual Storage, IBM’s successor to OS/360 for the System/370, first released in 1974. It became the most used system on IBM mainframes, and by design its programs still run unchanged on z/OS, its descendant through OS/390.',
            },
          ],
        },
        {
          id: 'multics',
          name: 'Multics',
          year: 1969,
          era: 'integrated',
          kind: 'os',
          origin: 'USA',
          summary:
            'A very ambitious joint project of MIT, Bell Labs, and GE. It introduced virtual memory, a hierarchical file system, and dynamic linking, but stayed heavy.',
          facts: ['The first operating system written in a high level language', 'Protection rings'],
        },
        {
          id: 'the-multiprogramming-system',
          name: 'THE Multiprogramming System',
          year: 1965,
          era: 'integrated',
          kind: 'os',
          origin: 'Netherlands',
          summary:
            'A batch multiprogramming system built at the Technische Hogeschool Eindhoven by a team led by Edsger Dijkstra, described in 1965 and 1966 and published in 1968. It was built in layers that depend only on the ones below, and had an early form of software paged virtual memory.',
        },
      ],
    },
    {
      id: 'unix-line',
      name: 'The Unix Line',
      era: 'network',
      kind: 'group',
      summary: 'Simplicity and composition of small tools. The infrastructure of the next fifty years.',
      children: [
        {
          id: 'unix',
          name: 'Unix',
          year: 1969,
          era: 'network',
          kind: 'os',
          origin: 'USA',
          summary:
            'Ken Thompson and Dennis Ritchie wrote it on a spare PDP-7 after Bell Labs left Multics. Everything is a file, each tool does one thing, and pipes join them.',
          facts: ['Rewritten in C in 1973, making it portable', 'Pipes, a shell, a hierarchical file system'],
          children: [
            {
              id: 'x-window-system',
              name: 'X Window System',
              year: 1984,
              era: 'personal',
              kind: 'os',
              origin: 'USA',
              summary:
                "A network transparent windowing system from MIT's Project Athena, grown out of Stanford's W. The protocol has been at version 11 since September 1987, which is why most people call it X11.",
            },
            {
              id: 'gnu-screen',
              name: 'GNU Screen',
              year: 1987,
              era: 'network',
              kind: 'component',
              summary:
                'A terminal multiplexer by Oliver Laumann and Carsten Bormann, released in 1987. It runs several login sessions inside one terminal window and lets a user detach and reattach them, so a remote process keeps running after the connection drops.',
              children: [
                {
                  id: 'tmux',
                  name: 'tmux',
                  year: 2007,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'Nicholas Marriott’s terminal multiplexer, first released on 20 November 2007. It covers most of what GNU Screen does with its own keybindings, and it ships in the OpenBSD base system.',
                  children: [
                    {
                      id: 'ghostty',
                      name: 'Ghostty',
                      year: 2024,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'A GPU-accelerated, cross-platform terminal emulator written in Zig by Mitchell Hashimoto, with version 1.0 released on 26 December 2024. It pairs a shared libghostty core with native interfaces in Swift on macOS and GTK4 on Linux.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'research-unix-v6',
              name: 'Research Unix V6',
              year: 1975,
              era: 'network',
              kind: 'os',
              origin: 'USA',
              summary:
                'The first release to spread outside Bell Labs. Universities got it with source and taught from it.',
              children: [
                {
                  id: 'bourne-shell',
                  name: 'Bourne Shell',
                  year: 1979,
                  era: 'network',
                  kind: 'language',
                  origin: 'USA',
                  summary:
                    'Stephen Bourne’s replacement for the Thompson shell, begun at Bell Labs in 1976 and shipped as the default shell of Version 7 Unix. POSIX sh syntax comes from it, and /bin/sh still points to it or a compatible shell.',
                  children: [
                    {
                      id: 'bash',
                      name: 'Bash',
                      year: 1989,
                      era: 'network',
                      kind: 'language',
                      origin: 'USA',
                      summary:
                        'Brian Fox’s free replacement for the Bourne shell, written for the GNU Project in 1989. Its syntax is a superset of the Bourne shell’s, and it is the default login shell of many Linux distributions.',
                    },
                    {
                      id: 'zsh',
                      name: 'Z Shell',
                      year: 1990,
                      era: 'network',
                      kind: 'language',
                      origin: 'USA',
                      summary:
                        'A Unix shell that keeps most of the Bourne shell’s syntax and adds features from ksh and tcsh, such as programmable completion and extended globbing. Paul Falstad wrote it in 1990 as a student at Princeton, and it is now the default interactive shell of macOS.',
                    },
                  ],
                },
                {
                  id: 'bsd',
                  name: 'BSD',
                  year: 1977,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary:
                    'Berkeley’s Unix distribution. vi, the C shell, and most importantly the TCP/IP stack came from here.',
                  children: [
                    {
                      id: 'bsd-4-2',
                      name: '4.2BSD',
                      year: 1983,
                      era: 'network',
                      kind: 'os',
                      origin: 'USA',
                      summary:
                        'The socket interface and TCP/IP. The software side of the internet largely spread with this release.',
                      children: [
                        {
                          id: 'freebsd',
                          name: 'FreeBSD',
                          year: 1993,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'The open source BSD known for stability and network throughput. Netflix serves its content from it.',
                          children: [
                            {
                              id: 'dragonfly-bsd',
                              name: 'DragonFly BSD',
                              year: 2003,
                              era: 'modern',
                              kind: 'os',
                              summary:
                                'Matthew Dillon’s fork of FreeBSD 4.8, announced on 16 July 2003 because he expected FreeBSD 5’s approach to threading and multiprocessing to perform poorly. The two projects still share bug fixes and drivers. Version 1.0 came out on 12 July 2004.',
                            },
                          ],
                        },
                        {
                          id: 'netbsd',
                          name: 'NetBSD',
                          year: 1993,
                          era: 'modern',
                          kind: 'os',
                          summary: 'The branch that focuses on portability, and runs on a great many architectures.',
                        },
                        {
                          id: 'openbsd',
                          name: 'OpenBSD',
                          year: 1996,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'The branch that puts security and code cleanliness first. OpenSSH came out of this project.',
                        },
                      ],
                    },
                    {
                      id: 'sunos',
                      name: 'SunOS',
                      year: 1982,
                      era: 'network',
                      kind: 'os',
                      origin: 'USA',
                      summary: 'The BSD based system on Sun workstations, and the birthplace of NFS.',
                      children: [
                        {
                          id: 'solaris',
                          name: 'Solaris',
                          year: 1992,
                          era: 'modern',
                          kind: 'os',
                          origin: 'USA',
                          summary:
                            'Sun’s move to a System V base. ZFS, DTrace, and container-like zones came from here.',
                          children: [
                            {
                              id: 'illumos',
                              name: 'illumos',
                              year: 2010,
                              era: 'modern',
                              kind: 'os',
                              summary:
                                'The open source continuation of OpenSolaris, developed since 2010 after Oracle discontinued it. Its kernel, drivers and libraries are the base for several distributions, much as the Linux kernel is for Linux distributions.',
                            },
                            {
                              id: 'zfs',
                              name: 'ZFS',
                              year: 2005,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'A file system and volume manager in one, designed at Sun by a team led by Jeff Bonwick, Bill Moore and Matthew Ahrens. It was published as open source with OpenSolaris in 2005, reached Solaris 10 in 2006, and lives on as OpenZFS.',
                              children: [
                                {
                                  id: 'btrfs',
                                  name: 'Btrfs',
                                  year: 2007,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'A copy-on-write file system and volume manager in one, created by Chris Mason in 2007 to give Linux pooling, snapshots and integrity checking. Its on-disk format was declared stable in Linux 3.13 in November 2013.',
                                  children: [
                                    {
                                      id: 'bcachefs',
                                      name: 'Bcachefs',
                                      year: 2015,
                                      era: 'modern',
                                      kind: 'concept',
                                      summary:
                                        'A copy-on-write Linux file system grown out of the bcache block cache and announced in 2015 to compete with ZFS and Btrfs. It entered the kernel in Linux 6.7 in 2024, was taken out again from 6.18 after repeated breaches of kernel development rules, and now ships as an external module.',
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          id: 'strace',
                          name: 'strace',
                          year: 1991,
                          era: 'network',
                          kind: 'concept',
                          summary:
                            'A utility that shows every system call and signal a running program makes, written for SunOS by Paul Kranenburg in 1991 and published early in 1992. It now lives on Linux, built on the kernel’s ptrace facility.',
                        },
                      ],
                    },
                    {
                      id: 'nextstep',
                      name: 'NeXTSTEP',
                      year: 1989,
                      era: 'personal',
                      kind: 'os',
                      origin: 'USA',
                      summary:
                        'A Mach kernel, a BSD layer, and an object oriented interface in Objective-C. The first web browser and web server were written on it.',
                      children: [
                        {
                          id: 'mac-os-x',
                          name: 'Mac OS X',
                          year: 2001,
                          era: 'modern',
                          kind: 'os',
                          origin: 'USA',
                          summary:
                            'Apple bought NeXTSTEP and moved it to the Mac. Unix landed under a mainstream desktop for the first time.',
                          children: [
                            {
                              id: 'macos',
                              name: 'macOS',
                              year: 2016,
                              era: 'modern',
                              kind: 'os',
                              summary: 'The same system under its current name.',
                              children: [
                                {
                                  id: 'apfs',
                                  name: 'Apple File System',
                                  year: 2017,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'Apple’s replacement for HFS+, built for solid state storage with encryption and snapshots. It arrived on iOS 10.3 on 27 March 2017 and on the Mac with macOS 10.13 on 25 September 2017.',
                                },
                              ],
                            },
                            {
                              id: 'ios',
                              name: 'iOS',
                              year: 2007,
                              era: 'mobile',
                              kind: 'os',
                              origin: 'USA',
                              summary:
                                'The build prepared for the iPhone: touch interface, an app store, and a strict permission model.',
                              children: [
                                {
                                  id: 'ipados',
                                  name: 'iPadOS',
                                  year: 2019,
                                  era: 'modern',
                                  kind: 'os',
                                  summary: 'Split off for tablet specific multitasking.',
                                },
                                {
                                  id: 'watchos',
                                  name: 'watchOS',
                                  year: 2015,
                                  era: 'modern',
                                  kind: 'os',
                                  summary: 'The branch for the watch.',
                                },
                              ],
                            },
                            {
                              id: 'launchd',
                              name: 'launchd',
                              year: 2005,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'Apple\'s service manager, written by Dave Zarzycki, which replaced BSD init and SystemStarter in Mac OS X Tiger on 29 April 2005. It registers daemons at boot and starts them only when they are needed.',
                            },
                          ],
                        },
                        {
                          id: 'xcode',
                          name: 'Xcode',
                          year: 2003,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'USA',
                          summary:
                            'Apple’s development environment for macOS, iOS and its other platforms, first released in late 2003. It grew out of Project Builder and Interface Builder, tools Apple inherited from NeXT.',
                        },
                        {
                          id: 'interface-builder',
                          name: 'Interface Builder',
                          year: 1988,
                          era: 'personal',
                          kind: 'concept',
                          summary:
                            'A tool for laying out an application’s windows, menus and buttons with the mouse and wiring them to code. Jean-Marie Hullot first wrote it at Inria as SOS Interface and showed it at MacWorld Expo in January 1987; by 1988 it was part of NeXTSTEP 0.8, and Xcode 4 absorbed it.',
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'xenix',
                  name: 'Xenix',
                  year: 1980,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary:
                    'The Unix Microsoft licensed. For a while it was the most widely installed Unix variant.',
                },
                {
                  id: 'minix',
                  name: 'MINIX',
                  year: 1987,
                  era: 'network',
                  kind: 'os',
                  origin: 'Netherlands',
                  summary:
                    'Andrew Tanenbaum’s small Unix-like system, shipped with his textbook. Because the source was readable, it inspired a student.',
                  children: [
                    {
                      id: 'redox-os',
                      name: 'Redox',
                      year: 2015,
                      era: 'modern',
                      kind: 'os',
                      summary:
                        'A Unix-like microkernel operating system written in Rust, first published on GitHub by Jeremy Soller on 20 April 2015. It draws on seL4, MINIX, Plan 9, BSD and Linux, and is still pre-stable.',
                    },
                    {
                      id: 'linux',
                      name: 'Linux',
                      year: 1991,
                      era: 'modern',
                      kind: 'os',
                      origin: 'Finland',
                      summary:
                        'The kernel Linus Torvalds started as a hobby. Combined with the GNU tools it became a complete system and spread from servers to phones.',
                      facts: [
                        'The first announcement: "just a hobby, won’t be big and professional"',
                        'Most internet servers run Linux today',
                      ],
                      children: [
                        {
                          id: 'preempt-rt',
                          name: 'PREEMPT_RT',
                          year: 2005,
                          era: 'modern',
                          kind: 'component',
                          summary:
                            'Patches that make almost all of the Linux kernel preemptible, so it can meet hard real-time deadlines in machines and robots. Developed out of tree since 2005, they were fully merged in September 2024, and Linux 6.12 was the first release with real-time support built in.',
                        },
                        {
                          id: 'sailfish-os',
                          name: 'Sailfish OS',
                          year: 2013,
                          era: 'mobile',
                          kind: 'os',
                          origin: 'Finland',
                          summary:
                            'Jolla’s Linux based phone system, first shipped on the Jolla Phone in 2013, with a proprietary layer that runs Android apps. Jolla kept updating that phone until 2020 and put the system on a new Jolla Phone in 2026.',
                        },
                        {
                          id: 'selinux',
                          name: 'SELinux',
                          year: 2000,
                          era: 'modern',
                          kind: 'component',
                          origin: 'USA',
                          summary:
                            'A Linux kernel security module for mandatory access control, released on 22 December 2000 and credited to the NSA and Red Hat, with roots in earlier NSA research. It keeps the enforcement of security decisions separate from the policy itself, and many distributions include it.',
                        },
                        {
                          id: 'wine',
                          name: 'Wine',
                          year: 1993,
                          era: 'personal',
                          kind: 'component',
                          summary:
                            'A compatibility layer that runs Windows programs on Linux, macOS and FreeBSD by reimplementing the Windows interfaces rather than emulating a machine. Bob Amstadt and Eric Youngdale started it in 1993, and Alexandre Julliard has led it since 1994.',
                        },
                        {
                          id: 'asahi-linux',
                          name: 'Asahi Linux',
                          year: 2021,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A port of Linux to Apple silicon Macs, made by reverse engineering chips Apple does not document. Hector Martin announced it in December 2020 and began work in January 2021, the first alpha installer came in March 2022, and Fedora Asahi Remix became its flagship system in 2023.',
                        },
                        {
                          id: 'rpm',
                          name: 'RPM Package Manager',
                          year: 1995,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'The package format and package manager that Erik Troan and Marc Ewing wrote for Red Hat Linux in 1995. It became the baseline package format of the Linux Standard Base and is used by Fedora, openSUSE, CentOS and many other distributions.',
                        },
                        {
                          id: 'gentoo',
                          name: 'Gentoo Linux',
                          year: 2002,
                          era: 'modern',
                          kind: 'os',
                          origin: 'USA',
                          summary:
                            'A distribution that compiles its software from source on the user’s own machine, tuned to that hardware, through the Portage package system Daniel Robbins built after borrowing ideas from FreeBSD. Version 1.0 came out on 31 March 2002.',
                        },
                        {
                          id: 'slackware',
                          name: 'Slackware',
                          year: 1993,
                          era: 'modern',
                          kind: 'os',
                          summary: 'The oldest Linux distribution still maintained.',
                        },
                        {
                          id: 'debian',
                          name: 'Debian',
                          year: 1993,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'Community governed and known for its package manager. The ancestor of hundreds of distributions.',
                          children: [
                            {
                              id: 'reproducible-builds',
                              name: 'Reproducible Builds',
                              year: 2013,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'Building software so that the same source always gives bit for bit identical binaries, which lets anyone check a binary against its published source. GNU tried it in the early 1990s; Tor adopted it in 2013, Debian began across its whole archive that July, and by July 2017 over 90 percent of its packages built reproducibly.',
                            },
                            {
                              id: 'ubuntu',
                              name: 'Ubuntu',
                              year: 2004,
                              era: 'modern',
                              kind: 'os',
                              summary:
                                'The distribution aimed at making Linux usable on the desktop, and very common on cloud servers too.',
                            },
                            {
                              id: 'dpkg',
                              name: 'dpkg',
                              year: 1994,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'Debian\'s low level package tool, which installs and removes .deb files. Ian Murdock wrote the first version as a shell script in January 1994, and APT was later built on top of it.',
                            },
                          ],
                        },
                        {
                          id: 'red-hat',
                          name: 'Red Hat Linux',
                          year: 1994,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'The company and distribution that established the commercially supported Linux model. RHEL, Fedora, and CentOS are from this line.',
                          children: [
                            {
                              id: 'fedora-linux',
                              name: 'Fedora Linux',
                              year: 2003,
                              era: 'modern',
                              kind: 'os',
                              origin: 'USA',
                              summary:
                                'The Fedora Project’s distribution, first released as Fedora Core 1 on 4 November 2003 to continue Red Hat Linux. It aims to ship new open source technology early and is now the upstream of CentOS Stream and Red Hat Enterprise Linux.',
                            },
                          ],
                        },
                        {
                          id: 'android',
                          name: 'Android',
                          year: 2008,
                          era: 'mobile',
                          kind: 'os',
                          summary:
                            'A mobile system on the Linux kernel, and now the most used operating system in the world.',
                          facts: ['First device: HTC Dream, 2008'],
                          children: [
                              {
                                id: 'wear-os',
                                name: 'Wear OS',
                                year: 2014,
                                era: 'mobile',
                                kind: 'os',
                                origin: 'USA',
                                summary:
                                  'Google’s Android for smartwatches, announced as Android Wear in March 2014 and renamed in 2018. Samsung’s switch back to it from Tizen in 2021 made Samsung its largest seller.',
                              },
                              {
                                id: 'dalvik',
                                name: 'Dalvik',
                                year: 2008,
                                era: 'mobile',
                                kind: 'concept',
                                summary:
                                  'The process virtual machine that ran Android apps up to Android 4.4, executing Java bytecode translated into compact .dex files. Dan Bornstein wrote it for devices with little memory and named it after a fishing village in Iceland; it was open sourced with Android in 2008.',
                                children: [
                                  {
                                    id: 'android-runtime',
                                    name: 'Android Runtime',
                                    year: 2013,
                                    era: 'mobile',
                                    kind: 'concept',
                                    summary:
                                      'Replaced Dalvik, compiling the performance critical parts of an app to native code ahead of time at install. It arrived as a preview in Android 4.4 KitKat, unveiled in September 2013, and became the only runtime in Android 5.0 Lollipop.',
                                  },
                                ],
                              },
                            {
                              id: 'flutter',
                              name: 'Flutter',
                              year: 2017,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'Google’s open source toolkit for building apps for Android, iOS, the web and the desktop from one codebase, with apps written in Dart. First described in 2015 and released in May 2017, it draws every pixel with its own rendering engine.',
                            },
                            {
                              id: 'harmonyos',
                              name: 'HarmonyOS',
                              year: 2019,
                              era: 'modern',
                              kind: 'os',
                              summary:
                                'Huawei’s operating system for phones, tablets, watches, televisions and personal computers. From 2019 to 2024 it was built on the Android Open Source Project together with OpenHarmony, and HarmonyOS NEXT then removed all Android code.',
                            },
                          ],
                        },
                        {
                          id: 'ebpf',
                          name: 'eBPF',
                          year: 2014,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'Small programs, checked by a verifier, that run inside the Linux kernel without kernel modules, first exposed through the bpf system call in Linux 3.18. It now underpins networking, tracing and security tools across the cloud.',
                          children: [
                            {
                              id: 'cilium',
                              name: 'Cilium',
                              year: 2015,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'An open-source cloud-native networking, observability and security platform built on Linux eBPF, first released on 16 December 2015. It graduated from the Cloud Native Computing Foundation on 11 October 2023 as a Kubernetes Container Networking Interface and sidecarless service mesh.',
                            },
                            {
                              id: 'sched-ext',
                              name: 'sched_ext',
                              year: 2024,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A Linux scheduler class whose CPU scheduling policy is written as BPF programs and loaded at run time, so the kernel no longer has one scheduler for everything. Tejun Heo and David Vernet wrote it, and it was merged for Linux 6.12, released in November 2024.',
                            },
                          ],
                        },
                        {
                          id: 'wayland',
                          name: 'Wayland',
                          year: 2008,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A display protocol in which the compositor is the display server, started in 2008 as a simpler and more secure replacement for the X Window System. Fedora and other major distributions now use it by default.',
                          children: [
                            {
                              id: 'cosmic',
                              name: 'COSMIC',
                              year: 2025,
                              era: 'modern',
                              kind: 'os',
                              summary:
                                'A Wayland-native desktop environment written from scratch in Rust by System76, with Epoch 1 released on 11 December 2025 alongside Pop!_OS 24.04 LTS. Built on the Iced toolkit, it pairs its own compositor with window stacking, tiling and native Rust applications.',
                            },
                          ],
                        },
                        {
                          id: 'systemd',
                          name: 'systemd',
                          year: 2010,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'The init system and service manager that runs as process 1 on nearly every Linux distribution since about 2015. It replaced shell script startup and brought logging, devices and logins under one suite.',
                        },
                        {
                          id: 'ext4',
                          name: 'ext4',
                          year: 2008,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'A journaling file system for Linux, developed as the successor to ext3 after Theodore Ts’o announced the plan in June 2006. It was marked stable in Linux 2.6.28, released on 25 December 2008, and Google chose it for Android 2.3.',
                        },
                        {
                          id: 'cgroups',
                          name: 'cgroups',
                          year: 2007,
                          era: 'modern',
                          kind: 'component',
                          origin: 'USA',
                          summary:
                            'The Linux kernel feature that limits, accounts for and isolates the CPU, memory and disk I/O of a group of processes. Engineers at Google began it in 2006 as process containers; it was renamed control groups in late 2007 and merged into kernel 2.6.24, released in January 2008.',
                          children: [
                            {
                              id: 'incus',
                              name: 'Incus',
                              year: 2023,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A community-led system container and virtual machine manager announced under the Linux Containers project on 7 August 2023. Forked from Canonical’s LXD by Aleksa Sarai and maintained with LXD’s original creators, it manages both containers and virtual machines through a single REST API.',
                            },
                          ],
                        },
                        {
                          id: 'io-uring',
                          name: 'io_uring',
                          year: 2019,
                          era: 'modern',
                          kind: 'component',
                          summary:
                            'A Linux interface for asynchronous I/O built on two ring buffers shared between the program and the kernel, one for requests and one for completions. Jens Axboe wrote the design, and it was merged in Linux 5.1 in May 2019 after earlier attempts to fix asynchronous I/O had failed.',
                        },
                        {
                          id: 'linux-namespaces',
                          name: 'Linux Namespaces',
                          year: 2002,
                          era: 'modern',
                          kind: 'component',
                          summary:
                            'A kernel feature that gives a group of processes its own view of mounts, process ids, network interfaces and users. Al Viro’s mount namespace came first, in kernel 2.4.19 in 2002, after the per-process namespaces of Plan 9, and with cgroups it is what Docker and other containers are built on.',
                        },
                        {
                          id: 'chromeos',
                          name: 'ChromeOS',
                          year: 2011,
                          era: 'modern',
                          kind: 'os',
                          origin: 'USA',
                          summary:
                            'Google’s operating system with the Chrome browser as its main interface, derived from ChromiumOS and through it from Gentoo Linux. Announced in July 2009, it first shipped on Chromebooks on 15 June 2011.',
                        },
                        {
                          id: 'tizen',
                          name: 'Tizen',
                          year: 2012,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A Linux based operating system from Samsung and the Linux Foundation, conceived as the successor to MeeGo and first released in April 2012. Samsung used it mainly on smart TVs and, until 2021, on its watches.',
                        },
                        {
                          id: 'nix',
                          name: 'Nix',
                          year: 2003,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'Eelco Dolstra’s package manager from 2003, with its own functional programming language for configuring Unix and Unix-like systems.',
                        },
                        {
                          id: 'webos',
                          name: 'webOS',
                          year: 2009,
                          era: 'mobile',
                          kind: 'os',
                          summary:
                            'A multitasking system on the Linux kernel that Palm launched in 2009 on the Pre smartphone. HP bought Palm and opened the source, and LG has run it on its smart TVs since 2014.',
                        },
                        {
                          id: 'gnome',
                          name: 'GNOME',
                          year: 1997,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A free desktop environment for Linux and BSD, started by Miguel de Icaza and Federico Mena on 15 August 1997, partly because KDE relied on a Qt toolkit that was not yet free software. Today it is the GNOME Shell plus a set of core applications, with Red Hat as the largest contributor.',
                        },
                        {
                          id: 'kde',
                          name: 'KDE',
                          year: 1996,
                          era: 'modern',
                          kind: 'os',
                          origin: 'Germany',
                          summary:
                            'A free software community founded in 1996 by Matthias Ettrich, a student at the University of Tübingen, to build a desktop on Trolltech’s Qt toolkit. Its products include the Plasma desktop and applications such as Krita and Kdenlive.',
                        },
                        {
                          id: 'alpine-linux',
                          name: 'Alpine Linux',
                          year: 2005,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A small, security minded Linux distribution first released in August 2005, which uses musl, BusyBox and OpenRC instead of glibc, GNU coreutils and systemd. Its size and quick start made it a common base for containers.',
                        },
                        {
                          id: 'arch-linux',
                          name: 'Arch Linux',
                          year: 2002,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A minimal, rolling release distribution that Judd Vinet began in March 2002, inspired by CRUX. Known for its pacman package manager and the community Arch User Repository.',
                        },
                        {
                          id: 'rust-for-linux',
                          name: 'Rust for Linux',
                          year: 2022,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'The project to let kernel code be written in Rust as well as C. Announced in 2020 and merged by Torvalds in October 2022, it shipped its first Rust drivers in Linux 6.8 and stopped being experimental in December 2025.',
                        },
                        {
                          id: 'openwrt',
                          name: 'OpenWrt',
                          year: 2004,
                          era: 'modern',
                          kind: 'os',
                          summary:
                            'A Linux distribution for home routers and other embedded devices, built from Linux, musl and BusyBox. It began in 2004 from the GPL code Linksys had to publish for its WRT54G routers; core developers forked it as LEDE in May 2016, and the two merged back under the OpenWrt name, announced in January 2018.',
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'chroot',
                  name: 'chroot',
                  year: 1979,
                  era: 'network',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A Unix system call that changes the apparent root directory of a process, so a program cannot name files outside a chosen directory tree. It was introduced during the development of Version 7 Unix in 1979, and FreeBSD expanded the idea into the jail in 2000.',
                  children: [
                    {
                      id: 'freebsd-jail',
                      name: 'FreeBSD jail',
                      year: 2000,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'Operating system level virtualisation that splits one FreeBSD system into many isolated mini systems sharing one kernel. Poul-Henning Kamp committed it in 1999 after production use at a hosting provider, and it first shipped in FreeBSD 4.0 in 2000.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'system-v',
              name: 'Unix System V',
              year: 1983,
              era: 'network',
              kind: 'os',
              origin: 'USA',
              summary:
                'AT&T’s commercial Unix. Most of the enterprise Unixes that followed used this base.',
              children: [
                {
                  id: 'aix',
                  name: 'AIX',
                  year: 1986,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary: 'IBM’s Unix for POWER processors.',
                },
                {
                  id: 'hp-ux',
                  name: 'HP-UX',
                  year: 1984,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary: 'HP’s enterprise Unix.',
                },
                {
                  id: 'irix',
                  name: 'IRIX',
                  year: 1988,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary: 'SGI’s Unix for graphics workstations.',
                  children: [
                    {
                      id: 'xfs',
                      name: 'XFS',
                      year: 1994,
                      era: 'network',
                      kind: 'concept',
                      summary:
                        'A 64-bit journaling file system that Silicon Graphics created in 1993 and introduced with IRIX 5.3 in 1994. It was released under the GPL in 1999, ported to Linux in 2001, and is the default file system of Red Hat Enterprise Linux.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'plan-9',
              name: 'Plan 9',
              year: 1992,
              era: 'modern',
              kind: 'os',
              origin: 'USA',
              summary:
                'The people who wrote Unix trying again. Every resource is reached through a file system, and UTF-8 was designed in this project.',
              children: [
                {
                  id: 'inferno',
                  name: 'Inferno',
                  year: 1996,
                  era: 'network',
                  kind: 'os',
                  origin: 'USA',
                  summary:
                    'A distributed operating system that Bell Labs started in 1995 and released in 1996, to take ideas from Plan 9 to a wider range of devices and networks. Programs are written in Limbo and run on the Dis virtual machine.',
                },
              ],
            },
            {
              id: 'mach',
              name: 'Mach',
              year: 1985,
              era: 'network',
              kind: 'os',
              origin: 'USA',
              summary:
                'A kernel built at Carnegie Mellon as a replacement for the BSD Unix kernel, and one of the earliest microkernels. Its descendants sit inside GNU Hurd and the XNU kernel of macOS and iOS.',
              children: [
                {
                  id: 'l4',
                  name: 'L4',
                  year: 1993,
                  era: 'micro',
                  kind: 'os',
                  origin: 'Germany',
                  summary:
                    'A second generation microkernel Jochen Liedtke wrote in hand coded i386 assembly in 1993 to show that microkernels need not be slow. It was about twenty times faster than Mach, and its design was reimplemented many times as a family of kernels.',
                },
                {
                  id: 'sel4',
                  name: 'seL4',
                  year: 2009,
                  era: 'modern',
                  kind: 'os',
                  origin: 'Australia',
                  summary:
                    'A small capability based microkernel of the L4 family whose C implementation was proved correct against its formal specification by machine checked proof in 2009. It was released as open source in 2014.',
                },
              ],
            },
            {
              id: 'roff',
              name: 'roff',
              year: 1970,
              era: 'network',
              kind: 'concept',
              summary:
                'The first Unix text formatter, a descendant of RUNOFF from CTSS and Multics. Ken Thompson brought it to Unix around 1970 and again to the PDP-11 in 1971; it printed the manuals of the first Unix versions and led to nroff and troff.',
            },
            {
              id: 'cups',
              name: 'CUPS',
              year: 1999,
              era: 'modern',
              kind: 'os',
              summary:
                'A printing system for Unix-like operating systems, first called the Common UNIX Printing System and now the default on most Linux distributions. Michael Sweet began it in 1997 and the first public betas came out in 1999, built on the Internet Printing Protocol after LPD proved too limited; Apple made it the printing system of Mac OS X 10.2 in 2002 and bought the code in 2007.',
            },
          ],
        },
      ],
    },
    {
      id: 'dos-windows',
      name: 'CP/M, DOS, and Windows',
      era: 'personal',
      kind: 'group',
      summary: 'The commercial operating system line of the personal computer.',
      children: [
        {
          id: 'cpm',
          name: 'CP/M',
          year: 1974,
          era: 'personal',
          kind: 'os',
          origin: 'USA',
          summary:
            'Gary Kildall wrote it for 8080 machines. A BIOS layer abstracted hardware differences so the same software ran on different machines.',
          children: [
            {
              id: 'qdos',
              name: '86-DOS',
              year: 1980,
              era: 'personal',
              kind: 'os',
              origin: 'USA',
              summary:
                'Tim Paterson’s CP/M-like system for the 8086. Microsoft bought it.',
              children: [
                {
                  id: 'ms-dos',
                  name: 'MS-DOS',
                  year: 1981,
                  era: 'personal',
                  kind: 'os',
                  origin: 'USA',
                  summary:
                    'The operating system of the IBM PC. Licensing it to IBM while keeping the rights set the direction of the industry.',
                  children: [
                    {
                      id: 'windows-1',
                      name: 'Windows 1.0',
                      year: 1985,
                      era: 'personal',
                      kind: 'os',
                      origin: 'USA',
                      summary: 'A graphical shell on top of DOS. Windows could not even overlap.',
                      children: [
                        {
                          id: 'windows-3',
                          name: 'Windows 3.0',
                          year: 1990,
                          era: 'personal',
                          kind: 'os',
                          origin: 'USA',
                          summary:
                            'The release that made the graphical interface genuinely usable on a PC. Tens of millions of copies sold.',
                          children: [
                            {
                              id: 'windows-95',
                              name: 'Windows 95',
                              year: 1995,
                              era: 'modern',
                              kind: 'os',
                              origin: 'USA',
                              summary:
                                'A Start button, a taskbar, long file names, and bundled TCP/IP. The release that made the computer a mainstream consumer product.',
                            },
                            {
                              id: 'windows-98',
                              name: 'Windows 98',
                              year: 1998,
                              era: 'modern',
                              kind: 'os',
                              origin: 'USA',
                              summary: 'USB support, and the browser folded into the system.',
                            },
                          ],
                        },
                      ],
                    },
                    {
                      id: 'dr-dos',
                      name: 'DR-DOS',
                      year: 1988,
                      era: 'personal',
                      kind: 'os',
                      summary: 'Digital Research’s MS-DOS compatible rival.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'os2',
          name: 'OS/2',
          year: 1987,
          era: 'personal',
          kind: 'os',
          origin: 'USA',
          summary:
            'A joint IBM and Microsoft project. Technically ahead, but the partnership broke and Windows took the market.',
        },
        {
          id: 'windows-nt',
          name: 'Windows NT 3.1',
          year: 1993,
          era: 'modern',
          kind: 'os',
          origin: 'USA',
          summary:
            'A kernel written by Dave Cutler’s team, entirely independent of DOS and coming out of the VMS tradition. The real ancestor of today’s Windows.',
          facts: ['32 bit and multiprocessor from the start', 'Protection and file system designed seriously'],
          children: [
            {
              id: 'ntfs',
              name: 'NTFS',
              year: 1993,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'The journaling file system that shipped with Windows NT 3.1 and replaced FAT. Over its versions it added access control lists, encryption, compression and shadow copies.',
            },
            {
              id: 'windows-2000',
              name: 'Windows 2000',
              year: 2000,
              era: 'modern',
              kind: 'os',
              summary: 'The NT kernel on the enterprise desktop, with Active Directory.',
              children: [
                {
                  id: 'windows-xp',
                  name: 'Windows XP',
                  year: 2001,
                  era: 'modern',
                  kind: 'os',
                  summary:
                    'Merged the home and business lines onto the NT kernel, and stayed in use for over a decade.',
                  children: [
                    {
                      id: 'windows-7',
                      name: 'Windows 7',
                      year: 2009,
                      era: 'modern',
                      kind: 'os',
                      summary: 'Vista tidied up, and the release enterprises stuck with for a long time.',
                      children: [
                        {
                          id: 'windows-10',
                          name: 'Windows 10',
                          year: 2015,
                          era: 'modern',
                          kind: 'os',
                          summary: 'A single continuously updated release.',
                          children: [
                            {
                              id: 'windows-11',
                              name: 'Windows 11',
                              year: 2021,
                              era: 'modern',
                              kind: 'os',
                              summary: 'The current release, with a Linux subsystem and tighter hardware requirements.',
                            },
                          ],
                        },
                      ],
                    },
                    {
                      id: 'windows-vista',
                      name: 'Windows Vista',
                      year: 2007,
                      era: 'modern',
                      kind: 'os',
                      summary:
                        'The direct successor to Windows XP, developed from 2001 under the code name Longhorn. It went to manufacturing in November 2006 and on sale on 30 January 2007.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'win32',
              name: 'Win32 API',
              year: 1993,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'The 32 bit Windows API, the interface through which almost every Windows program reaches the operating system. It arrived with Windows NT 3.1, but most software only moved to it with Windows 95.',
            },
          ],
        },
      ],
    },
    {
      id: 'other-os',
      name: 'Other Lines',
      era: 'personal',
      kind: 'group',
      summary: 'Systems that mattered on their own terms, whether or not they survived.',
      children: [
        {
          id: 'vms',
          name: 'VMS',
          year: 1977,
          era: 'network',
          kind: 'os',
          origin: 'USA',
          summary:
            'The operating system of the DEC VAX, still remembered for clustering and uptime. Its architect went on to write Windows NT.',
        },
        {
          id: 'mac-system-1',
          name: 'Macintosh System 1',
          year: 1984,
          era: 'personal',
          kind: 'os',
          origin: 'USA',
          summary:
            'The system that took the graphical interface, the trash can, and the desktop mainstream. It fitted on a 400 KB floppy.',
          children: [
            {
              id: 'mac-os-9',
              name: 'Mac OS 9',
              year: 1999,
              era: 'modern',
              kind: 'os',
              summary: 'The last classic Mac OS, still without memory protection or pre-emption.',
            },
          ],
        },
        {
          id: 'amiga-os',
          name: 'AmigaOS',
          year: 1985,
          era: 'personal',
          kind: 'os',
          summary:
            'One of the first to bring pre-emptive multitasking to a personal computer, in 256 KB of memory.',
        },
        {
          id: 'beos',
          name: 'BeOS',
          year: 1995,
          era: 'modern',
          kind: 'os',
          summary:
            'Designed from scratch for multiprocessing and multimedia. It never found a commercial foothold.',
        },
        {
          id: 'qnx',
          name: 'QNX',
          year: 1982,
          era: 'network',
          kind: 'os',
          origin: 'Canada',
          summary:
            'A real time microkernel, widely used in car infotainment systems and medical devices.',
        },
        {
          id: 'fuchsia',
          name: 'Fuchsia',
          year: 2016,
          era: 'modern',
          kind: 'os',
          summary:
            'Google’s open source, capability-based operating system on its own Zircon kernel instead of Linux. The code appeared publicly in August 2016 and it first shipped in 2021 on the first-generation Nest Hub.',
        },
        {
          id: 'tops-20',
          name: 'TOPS-20',
          year: 1976,
          era: 'micro',
          kind: 'os',
          origin: 'USA',
          summary:
            'DEC’s time sharing system for its 36-bit DECSYSTEM-20 machines, shipped as a product from 1976. It began in 1969 as TENEX at Bolt, Beranek and Newman.',
        },
        {
          id: 'vxworks',
          name: 'VxWorks',
          year: 1987,
          era: 'personal',
          kind: 'os',
          summary:
            'A proprietary real time operating system from Wind River Systems, first released in 1987 and grown out of enhancements to the VRTX kernel. It runs embedded systems in aerospace, defense, medical, industrial and automotive equipment.',
        },
        {
          id: 'gnu-hurd',
          name: 'GNU Hurd',
          year: 1990,
          era: 'personal',
          kind: 'os',
          summary:
            'The GNU Project’s kernel, a set of servers running on the GNU Mach microkernel, in development since 1990 as a replacement for the Unix kernel. Once Linux proved workable, its development slowed.',
        },
        {
          id: 'freertos',
          name: 'FreeRTOS',
          year: 2003,
          era: 'network',
          kind: 'os',
          summary:
            'A small real time kernel for microcontrollers that Richard Barry wrote around 2003. Amazon Web Services took over its stewardship in 2017, it is under the MIT License, and it has been ported to about 40 microcontroller platforms.',
        },
      ],
    },
  ],
}
