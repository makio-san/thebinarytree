import type { ComputerDatum } from '../types'

/**
 * Portable and mobile computing, from the Dynabook sketch to the watch.
 */
export const mobile: ComputerDatum = {
  id: 'mobile',
  name: 'Portable and Mobile',
  era: 'mobile',
  kind: 'group',
  summary:
    'The computer moving from the desk to the bag, and from the bag to the pocket. Alan Kay described it in 1972; it arrived thirty five years later.',
  children: [
    {
      id: 'dynabook',
      name: 'Dynabook',
      year: 1972,
      era: 'mobile',
      kind: 'concept',
      origin: 'USA',
      summary:
        'Alan Kay’s description of a thin, wireless, touch driven personal computer a child could carry. Never built, but the target for every portable device since.',
      facts: ['The first full description of the tablet'],
    },
    {
      id: 'portables',
      name: 'Portable Computers',
      era: 'mobile',
      kind: 'group',
      summary: 'Heavy but movable, and then genuinely light.',
      children: [
        {
          id: 'ibm-5100',
          name: 'IBM 5100',
          year: 1975,
          era: 'personal',
          kind: 'machine',
          origin: 'USA',
          summary: 'A 25 kilogram portable computer with a screen and tape storage.',
        },
        {
          id: 'osborne-1',
          name: 'Osborne 1',
          year: 1981,
          era: 'personal',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first commercially successful portable: 11 kilograms, a 5 inch screen, and the shape of a suitcase.',
        },
        {
          id: 'grid-compass',
          name: 'GRiD Compass',
          year: 1982,
          era: 'personal',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first clamshell design, with the lid as the screen. NASA flew it on the Space Shuttle.',
          children: [
            {
              id: 'toshiba-t1100',
              name: 'Toshiba T1100',
              year: 1985,
              era: 'personal',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'Described by Toshiba as the world’s first mass-market laptop. It matched the original IBM PC desktop: a 4.77 MHz 80C88, 256 KB of memory, floppy disks and no hard drive, for 1,899 dollars. Named an IEEE Milestone in 2009.',
            },
            {
              id: 'thinkpad-700c',
              name: 'IBM ThinkPad 700C',
              year: 1992,
              era: 'modern',
              kind: 'machine',
              origin: 'USA / Japan',
              summary:
                'A black box, a red pointing stick, and a colour screen. It became the benchmark for the business laptop.',
            },
          ],
        },
        {
          id: 'netbook',
          name: 'Netbook',
          year: 2007,
          era: 'modern',
          kind: 'machine',
          origin: 'Taiwan',
          summary:
            'The small cheap laptop wave that started with the Asus Eee PC, and disappeared when tablets arrived.',
        },
      ],
    },
    {
      id: 'handhelds',
      name: 'Handhelds',
      era: 'mobile',
      kind: 'group',
      summary: 'Pocket devices for notes and appointments.',
      children: [
        {
          id: 'psion-organiser',
          name: 'Psion Organiser',
          year: 1984,
          era: 'mobile',
          kind: 'device',
          origin: 'England',
          summary:
            'Billed as the world’s first practical pocket computer: an 8-bit Hitachi processor, a one line display and an alphabetical keypad under a sliding cover. Its 1986 successor, the Organiser II, combined a diary and an address book and is counted as the first usable PDA.',
          children: [
            {
              id: 'psion-series-5',
              name: 'Psion Series 5',
              year: 1997,
              era: 'mobile',
              kind: 'device',
              origin: 'England',
              summary:
                'A clamshell whose keyboard slides forward as it opens, to brace the touch screen, running Psion’s EPOC operating system, later renamed Symbian OS. An 18 MHz ARM710 processor ran for 10 to 20 hours on two AA batteries.',
              children: [
                {
                  id: 'symbian',
                  name: 'Symbian',
                  year: 1998,
                  era: 'mobile',
                  kind: 'os',
                  origin: 'England',
                  summary:
                    'Grown out of EPOC, the first widespread smartphone operating system. It dominated the market in the mid 2000s.',
                },
              ],
            },
          ],
        },
        {
          id: 'newton',
          name: 'Apple Newton MessagePad',
          year: 1993,
          era: 'mobile',
          kind: 'device',
          origin: 'USA',
          summary:
            'The first mass market device with handwriting recognition. The recognition worked badly enough to be mocked, but it pushed ARM and the PDA idea forward.',
        },
        {
          id: 'palm-pilot',
          name: 'Palm Pilot',
          year: 1996,
          era: 'mobile',
          kind: 'device',
          origin: 'USA',
          summary:
            'A device that did few things well. Graffiti input and desktop synchronisation finally made the PDA sell.',
          children: [
            {
              id: 'palm-os',
              name: 'Palm OS',
              year: 1996,
              era: 'mobile',
              kind: 'os',
              summary:
                'The operating system Palm wrote in 1996 for its handhelds, built around a touchscreen and a small suite of personal information apps. Later versions ran smartphones and were renamed Garnet OS, and Palm left it for webOS in 2009.',
            },
          ],
        },
        {
          id: 'amazon-kindle',
          name: 'Amazon Kindle',
          year: 2007,
          era: 'mobile',
          kind: 'device',
          origin: 'USA',
          summary:
            'An E Ink reader from Amazon’s Lab126 that went on sale on 19 November 2007 and bought books over its own wireless connection. It turned e-books from a niche into a mass market.',
        },
      ],
    },
    {
      id: 'phones',
      name: 'Phones',
      era: 'mobile',
      kind: 'group',
      summary: 'The telephone turning into a computer.',
      children: [
        {
          id: 'motorola-dynatac',
          name: 'Motorola DynaTAC 8000X',
          year: 1983,
          era: 'mobile',
          kind: 'device',
          origin: 'USA',
          summary:
            'The first commercially available handheld cellular phone: unveiled in March 1983, approved by the FCC that September, and on sale from 1984 for 3,995 dollars. About a kilogram, with 30 minutes of talk time.',
        },
        {
          id: 'ibm-simon',
          name: 'IBM Simon',
          year: 1994,
          era: 'mobile',
          kind: 'device',
          origin: 'USA',
          summary:
            'Generally counted as the first smartphone, with a touch screen, fax, and email. It was only sold for six months.',
        },
        {
          id: 'nokia-9000',
          name: 'Nokia 9000 Communicator',
          year: 1996,
          era: 'mobile',
          kind: 'device',
          origin: 'Finland',
          summary:
            'A phone that opened to a keyboard and a wide screen, on sale from August 1996. One of the earliest smartphones, after the IBM Simon, with email, fax and a web browser over a 9.6 kbit/s GSM data link.',
          children: [
            {
              id: 'nokia-3310',
              name: 'Nokia 3310',
              year: 2000,
              era: 'mobile',
              kind: 'device',
              origin: 'Finland',
              summary: 'Became an icon for durability and battery life, with 126 million sold.',
            },
          ],
        },
        {
          id: 'blackberry',
          name: 'BlackBerry',
          year: 1999,
          era: 'mobile',
          kind: 'device',
          origin: 'Canada',
          summary:
            'Push email and a real keyboard. The device that started the habit of checking your pocket at work.',
        },
        {
          id: 'iphone',
          name: 'iPhone',
          year: 2007,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary:
            'A multi-touch screen with no stylus, and a full browser. Handing the keypad over to software rebuilt the whole industry.',
          facts: ['Capacitive multi-touch screen', 'The App Store followed a year later, in 2008'],
          children: [
            {
              id: 'app-store',
              name: 'App Store',
              year: 2008,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Distributing software centrally, in small packages. It changed the economics of software.',
            },
            {
              id: 'htc-dream',
              name: 'HTC Dream',
              year: 2008,
              era: 'modern',
              kind: 'device',
              origin: 'Taiwan',
              summary:
                'The first phone to run Android. The open platform model took most of the market within a few years.',
              children: [
                {
                  id: 'samsung-galaxy-s',
                  name: 'Samsung Galaxy S',
                  year: 2010,
                  era: 'modern',
                  kind: 'device',
                  origin: 'South Korea',
                  summary:
                    'The first phone of the Galaxy S line, an Android handset with a 4 inch Super AMOLED screen, released on 4 June 2010. The line made Samsung the largest maker of smartphones and the main rival to the iPhone.',
                },
              ],
            },
            {
              id: 'ipad',
              name: 'iPad',
              year: 2010,
              era: 'modern',
              kind: 'device',
              origin: 'USA',
              summary:
                'Apple’s 9.7 inch touch screen tablet, announced on 27 January 2010 and on sale from 3 April. Microsoft’s Tablet PC had come nine years earlier; the iPad sold three million in its first 80 days.',
            },
            {
              id: 'siri',
              name: 'Siri',
              year: 2011,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A voice assistant spun off from SRI International in 2007, sold as a free iPhone app, bought by Apple in April 2010 and built into the iPhone 4S in October 2011. It made talking to a phone ordinary, and Google Now, Cortana and Alexa followed.',
            },
          ],
        },
        {
          id: 'qi',
          name: 'Qi',
          year: 2010,
          era: 'modern',
          kind: 'component',
          summary:
            'An open standard for charging a phone by laying it on a pad, using magnetic induction. The Wireless Power Consortium launched Qi 1.0 in September 2010 with the first certified products, and by 2023 more than 350 manufacturers, Apple and Samsung among them, worked with it.',
        },
        {
          id: 'windows-phone',
          name: 'Windows Phone',
          year: 2010,
          era: 'mobile',
          kind: 'os',
          summary:
            'Microsoft’s smartphone system, launched in October 2010 with Windows Phone 7 as the successor to Windows Mobile and Zune. Windows Phone 8 swapped its Windows CE based kernel for the Windows NT kernel in 2012.',
        },
      ],
    },
    {
      id: 'wearables',
      name: 'Wearable and Embedded',
      era: 'modern',
      kind: 'group',
      summary: 'Where the computer disappears.',
      children: [
        {
          id: 'ubiquitous-computing',
          name: 'Ubiquitous Computing',
          year: 1988,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Mark Weiser’s idea at PARC: the best technology is the technology you do not notice. The internet of things continues it.',
        },
        {
          id: 'pebble',
          name: 'Pebble',
          year: 2013,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary:
            'An e-paper smartwatch funded on Kickstarter in 2012, then the most funded project in its history, which began shipping in January 2013. It showed notifications from a connected phone and ran downloadable apps.',
        },
        {
          id: 'apple-watch',
          name: 'Apple Watch',
          year: 2015,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary: 'The product that took the wrist worn computer mainstream.',
        },
        {
          id: 'apple-vision-pro',
          name: 'Apple Vision Pro',
          year: 2024,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary:
            'A head worn computer driven by eyes and hands instead of controllers, showing the room through cameras. Released in the US in February 2024, and Apple’s first new product category since the Watch.',
        },
        {
          id: 'beagleboard',
          name: 'BeagleBoard',
          year: 2008,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary:
            'A low power open source single board computer from Texas Instruments, with Digi-Key and Newark element14, introduced on 28 July 2008. It was built to show off the OMAP3530 system on a chip and to teach open hardware and software in colleges.',
        },
        {
          id: 'raspberry-pi',
          name: 'Raspberry Pi',
          year: 2012,
          era: 'modern',
          kind: 'machine',
          origin: 'England',
          summary:
            'A 35 dollar single board computer built to revive programming in schools. The spirit of the BBC Micro, on an ARM processor.',
          facts: ['Over 75 million sold by March 2026', 'The best-selling British computer since 2015'],
          children: [
            {
              id: 'rp2040',
              name: 'RP2040',
              year: 2021,
              era: 'modern',
              kind: 'processor',
              summary:
                'The first chip designed by Raspberry Pi, a dual core Arm Cortex-M0+ microcontroller launched on 21 January 2021 on the 4 dollar Raspberry Pi Pico board. Its successor is the RP2350.',
              children: [
                {
                  id: 'rp2350',
                  name: 'RP2350',
                  year: 2024,
                  era: 'modern',
                  kind: 'processor',
                  summary:
                    'Raspberry Pi’s second generation 32-bit microcontroller, launched in August 2024 on the 5 dollar Raspberry Pi Pico 2 board. It pairs dual Arm Cortex-M33 cores with dual open source Hazard3 RISC-V cores designed by Luke Wren on the same silicon, letting firmware choose either architecture at boot.',
                },
              ],
            },
          ],
        },
        {
          id: 'arduino',
          name: 'Arduino',
          year: 2005,
          era: 'modern',
          kind: 'machine',
          origin: 'Italy',
          summary:
            'An open hardware board so that people who are not electronics engineers can program a microcontroller.',
          children: [
            {
              id: 'esp32',
              name: 'ESP32',
              year: 2016,
              era: 'modern',
              kind: 'processor',
              summary:
                'A family of low cost microcontrollers from Espressif Systems with Wi-Fi and Bluetooth built in, launched on 6 September 2016 as the successor to the ESP8266. An Arduino core supports it, and many Arduino-style boards are built around it.',
            },
          ],
        },
      ],
    },
  ],
}
