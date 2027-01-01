import type { ComputerDatum } from '../types'

/**
 * How people got data in and out. Often the part that decided whether a machine
 * was usable at all.
 */
export const peripherals: ComputerDatum = {
  id: 'peripherals',
  name: 'Input, Output, and Storage',
  era: 'personal',
  kind: 'group',
  summary:
    'Whether a machine was usable was usually decided not by its processor but by this layer between it and the person.',
  children: [
    {
      id: 'input-devices',
      name: 'Input Devices',
      era: 'personal',
      kind: 'group',
      summary: 'From the punched card to the touch screen.',
      children: [
        {
          id: 'teletype',
          name: 'Teletype',
          year: 1908,
          era: 'mechanical',
          kind: 'device',
          summary:
            'A keyboard and printer pair inherited from telegraphy. The Morkrum Company had a working one in 1908 and ran the first commercial line, Boston to New York, in 1910. The first computer terminals were these, and the name tty comes from them.',
        },
        {
          id: 'light-pen',
          name: 'Light Pen',
          year: 1955,
          era: 'transistor',
          kind: 'device',
          origin: 'USA',
          summary:
            'The first way to point at a position by touching the screen directly, used on Whirlwind and in Sketchpad.',
        },
        {
          id: 'mouse',
          name: 'Mouse',
          year: 1964,
          era: 'integrated',
          kind: 'device',
          origin: 'USA',
          summary:
            'Douglas Engelbart and Bill English built it from two wheels in a wooden box. It turned out to be the most practical way to map hand motion onto the screen.',
          facts: ['The 1968 demonstration is remembered as "The Mother of All Demos"'],
          children: [
            {
              id: 'optical-mouse',
              name: 'Optical Mouse',
              year: 1999,
              era: 'modern',
              kind: 'device',
              summary: 'An image sensor replaced the ball, and the mouse stopped needing cleaning.',
            },
          ],
        },
        {
          id: 'trackpad',
          name: 'Trackpad',
          year: 1994,
          era: 'modern',
          kind: 'device',
          summary:
            'The surface that made the mouse unnecessary on a laptop, and the primary pointing device once it learned multi-finger gestures.',
        },
        {
          id: 'touchscreen',
          name: 'Touch Screen',
          year: 1965,
          era: 'integrated',
          kind: 'device',
          origin: 'England',
          summary:
            'E. A. Johnson’s work on the capacitive touch screen. Forty years later it became the main interface of the phone.',
          children: [
            {
              id: 'multi-touch',
              name: 'Multi-touch',
              year: 1984,
              era: 'modern',
              kind: 'device',
              summary:
                'Surfaces that track more than one finger at once, making pinch and spread possible.',
            },
          ],
        },
        {
          id: 'barcode',
          name: 'Barcode',
          year: 1974,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The first widespread way of tying a physical object to a database record. The first item scanned was a pack of chewing gum.',
        },
        {
          id: 'trackball',
          name: 'Trackball',
          year: 1946,
          era: 'tube',
          kind: 'device',
          origin: 'England',
          summary:
            'A pointing device that is a ball turned in a socket, invented by Ralph Benjamin in 1946 for a Royal Navy radar plotting system. Ferranti Canada\'s DATAR system used one in 1952, built around a bowling ball.',
        },
        {
          id: 'braingate',
          name: 'BrainGate',
          year: 2004,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary:
            'A brain implant from Brown University and Cyberkinetics that turns the firing of neurons into computer commands. In a clinical trial that began in 2004, a man with tetraplegia moved a cursor and opened email just by thinking, as reported in Nature in 2006.',
          children: [
            {
              id: 'neuralink',
              name: 'Neuralink',
              year: 2024,
              era: 'modern',
              kind: 'device',
              origin: 'USA',
              summary:
                'A brain implant whose electrodes sit on threads a few micrometres wide, put in place by a robot. The first person to receive one, Noland Arbaugh, was implanted in January 2024 and moves a computer cursor by thought.',
            },
          ],
        },
      ],
    },
    {
      id: 'displays',
      name: 'Display and Output',
      era: 'personal',
      kind: 'group',
      summary: 'Ways of seeing the result.',
      children: [
        {
          id: 'crt-display',
          name: 'Cathode Ray Tube',
          year: 1951,
          era: 'tube',
          kind: 'device',
          summary:
            'The display technology that arrived with Whirlwind, and stayed the standard for fifty years.',
        },
        {
          id: 'e-ink',
          name: 'E Ink',
          year: 1997,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'Electronic paper made of tiny charged capsules that reflect room light like ink and hold an image without power. It grew out of MIT Media Lab work, the company was founded in 1997, and its screens went into the Sony Reader, the Kindle, the Nook and the Kobo.',
        },
        {
          id: 'bitmap-display',
          name: 'Bitmapped Display',
          year: 1973,
          era: 'personal',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Every screen dot backed by a bit in memory. First done on the Alto; the graphical interface is impossible without it.',
        },
        {
          id: 'lcd-display',
          name: 'LCD Display',
          year: 1971,
          era: 'micro',
          kind: 'device',
          summary:
            'The liquid crystal display started in calculators and watches and made the laptop and the phone portable.',
        },
        {
          id: 'laser-printer',
          name: 'Laser Printer',
          year: 1971,
          era: 'micro',
          kind: 'device',
          origin: 'USA',
          summary:
            'Gary Starkweather developed it at Xerox. Desktop publishing, where the page matches the screen, became possible with it.',
          children: [
            {
              id: 'postscript',
              name: 'PostScript',
              year: 1984,
              era: 'micro',
              kind: 'language',
              origin: 'USA',
              summary:
                'A language that describes a page as drawing commands. Device independent printing, and the ancestor of PDF.',
            },
          ],
        },
        {
          id: 'oled',
          name: 'OLED',
          year: 1987,
          era: 'micro',
          kind: 'component',
          origin: 'USA',
          summary:
            'A light emitting diode whose emissive layer is an organic film, first made practical at Eastman Kodak in 1987. Each pixel makes its own light, so OLED screens need no backlight, unlike LCDs.',
        },
        {
          id: 'hdmi',
          name: 'HDMI',
          year: 2003,
          era: 'modern',
          kind: 'component',
          summary:
            'One digital cable for picture and sound between players, consoles, computers and screens, kept electrically compatible with DVI. Work on 1.0 began in April 2002, and it went on to replace composite, S-Video and VGA.',
          children: [
            {
              id: 'displayport',
              name: 'DisplayPort',
              year: 2008,
              era: 'modern',
              kind: 'component',
              summary:
                'A packet based digital display interface from VESA that can also carry audio and USB data, meant to replace VGA, DVI and FPD-Link. Version 1.0 was approved in May 2006 and products arrived in 2008, the year Apple introduced Mini DisplayPort.',
              children: [
                {
                  id: 'displayport-2-1',
                  name: 'DisplayPort 2.1',
                  year: 2022,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'Version 2.1 of the DisplayPort digital display interface specification, released by VESA on 17 October 2022 to supersede DisplayPort 2.0. It aligns the physical layer with USB4 and USB Type-C tunnelling, mandates Display Stream Compression and Panel Replay, and supports UHBR20 signalling up to 80 Gbps across four lanes.',
                },
              ],
            },
            {
              id: 'hdmi-2-2',
              name: 'HDMI 2.2',
              year: 2025,
              era: 'modern',
              kind: 'component',
              summary:
                'Version 2.2 of the HDMI display interface specification, released by the HDMI Forum on 25 June 2025. It doubles maximum bandwidth to 96 Gbps with Ultra96 cables and adds the Latency Indication Protocol for audio and video synchronization.',
            },
          ],
        },
        {
          id: 'dvi',
          name: 'Digital Visual Interface',
          year: 1999,
          era: 'modern',
          kind: 'component',
          summary:
            'A video interface from the Digital Display Working Group for sending a digital picture from a computer to a monitor. It reached products in 1999, Apple’s original Cinema Display among the first, and its TMDS signalling carried on into HDMI.',
        },
      ],
    },
    {
      id: 'storage',
      name: 'Storage',
      era: 'transistor',
      kind: 'group',
      summary: 'Keeping data after the power goes off.',
      children: [
        {
          id: 'punched-tape',
          name: 'Punched Tape',
          year: 1940,
          era: 'mechanical',
          kind: 'component',
          summary: 'Paper tape for programs and data, used from Zuse through to the minicomputers.',
        },
        {
          id: 'magnetic-tape',
          name: 'Magnetic Tape',
          year: 1951,
          era: 'tube',
          kind: 'component',
          summary:
            'Tape arrived with UNIVAC. It is still used for backup and archive, because it is still the cheapest.',
        },
        {
          id: 'hard-disk',
          name: 'Hard Disk',
          year: 1956,
          era: 'transistor',
          kind: 'component',
          origin: 'USA',
          summary:
            'IBM 350 RAMAC: the size of two refrigerators, holding 3.75 MB. The start of random access persistent storage.',
          facts: ['Fifty 24 inch platters for 5 million characters', 'Leased for thousands of dollars a month'],
          children: [
            {
              id: 'scsi',
              name: 'SCSI',
              year: 1986,
              era: 'personal',
              kind: 'component',
              origin: 'USA',
              summary:
                "A bus and command set for disks, tapes and scanners, standardised by ANSI as SCSI-1 in 1986 from Shugart's SASI of 1981. It ran servers and workstations for twenty years, and its commands live on in SAS and USB storage.",
              children: [
                {
                  id: 'fibre-channel',
                  name: 'Fibre Channel',
                  year: 1994,
                  era: 'network',
                  kind: 'network',
                  summary:
                    'A switched, lossless link for block storage, begun in 1988 and approved by ANSI in 1994. Its FCP protocol carries SCSI commands between servers and disk arrays, and it became the fabric of storage area networks.',
                },
              ],
            },
            {
              id: 'serial-ata',
              name: 'Serial ATA',
              year: 2003,
              era: 'modern',
              kind: 'component',
              summary:
                "A thin seven wire serial link that replaced the wide parallel ATA ribbon for disks and optical drives. Announced in 2000; revision 1.0 and the first drive, Seagate's Barracuda SATA V, came in January 2003.",
            },
            {
              id: 'winchester-drive',
              name: 'Winchester Drive',
              year: 1973,
              era: 'micro',
              kind: 'component',
              origin: 'USA',
              summary:
                'Head and disk sealed into one unit. The direct ancestor of every hard disk since.',
            },
          ],
        },
        {
          id: 'floppy-disk',
          name: 'Floppy Disk',
          year: 1971,
          era: 'micro',
          kind: 'component',
          origin: 'USA',
          summary:
            'Cheap removable magnetic media. It made software something you could sell in a box, and it survives as the save icon.',
          children: [
            {
              id: 'file-allocation-table',
              name: 'File Allocation Table',
              year: 1977,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A simple file system Marc McDonald wrote for floppy disks in a forerunner of Microsoft’s Standalone Disk BASIC. Grown through FAT12, FAT16, FAT32 and exFAT, it still formats most USB drives and SD cards.',
            },
            {
              id: 'floppy-3-5',
              name: '3.5 inch Floppy',
              year: 1982,
              era: 'micro',
              kind: 'component',
              origin: 'Japan',
              summary:
                'A hard shell, holding 720 KB double sided at first and 1.44 MB from 1986. The standard for twenty years.',
              children: [
                {
                  id: 'zip-drive',
                  name: 'Zip Drive',
                  year: 1995,
                  era: 'personal',
                  kind: 'device',
                  origin: 'USA',
                  summary:
                    'Iomega’s removable cartridge drive, 100 MB at launch and later 250 and 750 MB, sold from 1995 to 2003. The most popular of the superfloppies, it lost out to CD-RW and USB flash drives.',
                },
              ],
            },
          ],
        },
        {
          id: 'laserdisc',
          name: 'LaserDisc',
          year: 1978,
          era: 'micro',
          kind: 'component',
          origin: 'USA',
          summary:
            'The first commercial optical disc, developed by Philips, Pioneer and MCA and sold in the United States from 1978 as DiscoVision. Its 30 cm discs held analog video read by a laser; it never caught on in North America or Europe but did well in Japan.',
        },
        {
          id: 'cd-rom',
          name: 'CD-ROM',
          year: 1985,
          era: 'micro',
          kind: 'component',
          origin: 'Netherlands / Japan',
          summary:
            '650 MB of optical media. It made multimedia software, encyclopedias, and large games distributable.',
          children: [
            {
              id: 'dvd',
              name: 'DVD',
              year: 1996,
              era: 'modern',
              kind: 'component',
              summary: 'Seven times the capacity in the same size, and the standard for video distribution.',
            },
          ],
        },
        {
          id: 'usb-flash',
          name: 'USB Flash Drive',
          year: 2000,
          era: 'modern',
          kind: 'component',
          summary:
            'Flash memory plus USB. It buried the floppy and optical media within a few years.',
        },
        {
          id: 'ssd',
          name: 'SSD',
          year: 2007,
          era: 'modern',
          kind: 'component',
          summary:
            'Solid state storage with no moving parts. Cutting random access latency a thousandfold changed how fast software feels.',
          children: [
            {
              id: 'nvm-express',
              name: 'NVM Express',
              year: 2011,
              era: 'modern',
              kind: 'component',
              summary:
                'A storage interface designed for flash rather than spinning disks, with many deep command queues over PCI Express. Version 1.0 came out on 1 March 2011, from a working group chaired by Intel’s Amber Huffman.',
            },
          ],
        },
        {
          id: 'raid',
          name: 'RAID',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Combining cheap disks for both speed and durability. The basis of data centre storage.',
        },
        {
          id: 'drum-memory',
          name: 'Drum Memory',
          year: 1932,
          era: 'mechanical',
          kind: 'component',
          origin: 'Austria',
          summary:
            'A rotating magnetic cylinder, invented by Gustav Tauschek in 1932. It was main memory for the cheaper, slower computers of the 1950s until core memory took over, then secondary storage until hard disks replaced it.',
        },
      ],
    },
    {
      id: 'interfaces',
      name: 'Interface Ideas',
      era: 'personal',
      kind: 'group',
      summary: 'The design of how we talk to a computer.',
      children: [
        {
          id: 'memex',
          name: 'Memex',
          year: 1945,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Vannevar Bush described a machine holding personal trails between documents. The intellectual root of hypertext.',
        },
        {
          id: 'nls',
          name: 'NLS',
          year: 1968,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Douglas Engelbart’s system: mouse, hypertext, screen sharing, and collaborative editing in one demonstration. A description of forty years later.',
          children: [
            {
              id: 'operational-transformation',
              name: 'Operational Transformation',
              year: 1989,
              era: 'micro',
              kind: 'concept',
              summary:
                'A way to let several people edit one document at once by transforming each edit against the others so every copy converges. Clarence Ellis and Simon Gibbs introduced it in the GROVE outline editor in 1989, and Google Wave and Google Docs adopted it in 2009.',
            },
          ],
        },
        {
          id: 'wimp',
          name: 'Window, Icon, Menu, Pointer',
          year: 1973,
          era: 'personal',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The four elements of the graphical interface, worked out at PARC. The desktop metaphor is built on them.',
        },
        {
          id: 'hypertext',
          name: 'Hypertext',
          year: 1965,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Ted Nelson’s name for non linear text, and the basic mechanism of the web.',
          children: [
            {
              id: 'hypercard',
              name: 'HyperCard',
              year: 1987,
              era: 'personal',
              kind: 'concept',
              origin: 'USA',
              summary:
                'An Apple application that joined a flat file database, a graphical interface anyone could modify and the HyperTalk language. Bill Atkinson created it, Dan Winkler wrote HyperTalk, and it was released on 11 August 1987 and included free with new Macs. Among the first successful hypermedia systems before the web.',
            },
          ],
        },
        {
          id: 'command-line',
          name: 'Command Line',
          year: 1961,
          era: 'integrated',
          kind: 'concept',
          summary:
            'Send text, get text back. Sixty years on it is still one of the most productive interfaces, because it composes.',
          children: [
            {
              id: 'powershell',
              name: 'PowerShell',
              year: 2006,
              era: 'modern',
              kind: 'language',
              summary:
                'Microsoft’s shell and scripting language, released as Windows PowerShell on 14 November 2006 after Jeffrey Snover’s Monad Manifesto. It became open source and cross platform in August 2016.',
            },
          ],
        },
      ],
    },
    {
      id: 'thunderbolt',
      name: 'Thunderbolt',
      year: 2011,
      era: 'modern',
      kind: 'component',
      origin: 'USA',
      summary:
        'PCI Express and DisplayPort on one cable with power, developed by Intel with Apple as Light Peak and first sold in the MacBook Pro on 24 February 2011. From version 3 it uses the USB-C connector.',
      children: [
        {
          id: 'thunderbolt-5',
          name: 'Thunderbolt 5',
          year: 2024,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'Intel’s peripheral interface over USB-C using PAM-3 signalling for 80 Gbps of bidirectional bandwidth, up to 120 Gbps for displays through Bandwidth Boost and up to 240 watts of power delivery. Announced in September 2023, it began shipping in laptops and docks in 2024.',
        },
      ],
    },
    {
      id: 'buses',
      name: 'Buses and Interconnects',
      era: 'personal',
      kind: 'group',
      summary: 'The slots, lanes and cables that connect a processor to everything else.',
      children: [
        {
          id: 'pci',
          name: 'PCI',
          year: 1992,
          era: 'personal',
          kind: 'component',
          origin: 'USA',
          summary:
            'Intel’s local bus for expansion cards, independent of any one processor’s own bus. It displaced ISA and VESA Local Bus slots in PCs, replaced NuBus in the Power Macintosh, and stayed the standard card slot until PCI Express.',
          children: [
            {
              id: 'pci-express',
              name: 'PCI Express',
              year: 2003,
              era: 'modern',
              kind: 'component',
              summary:
                'PCI rebuilt as serial point to point lanes instead of a shared parallel bus. PCI-SIG published version 1.0a in 2003; it replaced PCI, PCI-X and AGP and now connects graphics cards, network adapters and SSDs.',
              children: [
                {
                  id: 'cxl',
                  name: 'Compute Express Link',
                  year: 2019,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'A cache coherent link built on the PCI Express physical layer, so processors can share memory with accelerators and reach memory beyond the DIMM slots. Version 1.0 came out in March 2019, the month nine companies including Intel, Google and Microsoft formed its consortium.',
                },
                {
                  id: 'ucie',
                  name: 'Universal Chiplet Interconnect Express',
                  year: 2022,
                  era: 'modern',
                  kind: 'component',
                  origin: 'International',
                  summary:
                    'An open standard for connecting chiplets from different makers inside one package, with a protocol layer that carries PCI Express and CXL. Version 1.0 came out on 2 March 2022 from a group that includes AMD, Arm, Intel, Qualcomm, Samsung and TSMC; version 4.0 followed on 12 November 2026.',
                },
                {
                  id: 'pcie-7',
                  name: 'PCIe 7.0',
                  year: 2025,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'The seventh generation of the PCI Express peripheral bus standard, released by PCI-SIG on 11 June 2025. It doubles the raw transfer rate to 128 GT/s for up to 512 GB/s of bidirectional bandwidth across 16 lanes using PAM4 signaling and Flit encoding.',
                },
              ],
            },
          ],
        },
        {
          id: 'usb',
          name: 'USB',
          year: 1996,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'One plug and one protocol for keyboards, mice, printers and drives, with power on the same cable. USB 1.0 came out in January 1996 from seven companies including Intel, Compaq and Microsoft, and replaced serial, parallel and game ports.',
          children: [
            {
              id: 'usb-c',
              name: 'USB-C',
              year: 2014,
              era: 'modern',
              kind: 'component',
              summary:
                'A small reversible 24 pin connector whose specification, revision 1.0, was published in August 2014 to replace the Type-A, Mini and Micro plugs. Besides USB data and power it can carry Thunderbolt, DisplayPort and PCI Express, and it became the usual port on phones and laptops.',
            },
            {
              id: 'usb4',
              name: 'USB4',
              year: 2019,
              era: 'modern',
              kind: 'component',
              summary:
                'The USB specification announced in 2019, based on the Thunderbolt 3 protocol and defined only for USB-C connectors. It shares one link of 20, 40 or 80 Gbit/s by tunnelling USB 3, DisplayPort and PCI Express inside it.',
            },
            {
              id: 'usb-power-delivery',
              name: 'USB Power Delivery',
              year: 2012,
              era: 'modern',
              kind: 'concept',
              summary:
                'The USB specification that lets a charger and a device agree on a higher voltage and current, finished in July 2012 with up to 100 watts over certified cables. Later revisions raised it to 240 watts.',
            },
          ],
        },
        {
          id: 'modbus',
          name: 'Modbus',
          year: 1979,
          era: 'micro',
          kind: 'network',
          summary:
            'A simple, openly published protocol that Modicon wrote in 1979 for its programmable logic controllers. Being royalty free made it the common tongue of factory equipment, first on serial lines and later over TCP/IP.',
          children: [
            {
              id: 'profibus',
              name: 'Profibus',
              year: 1989,
              era: 'micro',
              kind: 'network',
              origin: 'Germany',
              summary:
                'A fieldbus standard first promoted in 1989 by the German research ministry and then taken up by Siemens for wiring controllers to sensors and drives. Published as type 3 of IEC 61158.',
            },
            {
              id: 'ethercat',
              name: 'EtherCAT',
              year: 2003,
              era: 'modern',
              kind: 'network',
              origin: 'Germany',
              summary:
                'Beckhoff’s Ethernet fieldbus for machine control, built for update cycles of 100 microseconds or less with jitter under a microsecond. Its user group was founded in 2003 and it is standardised in IEC 61158.',
            },
          ],
        },
        {
          id: 'can-bus',
          name: 'CAN bus',
          year: 1986,
          era: 'micro',
          kind: 'network',
          origin: 'Germany',
          summary:
            'Bosch’s message based bus for letting the microcontrollers in a car share one pair of wires, begun in 1983 and released at the SAE conference in 1986. When two devices transmit at once the higher priority frame wins, and it spread well beyond cars.',
        },
      ],
    },
  ],
}
