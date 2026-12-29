import type { ComputerDatum } from '../types'

/**
 * Games and consoles.
 *
 * Not a footnote to the hardware branches. Games drove consumer 3D graphics,
 * which produced the GPU, which is what machine learning now runs on. The line
 * from Spacewar to a datacentre full of accelerators is short and direct.
 */
export const games: ComputerDatum = {
  id: 'games',
  name: 'Games and Consoles',
  era: 'personal',
  kind: 'group',
  summary:
    'Not a footnote. Games drove consumer 3D hardware, which became the GPU, which is what machine learning runs on today.',
  children: [
    {
      id: 'early-games',
      name: 'Before the Industry',
      era: 'transistor',
      kind: 'group',
      summary: 'Games written because a machine was sitting there.',
      children: [
        {
          id: 'nimrod',
          name: 'Nimrod',
          year: 1951,
          era: 'tube',
          kind: 'machine',
          origin: 'England',
          summary:
            'A cabinet built for an exhibition to play the game of Nim. Probably the first machine made specifically to play a game in public.',
        },
        {
          id: 'tennis-for-two',
          name: 'Tennis for Two',
          year: 1958,
          era: 'transistor',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A side-on tennis game with real ball physics on an oscilloscope, built for a laboratory open day.',
        },
        {
          id: 'ohh-mummy',
          name: 'Text Adventures',
          year: 1976,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Colossal Cave Adventure: a world described in prose and navigated by typing. It made the parser a game mechanic and started interactive fiction.',
          children: [
            {
              id: 'zork',
              name: 'Zork',
              year: 1977,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Written on a PDP-10, then squeezed onto home machines by compiling to a small virtual machine. Portability solved the way it usually is.',
            },
            {
              id: 'rogue',
              name: 'Rogue',
              year: 1980,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A dungeon generated fresh each time, with permanent death. An entire genre still carries its name.',
              children: [
                {
                  id: 'hack',
                  name: 'Hack',
                  year: 1984,
                  era: 'personal',
                  kind: 'concept',
                  summary:
                    'Begun in 1982 by Jay Fenlason and three friends at Lincoln-Sudbury Regional High School, and released on Usenet in a greatly extended version by Andries Brouwer in 1984. It added shops and many more monsters, items and spells.',
                  children: [
                    {
                      id: 'nethack',
                      name: 'NetHack',
                      year: 1987,
                      era: 'personal',
                      kind: 'concept',
                      summary:
                        'A fork of Hack first released on 28 July 1987 and developed ever since by a team that works together over the internet. One of the oldest games still in active development, and an influence on Diablo.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'tetris',
          name: 'Tetris',
          year: 1984,
          era: 'personal',
          kind: 'concept',
          origin: 'USSR',
          summary:
            'A falling block puzzle Alexey Pajitnov wrote in his spare time at the Dorodnitsyn Computing Center in Moscow, on an Elektronika 60 with pieces drawn in brackets. Around 220 versions have since shipped on at least 70 platforms.',
        },
      ],
    },
    {
      id: 'arcade',
      name: 'Arcade',
      era: 'micro',
      kind: 'group',
      summary: 'Purpose built hardware, one game per cabinet.',
      children: [
        {
          id: 'computer-space',
          name: 'Computer Space',
          year: 1971,
          era: 'micro',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first coin-operated video game, built entirely from discrete logic with no processor at all. Too complicated to catch on.',
        },
        {
          id: 'pong',
          name: 'Pong',
          year: 1972,
          era: 'micro',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Also no processor, just logic gates. Simple enough that anyone could play without instructions, which was the whole lesson.',
        },
        {
          id: 'space-invaders',
          name: 'Space Invaders',
          year: 1978,
          era: 'micro',
          kind: 'machine',
          origin: 'Japan',
          summary:
            'Ran on an Intel 8080. The difficulty curve was an accident of the hardware speeding up as sprites were destroyed, and it was kept.',
          facts: ['The speed-up was a hardware limitation that became a design feature'],
        },
        {
          id: 'pac-man',
          name: 'Pac-Man',
          year: 1980,
          era: 'micro',
          kind: 'machine',
          origin: 'Japan',
          summary:
            'Four ghosts with four different pursuit rules, which is why the maze feels like it has intent.',
        },
        {
          id: 'donkey-kong',
          name: 'Donkey Kong',
          year: 1981,
          era: 'micro',
          kind: 'machine',
          origin: 'Japan',
          summary: 'Told a story through screens rather than text, and made the platform game a form.',
        },
        {
          id: 'mame',
          name: 'MAME',
          year: 1997,
          era: 'modern',
          kind: 'concept',
          summary:
            'A free and open source emulator that recreates arcade hardware in software so the games are not lost. Nicola Salmoria made the first public release on 5 February 1997, and it now documents over 32,000 systems.',
        },
      ],
    },
    {
      id: 'consoles',
      name: 'Home Consoles',
      era: 'personal',
      kind: 'group',
      summary: 'A computer sold as a toy, and cheap because it only had to do one thing.',
      children: [
        {
          id: 'odyssey',
          name: 'Magnavox Odyssey',
          year: 1972,
          era: 'micro',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first home console. No processor and no sound; plastic overlays taped to the television supplied the graphics.',
        },
        {
          id: 'atari-2600',
          name: 'Atari 2600',
          year: 1977,
          era: 'personal',
          kind: 'machine',
          origin: 'USA',
          summary:
            'A 6507 with 128 bytes of RAM and no frame buffer: the program had to draw each scanline as the beam passed. Interchangeable cartridges created the software market.',
          facts: ['128 bytes of RAM', 'Graphics were generated in step with the electron beam'],
          children: [
            {
              id: 'video-game-crash',
              name: 'The 1983 Crash',
              year: 1983,
              era: 'personal',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Unchecked cartridge quality collapsed consumer trust and the North American market with it. Every console since has controlled what may be published on it.',
            },
          ],
        },
        {
          id: 'nes',
          name: 'Nintendo Entertainment System',
          year: 1983,
          era: 'personal',
          kind: 'machine',
          origin: 'Japan',
          summary:
            'Rebuilt the market after the crash with a licensing lockout chip and a dedicated graphics processor. 6502 derived, with hardware scrolling and sprites.',
          children: [
            {
              id: 'super-mario-bros',
              name: 'Super Mario Bros.',
              year: 1985,
              era: 'personal',
              kind: 'concept',
              origin: 'Japan',
              summary:
                'Nintendo’s side scrolling platformer for the NES, directed by Shigeru Miyamoto. Its first level, World 1-1, was built as a tutorial for platform play, and it started the Super Mario series.',
            },
            {
              id: 'game-boy',
              name: 'Game Boy',
              year: 1989,
              era: 'micro',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'Beat colour rivals with battery life and a huge library. Deliberately weaker hardware, and it outsold everything.',
            },
            {
              id: 'snes',
              name: 'Super Nintendo',
              year: 1990,
              era: 'modern',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'A 65C816 with hardware sprite rotation and scaling. Cartridges could add chips of their own, including one for 3D.',
            },
            {
              id: 'wii',
              name: 'Wii',
              year: 2006,
              era: 'modern',
              kind: 'device',
              summary:
                'Nintendo’s home console, released in North America on 19 November 2006 as the successor to the GameCube. Its Wii Remote tracked motion, and development was led by Shigeru Miyamoto and Genyo Takeda.',
            },
          ],
        },
        {
          id: 'mega-drive',
          name: 'Sega Mega Drive',
          year: 1988,
          era: 'micro',
          kind: 'machine',
          origin: 'Japan',
          summary: 'A 68000 at home, and the console that made speed a selling point.',
        },
        {
          id: 'playstation',
          name: 'Sony PlayStation',
          year: 1994,
          era: 'modern',
          kind: 'machine',
          origin: 'Japan',
          summary:
            'MIPS based, with hardware 3D and a CD drive. It moved games from sprites to polygons and from cartridges to discs in one step.',
          children: [
            {
              id: 'playstation-2',
              name: 'PlayStation 2',
              year: 2000,
              era: 'modern',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'The best selling console ever made, and a DVD player, which is how it entered many homes.',
              children: [
                {
                  id: 'playstation-3',
                  name: 'PlayStation 3',
                  year: 2006,
                  era: 'modern',
                  kind: 'machine',
                  summary:
                    'Built around the Cell processor that Sony, Toshiba and IBM designed together. It was the first console to use Blu-ray discs and the first with an HDMI port.',
                  children: [
                    {
                      id: 'playstation-4',
                      name: 'PlayStation 4',
                      year: 2013,
                      era: 'modern',
                      kind: 'machine',
                      summary:
                        'Sony left the Cell behind for an AMD chip with eight x86-64 cores, so the console became close to a PC inside.',
                      children: [
                        {
                          id: 'playstation-5',
                          name: 'PlayStation 5',
                          year: 2020,
                          era: 'modern',
                          kind: 'machine',
                          summary:
                            'Sony kept the AMD recipe, now Zen 2 cores and RDNA 2 graphics, and swapped the hard disk for a fast solid state drive, after developers told Mark Cerny that disk speed was holding games back. It launched on 12 November 2020.',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'xbox',
          name: 'Microsoft Xbox',
          year: 2001,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Essentially a PC in a box: x86, an NVIDIA chip, and a hard disk. It brought online play with it as standard.',
          children: [
            {
              id: 'kinect',
              name: 'Kinect',
              year: 2010,
              era: 'modern',
              kind: 'device',
              origin: 'USA',
              summary:
                'A depth-sensing camera for the Xbox 360 that tracked a player’s body with no controller in hand. Built on technology from the Israeli company PrimeSense, shown as Project Natal in 2009 and released on 4 November 2010, it sold eight million units in sixty days.',
              children: [
                {
                  id: 'hololens',
                  name: 'Microsoft HoloLens',
                  year: 2016,
                  era: 'modern',
                  kind: 'device',
                  origin: 'USA',
                  summary:
                    'A mixed reality headset running Windows that lays images over the room around the wearer, with positional tracking that traces back to Kinect. The Development Edition shipped to developers in the United States and Canada on 30 March 2016 for 3,000 dollars, and HoloLens 2 was announced in February 2019.',
                },
              ],
            },
          ],
        },
        {
          id: 'switch',
          name: 'Nintendo Switch',
          year: 2017,
          era: 'modern',
          kind: 'machine',
          origin: 'Japan',
          summary:
            'An ARM tablet that docks to a television, ending the split between handheld and console.',
          children: [
            {
              id: 'nintendo-switch-2',
              name: 'Nintendo Switch 2',
              year: 2025,
              era: 'modern',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'The successor, released in June 2025. Still a hybrid of handheld and docked console, now with 4K output when docked and Joy-Con that attach magnetically.',
            },
          ],
        },
      ],
    },
    {
      id: 'game-tech',
      name: 'Techniques and Engines',
      era: 'modern',
      kind: 'group',
      summary: 'What games had to invent, which everything else then borrowed.',
      children: [
        {
          id: 'sprite',
          name: 'Hardware Sprites',
          year: 1977,
          era: 'personal',
          kind: 'concept',
          summary:
            'Movable images composited by the display hardware, not the processor. It is how 8 bit machines animated anything at all.',
        },
        {
          id: 'scanline-racing',
          name: 'Racing the Beam',
          year: 1977,
          era: 'personal',
          kind: 'concept',
          summary:
            'With no memory for a frame buffer, the program changed registers as the electron beam swept. Programming in step with a moving physical process.',
        },
        {
          id: 'wolfenstein-3d',
          name: 'Ray Casting',
          year: 1992,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Wolfenstein 3D faked 3D by casting one ray per screen column through a 2D map. Fast enough on a 386, and it looked like a room.',
          children: [
            {
              id: 'doom',
              name: 'Doom',
              year: 1993,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Binary space partitioning to decide what to draw, and network play. Distributed as shareware, which is how it got everywhere.',
              children: [
                {
                  id: 'quake',
                  name: 'Quake',
                  year: 1996,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'True polygonal 3D with a client-server network model. It created the market for 3D accelerator cards.',
                },
              ],
            },
          ],
        },
        {
          id: 'opengl',
          name: 'OpenGL',
          year: 1992,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A vendor neutral 3D API from SGI’s IRIS GL. It let one program address any graphics card.',
          children: [
            {
              id: 'metal',
              name: 'Metal',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Apple’s low overhead graphics and compute API, available on iOS devices from 2 June 2014 and on Macs from 2015. It combines what OpenGL and OpenCL did in one API, much like Vulkan and DirectX 12.',
            },
            {
              id: 'direct3d',
              name: 'Direct3D',
              year: 1996,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary: 'Microsoft’s answer, and the API most PC games actually shipped against.',
            },
            {
              id: 'webgl',
              name: 'WebGL',
              year: 2011,
              era: 'modern',
              kind: 'concept',
              summary:
                'OpenGL ES in the browser, with no plugin. It is what draws the tree you are looking at.',
              children: [
                {
                  id: 'gltf',
                  name: 'glTF',
                  year: 2015,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A royalty free Khronos format for delivering 3D scenes and models, with geometry, materials, hierarchy and animation laid out so an application can load them with little processing. It began as WebGL Transmission Format, and Khronos finalized version 1.0 on 19 October 2015.',
                },
                {
                  id: 'webgpu',
                  name: 'WebGPU',
                  year: 2023,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'A W3C API that reaches the GPU through Vulkan, Metal and Direct3D 12, meant to supersede WebGL. Chrome turned it on by default in version 113 in May 2023, which opened the GPU to machine learning on the web as well as graphics.',
                },
                {
                  id: 'webxr',
                  name: 'WebXR',
                  year: 2018,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A W3C browser interface for virtual and augmented reality devices. In 2018 it superseded WebVR, which Vladimir Vukićević of Mozilla first conceived in 2014, so that one interface covers both.',
                },
              ],
            },
            {
              id: 'vulkan',
              name: 'Vulkan',
              year: 2016,
              era: 'modern',
              kind: 'concept',
              summary:
                'A deliberately low level replacement: more work for the programmer, in exchange for the driver not guessing.',
              children: [
                {
                  id: 'spir-v',
                  name: 'SPIR-V',
                  year: 2015,
                  era: 'modern',
                  kind: 'language',
                  summary:
                    'The Khronos Group’s intermediate language for shaders and compute kernels, so that drivers no longer need a full compiler. Version 1.0 was released on 16 November 2015, and in September 2024 Microsoft said Direct3D would adopt it in place of DXIL.',
                },
              ],
            },
            {
              id: 'directx',
              name: 'DirectX',
              year: 1995,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Microsoft\'s set of multimedia and game APIs for Windows, first released in September 1995 as the Windows Game SDK. It gave games direct access to graphics hardware and lent the Xbox its name.',
            },
            {
              id: 'mesa-3d',
              name: 'Mesa 3D',
              year: 1993,
              era: 'network',
              kind: 'component',
              summary:
                'An open source implementation of OpenGL that Brian Paul began in August 1993 and put on the Internet in February 1995. It grew into the home of most GPU drivers on Linux, with Vulkan and OpenCL beside OpenGL, and AMD and Intel ship their official Linux drivers through it.',
            },
            {
              id: 'mantle',
              name: 'Mantle',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'A low overhead rendering API for 3D games that AMD began developing with DICE in 2013, as an alternative to Direct3D and OpenGL. AMD suspended its public development in 2015, and Vulkan was derived from it.',
            },
          ],
        },
        {
          id: 'shader',
          name: 'Programmable Shaders',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          summary:
            'Replace the fixed pipeline with small programs run per vertex and per pixel. The step that turned a graphics card into a general parallel processor.',
          children: [
            {
              id: 'slang',
              name: 'Slang',
              year: 2018,
              era: 'modern',
              kind: 'language',
              origin: 'USA',
              summary:
                'A modular shading language and compiler introduced at SIGGRAPH 2018 by Yong He, Kayvon Fatahalian and Theresa Foley, extending HLSL with generics, interfaces and automatic differentiation. Developed at Carnegie Mellon University and NVIDIA, it compiles to SPIR-V, HLSL, GLSL and CUDA, and moved to open governance under The Khronos Group on 21 November 2024.',
            },
          ],
        },
        {
          id: 'game-engine',
          name: 'Game Engines',
          year: 1998,
          era: 'modern',
          kind: 'concept',
          summary:
            'Unreal and its successors separated the engine from the game, so most studios stopped writing renderers. Now used for film and architecture too.',
          children: [
            {
              id: 'bevy',
              name: 'Bevy',
              year: 2020,
              era: 'modern',
              kind: 'concept',
              summary:
                'A free and open source game engine and application framework written in Rust and built around an entity component system. Carter Anderson announced Bevy 0.1 on 10 August 2020.',
            },
            {
              id: 'godot',
              name: 'Godot',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              origin: 'Argentina',
              summary:
                'An open source game engine under the MIT License. Juan Linietsky and Ariel Manzur developed it in Buenos Aires for several companies in Latin America before its public release in 2014.',
            },
            {
              id: 'roblox',
              name: 'Roblox',
              year: 2006,
              era: 'modern',
              kind: 'concept',
              summary:
                'An online platform where players make and play each other’s games, scripted in Luau, a dialect of Lua. David Baszucki and Erik Cassel developed it from 2004 and released it in 2006.',
            },
            {
              id: 'fortnite',
              name: 'Fortnite',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'An online game from Epic Games, released in 2017, whose battle royale mode for up to 100 players drew more than 125 million players in under a year. Its Creative mode, added in 2018, lets players build worlds of their own.',
            },
            {
              id: 'unreal-engine',
              name: 'Unreal Engine',
              year: 1998,
              era: 'modern',
              kind: 'concept',
              summary:
                'Epic Games’ engine, first developed by Tim Sweeney from 1995 for the 1998 shooter Unreal. Written in C++, it spread to other genres and to film and television production.',
            },
            {
              id: 'unity-engine',
              name: 'Unity',
              year: 2005,
              era: 'modern',
              kind: 'concept',
              summary:
                'A cross platform game engine from Unity Technologies, announced and released in June 2005 at Apple’s developer conference as a Mac OS X engine.',
            },
          ],
        },
      ],
    },
    {
      id: 'steam',
      name: 'Steam',
      year: 2003,
      era: 'modern',
      kind: 'concept',
      origin: 'USA',
      summary:
        'Valve’s game client, launched in September 2003 to update Valve’s own games, which began selling other studios’ games in late 2005. It made digital distribution the normal way to buy PC games.',
      children: [
        {
          id: 'proton',
          name: 'Proton',
          year: 2018,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'Valve’s compatibility layer, built with CodeWeavers on a patched Wine, that runs Windows games on Linux through Steam Play. First released on 21 August 2018, it made Linux gaming and the Steam Deck practical.',
        },
        {
          id: 'steam-deck',
          name: 'Steam Deck',
          year: 2022,
          era: 'modern',
          kind: 'device',
          origin: 'USA',
          summary:
            'Valve’s handheld gaming computer, released in February 2022, with a custom AMD chip and the Linux based SteamOS. Proton lets it play Windows games from the Steam store.',
        },
      ],
    },
  ],
}
