import { group, item } from '../build'

/**
 * Technology that lets people with disabilities read, hear, speak and use
 * computers: reading machines and speech synthesizers, text telephones and
 * captions, screen readers, and the rules that make the web usable without
 * sight. Much of it is software the rest of the tree now depends on, since a
 * screen reader reads through the accessibility interfaces of the operating
 * system.
 *
 * Parents follow descent where the sources show it. Where a later screen reader
 * only answered an earlier one, it sits beside it in the group, not under it.
 */
export const accessibility = group(
  'accessibility',
  'Accessibility Technology',
  'integrated',
  'Machines that let people with disabilities read, hear, speak and use computers, from text telephones and reading machines to the screen reader built into every phone.',
  [
    group(
      'access-reading-speech',
      'Reading and Speech Machines',
      'integrated',
      'Devices that turn print into touch or speech, and text into a voice, for people who cannot see a page or cannot speak.',
      [
        item(
          'optacon',
          'Optacon',
          1971,
          'integrated',
          'device',
          'The OPtical to TActile CONverter let blind people read ordinary print: a small camera scanned the line and a pad of pins drew each letter under a fingertip. John Linvill of Stanford conceived it and developed it with Stanford Research Institute, and Telesensory Systems made it from 1971 to 1996.',
          { origin: 'USA' },
        ),
        item(
          'kurzweil-reading-machine',
          'Kurzweil Reading Machine',
          1976,
          'micro',
          'machine',
          'The first machine to read printed books aloud, unveiled on 13 January 1976 at a press conference with the National Federation of the Blind. It joined omni-font character recognition to a CCD flatbed scanner and a text-to-speech synthesizer, and it covered a whole tabletop.',
          { origin: 'USA' },
        ),
        item(
          'dectalk',
          'DECtalk',
          1983,
          'micro',
          'device',
          'Digital Equipment Corporation’s text-to-speech synthesizer, announced in December 1983 and delivered from early 1984, built largely on Dennis Klatt’s work at MIT. Stephen Hawking used a version of its voice for years and came to be identified with it.',
          { origin: 'USA' },
        ),
      ],
    ),
    group(
      'access-deaf-text',
      'Text Telephones and Captions',
      'transistor',
      'Spoken communication put into text, first over the telephone line and then on the television screen, for deaf and hard of hearing people.',
      [
        item(
          'tty-tdd',
          'Telecommunications Device for the Deaf',
          1964,
          'transistor',
          'device',
          'A teleprinter that types over an ordinary phone line, so deaf people could make calls. In 1964 the deaf physicist Robert Weitbrecht, James Marsters and Andrew Saks founded APCOM to build an acoustic coupler, and they put old teleprinters from the Department of Defense and junkyards back to work with it.',
          { origin: 'USA' },
        ),
        item(
          'closed-captioning',
          'Closed Captioning',
          1980,
          'micro',
          'concept',
          'The text of a programme’s sound, carried hidden in line 21 of the television signal and shown only through a decoder. First demonstrated in December 1971, given line 21 by the FCC in 1976, and broadcast on a regular schedule in the United States from 16 March 1980.',
          { origin: 'USA' },
        ),
      ],
    ),
    group(
      'screen-readers',
      'Screen Readers',
      'personal',
      'Software that reads what is on a computer screen aloud or sends it to a braille display, so blind people can use the same computers as everyone else.',
      [
        item(
          'ibm-screen-reader',
          'IBM Screen Reader',
          1984,
          'personal',
          'concept',
          'Jim Thatcher and Jesse Wright, a blind mathematician, turned IBM’s SAID talking terminal prototype into PC-SAID for the IBM PC, released in 1984 as IBM Screen Reader. Its name became the name of the whole class of software.',
          { origin: 'USA' },
        ),
        item(
          'jaws',
          'JAWS',
          1989,
          'personal',
          'concept',
          'Job Access With Speech, written for MS-DOS by Ted Henter, who had lost his sight in a car accident, and Rex Skipper, and first released in 1989. JAWS for Windows 1.0 followed in January 1995, and WebAIM’s 2026 survey still found it the most used desktop screen reader.',
        ),
        item(
          'voiceover',
          'VoiceOver',
          2005,
          'modern',
          'concept',
          'Apple’s screen reader, built into Mac OS X 10.4 Tiger in 2005 and added to iOS with the iPhone 3GS in 2009. It made the screen reader part of the operating system rather than something bought separately.',
          { origin: 'USA' },
        ),
        item(
          'nvda',
          'NVDA',
          2006,
          'modern',
          'concept',
          'NonVisual Desktop Access, a free and open source screen reader for Windows written in Python. Michael Curran began it in April 2006 because commercial screen readers cost so much; it is now the second most used, and especially common in developing countries.',
        ),
      ],
    ),
    group(
      'web-accessibility',
      'Web Accessibility Standards',
      'network',
      'The rules that tell web authors how to make pages usable by people who cannot see, hear or use a mouse.',
      [
        item(
          'wcag-1',
          'WCAG 1.0',
          1999,
          'network',
          'concept',
          'The W3C’s first Web Content Accessibility Guidelines, a Recommendation from 5 May 1999, with 14 guidelines and 65 checkpoints. They grew out of the guidelines Gregg Vanderheiden first compiled in January 1995.',
          {
            children: [
              item(
                'wcag-2',
                'WCAG 2.0',
                2008,
                'modern',
                'concept',
                'The second version, published in December 2008 and organised around four principles: perceivable, operable, understandable and robust, each with testable success criteria. It became the ISO standard ISO/IEC 40500 in 2012, and WCAG 2.2 followed in October 2023.',
              ),
            ],
          },
        ),
      ],
    ),
  ],
)
