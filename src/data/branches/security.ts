import type { ComputerDatum } from '../types'

/**
 * Cryptography and security. The one branch where the adversary is part of the
 * design, which is why almost everything here is defined by what it survives
 * rather than by what it does.
 */
export const security: ComputerDatum = {
  id: 'security',
  name: 'Cryptography and Security',
  era: 'network',
  kind: 'group',
  summary:
    'The one branch designed against an adversary, so everything here is defined by what it survives rather than by what it does.',
  children: [
    {
      id: 'classical-crypto',
      name: 'Before Computers',
      era: 'mechanical',
      kind: 'group',
      summary: 'Ciphers done by hand, and then by machine.',
      children: [
        {
          id: 'caesar-cipher',
          name: 'Substitution Ciphers',
          year: -50,
          era: 'mechanical',
          kind: 'concept',
          summary:
            'Shift or shuffle the alphabet. Broken by letter frequency, which is the first cryptanalysis anyone works out.',
        },
        {
          id: 'vigenere',
          name: 'Vigenère Cipher',
          year: 1553,
          era: 'mechanical',
          kind: 'concept',
          origin: 'Italy',
          summary:
            'A repeating key shifts each letter differently. Held its reputation as unbreakable for three centuries before the key length proved findable.',
        },
        {
          id: 'one-time-pad',
          name: 'One-Time Pad',
          year: 1917,
          era: 'mechanical',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A truly random key as long as the message, used once. Frank Miller described it in 1882 and it was reinvented in 1917, when Gilbert Vernam built the XOR cipher and Joseph Mauborgne saw that a random, never reused key made it unbreakable. The only cipher proven unbreakable, and almost unusable for exactly the reason that makes it so.',
        },
        {
          id: 'enigma',
          name: 'Enigma',
          year: 1918,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Germany',
          summary:
            'Rotor machine giving a different substitution for every letter. Broken through operator habit and the fact that no letter ever encoded to itself.',
          facts: ['No letter ever mapped to itself, which narrowed the search enormously'],
        },
        {
          id: 'lorenz',
          name: 'Lorenz Cipher',
          year: 1941,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Germany',
          summary:
            'Teleprinter cipher for German High Command traffic, far stronger than Enigma. Broken first by hand and then with the Robinson machines and the Colossus computers, so cryptanalysis is what built the first electronic computers.',
        },
      ],
    },
    {
      id: 'symmetric',
      name: 'Symmetric Cryptography',
      era: 'network',
      kind: 'group',
      summary: 'Both sides hold the same key. Fast, and the key has to get there somehow.',
      children: [
        {
          id: 'des',
          name: 'DES',
          year: 1977,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'An IBM cipher based on Horst Feistel’s Lucifer, published as a US federal standard in January 1977. The open academic scrutiny it received shaped the modern understanding of block ciphers. Its 56 bit key was arguably too short on the day it shipped, and the EFF’s DES cracker broke it by brute force in 1998.',
        },
        {
          id: 'aes',
          name: 'AES',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          origin: 'Belgium',
          summary:
            'Chosen by open competition over five years, which is now how ciphers get standardised. Implemented in hardware on essentially every processor.',
          facts: ['Selected from fifteen public candidates', 'Instructions for it are built into modern CPUs'],
          children: [
            {
              id: 'ascon',
              name: 'Ascon',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              summary:
                'A family of lightweight authenticated encryption and hash algorithms designed in 2014 for resource-constrained devices such as sensors and microcontrollers. NIST selected it in 2023 and published it as the federal standard NIST SP 800-232 in August 2025.',
            },
          ],
        },
        {
          id: 'chacha20',
          name: 'ChaCha20',
          year: 2008,
          era: 'modern',
          kind: 'concept',
          summary:
            'A stream cipher that is fast in software without special instructions, which is why phones and embedded devices use it.',
          children: [
            {
              id: 'wireguard',
              name: 'WireGuard',
              year: 2015,
              era: 'modern',
              kind: 'network',
              summary:
                'A small, fast VPN protocol built on Curve25519, ChaCha20 and Poly1305, merged into Linux 5.6 in March 2020. It was designed to be lighter and faster than IPsec and OpenVPN.',
            },
          ],
        },
        {
          id: 'kerberos',
          name: 'Kerberos',
          year: 1989,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Ticket based network login built at MIT for Project Athena on the Needham and Schroeder protocol. Version 4, the first public one, came out in January 1989; version 5 is the default sign in for Windows domains.',
        },
      ],
    },
    {
      id: 'public-key',
      name: 'Public Key Cryptography',
      era: 'network',
      kind: 'group',
      summary:
        'Two different keys, one publishable. It solved the problem of talking privately to someone you have never met, which is the problem the internet has.',
      children: [
        {
          id: 'mix-network',
          name: 'Mix Network',
          year: 1981,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Chains of servers that each strip one layer of public key encryption and shuffle the messages before passing them on, so no one can link sender to receiver. David Chaum described it in 1981, and onion routing and Tor grew from it.',
        },
        {
          id: 'diffie-hellman',
          name: 'Diffie-Hellman Key Exchange',
          year: 1976,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Two parties agree a shared secret over a channel anyone can read. Published openly, which was itself a break with how cryptography had always been done.',
          children: [
            {
              id: 'signal-protocol',
              name: 'Signal Protocol',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'A cryptographic protocol for end to end encrypted messaging and calls. Trevor Perrin and Moxie Marlinspike started it at Open Whisper Systems in 2013 for the TextSecure app, which became Signal, and WhatsApp later adopted it. Its handshake is built on elliptic curve Diffie-Hellman.',
              children: [
                {
                  id: 'messaging-layer-security',
                  name: 'Messaging Layer Security',
                  year: 2023,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'An IETF standard for end to end encrypted group messaging, published as RFC 9420 in July 2023. It is built for groups of tens of thousands of members using many devices each, where pairwise Signal style sessions stop scaling.',
                },
              ],
            },
            {
              id: 'noise-protocol',
              name: 'Noise Protocol Framework',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              summary:
                'Trevor Perrin’s public domain framework for building secure channel protocols out of Diffie-Hellman handshake patterns, with its first specification commit in August 2014. WireGuard, WhatsApp and Slack have used it.',
            },
          ],
        },
        {
          id: 'rsa',
          name: 'RSA',
          year: 1977,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Encryption and signatures from the difficulty of factoring large numbers. It made the certificate, and therefore the padlock in the browser, possible.',
          children: [
            {
              id: 'x509',
              name: 'X.509',
              year: 1988,
              era: 'network',
              kind: 'concept',
              origin: 'International',
              summary:
                'The ITU standard format for public key certificates, first issued in July 1988 alongside the X.500 directory. Every TLS certificate behind HTTPS is an X.509 certificate.',
              children: [
                {
                  id: 'certificate-transparency',
                  name: 'Certificate Transparency',
                  year: 2013,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'Public append only logs of every certificate a trusted authority issues, so a wrongly issued one can be spotted. Ben Laurie, Adam Langley and Emilia Kasper began the work at Google in 2011 after the DigiNotar compromise, and it was published as RFC 6962 in 2013.',
                  children: [
                    {
                      id: 'sigstore',
                      name: 'Sigstore',
                      year: 2021,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'A free signing service for open source software, announced by the Linux Foundation in March 2021 with Red Hat, Google and Purdue University as founding members. It swaps long lived signing keys for short lived certificates tied to an identity and records every signature in a public transparency log.',
                      children: [
                        {
                          id: 'slsa',
                          name: 'SLSA',
                          year: 2021,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'Supply-chain Levels for Software Artifacts, a security framework started in 2021 and hosted by the Open Source Security Foundation to protect software builds from tampering. Reaching version 1.0 in April 2023 and 1.2 in November 2025, it defines incremental build levels and signed provenance attestations so consumers can verify how an artifact was produced.',
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'c2pa',
                  name: 'C2PA (Content Credentials)',
                  year: 2022,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'An open standard for attaching signed records to images, video and audio that say who made them and how they were edited. The Coalition for Content Provenance and Authenticity released version 1.0 of the specification on 26 January 2022.',
                },
              ],
            },
            {
              id: 'homomorphic-encryption',
              name: 'Fully Homomorphic Encryption',
              year: 2009,
              era: 'modern',
              kind: 'concept',
              summary:
                'Encryption that lets a computer calculate on data without decrypting it. The problem was posed in 1978, within a year of RSA, and Craig Gentry described the first plausible fully homomorphic scheme in 2009 using lattice-based cryptography.',
            },
          ],
        },
        {
          id: 'ecc',
          name: 'Elliptic Curve Cryptography',
          year: 1985,
          era: 'micro',
          kind: 'concept',
          summary:
            'The same guarantees with far smaller keys, which matters when the device is a phone or a smartcard.',
          children: [
            {
              id: 'ed25519',
              name: 'Ed25519',
              year: 2011,
              era: 'modern',
              kind: 'concept',
              summary:
                'A fast public key signature system on a twisted Edwards curve, described in a paper dated September 2011 and presented at CHES that year. It signs without fresh randomness, which its authors tied to the collapse of the PlayStation 3 security system, and its code never branches on secret data.',
            },
            {
              id: 'ecdsa',
              name: 'ECDSA',
              year: 1992,
              era: 'micro',
              kind: 'concept',
              origin: 'Canada',
              summary:
                'The Digital Signature Algorithm rebuilt on elliptic curves, so a signature needs a much smaller key. Scott Vanstone proposed it in 1992 in answer to NIST’s call for comments on the first Digital Signature Standard, and it became ANSI X9.62 in 1999 and FIPS 186-2 in 2000.',
            },
            {
              id: 'dual-ec-drbg',
              name: 'Dual_EC_DRBG',
              year: 2006,
              era: 'modern',
              kind: 'concept',
              summary:
                'A random number generator built on elliptic curves that NIST standardized in SP 800-90A around June 2006, despite public warnings that its design allowed a backdoor for whoever held a secret value. In 2013 The New York Times reported documents that appeared to confirm the NSA had one, and NIST withdrew it in 2014.',
            },
          ],
        },
        {
          id: 'pgp',
          name: 'PGP',
          year: 1991,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Strong encryption as a program anyone could download, which led to a criminal investigation of its author for arms export. Publishing the source as a book made the point.',
          children: [
            {
              id: 'gnupg',
              name: 'GNU Privacy Guard',
              year: 1999,
              era: 'modern',
              kind: 'concept',
              summary:
                'A free replacement for PGP that follows the OpenPGP standard, written by Werner Koch and first released on 7 September 1999 as part of the GNU Project. Modern PGP versions interoperate with it.',
            },
          ],
        },
        {
          id: 'post-quantum',
          name: 'Post-Quantum Cryptography',
          year: 2024,
          era: 'modern',
          kind: 'concept',
          summary:
            'Algorithms chosen to survive Shor’s. Being standardised now because traffic recorded today can be decrypted later.',
          children: [
            {
              id: 'ml-kem',
              name: 'ML-KEM (Kyber)',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'A key encapsulation mechanism built on a lattice problem, submitted to NIST as Kyber in 2017. It won the competition for the first post-quantum standard and was published as FIPS 203 in August 2024.',
            },
            {
              id: 'frodokem',
              name: 'FrodoKEM',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'A key encapsulation mechanism built on the plain learning with errors problem over unstructured lattices, chosen to be conservative rather than compact. Submitted to NIST on 30 November 2017, it became a round 3 alternate without being selected; ISO has since standardized it, and Germany’s BSI recommends it for long-term confidentiality.',
            },
            {
              id: 'ml-dsa',
              name: 'ML-DSA',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'The lattice based signature scheme NIST standardised as FIPS 204 in August 2024, from the Dilithium submission of 2017. It is one of the first signature algorithms meant to survive a quantum computer.',
            },
            {
              id: 'slh-dsa',
              name: 'SLH-DSA (SPHINCS+)',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'A post-quantum signature scheme whose security rests only on hash functions. NIST standardised it from the SPHINCS+ submission as FIPS 205 on 13 August 2024.',
            },
            {
              id: 'hqc',
              name: 'HQC (Hamming Quasi-Cyclic)',
              year: 2025,
              era: 'modern',
              kind: 'concept',
              summary:
                'A code based key encapsulation mechanism selected by NIST on 11 March 2025 as its fifth post-quantum algorithm for standardization. Because its security rests on quasi-cyclic syndrome decoding rather than lattices, it serves as an independent backup to ML-KEM.',
            },
          ],
        },
        {
          id: 'webauthn',
          name: 'WebAuthn and Passkeys',
          year: 2019,
          era: 'modern',
          kind: 'concept',
          summary:
            'A W3C Recommendation since March 2019 for signing in to websites with a public key credential held by the device instead of a password. The credentials came to be called passkeys.',
        },
        {
          id: 'verifiable-credentials-2',
          name: 'Verifiable Credentials 2.0',
          year: 2025,
          era: 'modern',
          kind: 'concept',
          summary:
            'A W3C Recommendation published on 15 May 2025 for expressing and cryptographically verifying digital credentials such as licences, degrees and identity claims without contacting the issuer. Version 2.0 adds selective disclosure, credential status and revocation checks, and JOSE and COSE securing mechanisms.',
        },
        {
          id: 'ssh',
          name: 'Secure Shell (SSH)',
          year: 1995,
          era: 'network',
          kind: 'network',
          origin: 'Finland',
          summary:
            'Encrypted remote login that Tatu Ylönen designed in 1995 to replace Telnet, rsh and rlogin, which sent passwords in the clear. SSH-2 became an IETF standard in 2006, and it is now the default way to reach a remote machine.',
          children: [
            {
              id: 'openssh',
              name: 'OpenSSH',
              year: 1999,
              era: 'network',
              kind: 'network',
              summary:
                'A free implementation of the Secure Shell protocol started by OpenBSD developers in September 1999 from Björn Grönvall’s OSSH, itself derived from Tatu Ylönen’s last freely reusable SSH 1.2.12 release. Developed as part of OpenBSD and stripped of restrictive licences, it became the default remote-login suite on Unix-like systems.',
            },
          ],
        },
        {
          id: 'secure-mpc',
          name: 'Secure Multi-Party Computation',
          year: 1982,
          era: 'micro',
          kind: 'concept',
          summary:
            'Lets several parties compute a function of their private inputs without revealing those inputs to each other. Andrew Yao posed it in 1982 with two millionaires comparing wealth, and Goldreich, Micali and Wigderson extended it to many parties in 1987.',
        },
      ],
    },
    {
      id: 'integrity',
      name: 'Hashing and Signatures',
      era: 'network',
      kind: 'group',
      summary: 'Proving something has not changed, without hiding it.',
      children: [
        {
          id: 'md5',
          name: 'MD5',
          year: 1992,
          era: 'modern',
          kind: 'concept',
          summary:
            'Ron Rivest designed it in 1991 to replace MD4, and it was specified in 1992 as RFC 1321. A hash that was everywhere, then shown to allow collisions. Still used for checksums where nobody is attacking, which is a narrower set than people assume.',
        },
        {
          id: 'sha-2',
          name: 'SHA-2',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The hash family holding up the current internet: certificates, package managers, Git object names, Bitcoin.',
          children: [
            {
              id: 'sha-3',
              name: 'SHA-3',
              year: 2015,
              era: 'modern',
              kind: 'concept',
              summary:
                'The hash standard NIST released on 5 August 2015, a subset of the Keccak family designed by Bertoni, Daemen, Peeters and Van Assche. It is built on a sponge construction rather than the structure of SHA-1 and SHA-2.',
            },
          ],
        },
        {
          id: 'merkle-tree',
          name: 'Merkle Tree',
          year: 1979,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Hash the leaves, then hash the hashes. Verifies one item out of millions without reading the rest, which is why Git, BitTorrent and every blockchain use it.',
        },
        {
          id: 'password-hashing',
          name: 'Password Hashing',
          year: 1976,
          era: 'network',
          kind: 'concept',
          summary:
            'Store a slow, salted hash rather than the password. Unix crypt introduced the salt; bcrypt and its successors added deliberate slowness.',
          children: [
            {
              id: 'argon2',
              name: 'Argon2',
              year: 2015,
              era: 'modern',
              kind: 'concept',
              origin: 'Luxembourg',
              summary:
                'A memory hard password hashing function from the University of Luxembourg that won the Password Hashing Competition in 2015. It fills a large block of memory so that guessing passwords on GPUs costs more, and RFC 9106 recommends its Argon2id variant.',
            },
          ],
        },
        {
          id: 'sha-1',
          name: 'SHA-1',
          year: 1995,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The 160 bit hash designed by the NSA and published by NIST as FIPS 180-1 in 1995, revising a 1993 version the NSA withdrew. It was everywhere for two decades, a practical collision was shown in 2017, and NIST wants it gone by 2030.',
        },
      ],
    },
    {
      id: 'systems-security',
      name: 'Systems Security',
      era: 'network',
      kind: 'group',
      summary: 'The failures that keep recurring, and the defences that answer them.',
      children: [
        {
          id: 'tor',
          name: 'Tor',
          year: 2002,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Onion routing came from the US Naval Research Laboratory in the mid 1990s. Paul Syverson, Roger Dingledine and Nick Mathewson launched the alpha of Tor in September 2002: traffic crosses volunteer relays in layers of encryption, so no single point sees both ends.',
        },
        {
          id: 'creeper',
          name: 'Creeper',
          year: 1971,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Bob Thomas wrote it at BBN as an experiment that moved between TENEX machines on the ARPANET, and Ray Tomlinson made a later version that copied itself instead. That self copying version is counted as the first worm, and Reaper, written to remove it, as the first antivirus program.',
        },
        {
          id: 'morris-worm',
          name: 'Morris Worm',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'One of the first worms spread over the internet and the first to draw wide media attention, exploiting a buffer overflow and weak passwords. It led DARPA to fund the CERT Coordination Center at Carnegie Mellon, the first team to use the name computer emergency response team.',
          children: [
            {
              id: 'iloveyou',
              name: 'ILOVEYOU',
              year: 2000,
              era: 'modern',
              kind: 'concept',
              origin: 'Philippines',
              summary:
                'An email worm released on 4 May 2000 that infected tens of millions of Windows computers by getting people to open an attachment from someone in their address book. Charges against its author were dropped because the Philippines had no law against hacking.',
            },
          ],
        },
        {
          id: 'stuxnet',
          name: 'Stuxnet',
          year: 2010,
          era: 'modern',
          kind: 'concept',
          summary:
            'A worm uncovered in June 2010 that reprogrammed Siemens industrial controllers to wreck uranium centrifuges in Iran, using four zero day flaws. It is widely reported to be an American and Israeli weapon, though neither country has admitted it.',
        },
        {
          id: 'wannacry',
          name: 'WannaCry',
          year: 2017,
          era: 'modern',
          kind: 'concept',
          summary:
            'A ransomware worm that encrypted Windows machines in 150 countries in May 2017. It spread through EternalBlue, an NSA exploit leaked a month earlier, mostly on machines missing a patch that already existed.',
        },
        {
          id: 'mirai',
          name: 'Mirai',
          year: 2016,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Malware that turned IP cameras and home routers running Linux into a botnet. Found in August 2016, it drove some of the largest denial of service attacks seen, including the October 2016 attack on Dyn, and its source was then published for anyone to reuse.',
        },
        {
          id: 'notpetya',
          name: 'NotPetya',
          year: 2017,
          era: 'modern',
          kind: 'concept',
          summary:
            'Destructive malware disguised as ransomware, spread on 27 June 2017 through an update of the Ukrainian accounting program M.E.Doc. Most infections were in Ukraine, and the US and UK governments blamed the Russian military intelligence agency, the GRU.',
        },
        {
          id: 'solarwinds-hack',
          name: 'SolarWinds Supply Chain Attack',
          year: 2020,
          era: 'modern',
          kind: 'concept',
          summary:
            'Attackers suspected of working for the Russian government planted code in updates of SolarWinds Orion, network monitoring software, from March 2020, reaching US federal agencies and thousands of other organisations. FireEye found it in December 2020 while investigating the theft of its own tools.',
        },
        {
          id: 'xz-utils-backdoor',
          name: 'XZ Utils Backdoor',
          year: 2024,
          era: 'modern',
          kind: 'concept',
          summary:
            'A backdoor planted in the XZ Utils compression library in February 2024 by "Jia Tan", a contributor who had spent over two years gaining maintainer trust. Andres Freund found it on 29 March 2024, before the affected versions reached most production systems.',
        },
        {
          id: 'buffer-overflow',
          name: 'Buffer Overflow',
          year: 1972,
          era: 'network',
          kind: 'concept',
          summary:
            'Write past the end of an array and you can overwrite the return address. Described in 1972, exploited ever since, and the reason memory safe languages are now a security argument.',
          children: [
            {
              id: 'metasploit',
              name: 'Metasploit',
              year: 2003,
              era: 'modern',
              kind: 'concept',
              summary:
                'A framework for developing and running exploit code against a remote machine, started by H. D. Moore in 2003 as a portable network tool in Perl and later rewritten in Ruby. Now owned by Rapid7, it is used for penetration testing and for writing intrusion detection signatures.',
            },
            {
              id: 'cheri',
              name: 'CHERI',
              year: 2010,
              era: 'modern',
              kind: 'concept',
              origin: 'England',
              summary:
                'Capability hardware from the University of Cambridge and SRI International that gives every pointer its own bounds and permissions, so the processor itself stops the memory errors behind most C and C++ vulnerabilities. DARPA has funded it since 2010, and it has been added to MIPS, Arm and RISC-V.',
            },
          ],
        },
        {
          id: 'firewall',
          name: 'Firewall',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          summary:
            'Filter traffic at the boundary. The first assumption of a hard perimeter, which later turned out to be the wrong shape.',
          children: [
            {
              id: 'nmap',
              name: 'Nmap',
              year: 1997,
              era: 'modern',
              kind: 'concept',
              summary:
                'A network scanner Gordon Lyon first published in Phrack magazine in September 1997. It finds hosts, services and operating systems on a network by sending packets and reading the replies.',
            },
            {
              id: 'netfilter',
              name: 'Netfilter',
              year: 1998,
              era: 'modern',
              kind: 'concept',
              summary:
                'The packet filtering hooks inside the Linux kernel, driven from user space by iptables. Rusty Russell started it in 1998 to replace his own ipchains, and it was merged into Linux 2.3.15 in August 1999.',
            },
            {
              id: 'snort',
              name: 'Snort',
              year: 1998,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A free network intrusion detection and prevention system that Martin Roesch created in 1998, matching traffic against a library of rules. Roesch founded Sourcefire on it, and Cisco has developed it since buying Sourcefire in 2013.',
            },
          ],
        },
        {
          id: 'sandbox',
          name: 'Sandboxing',
          year: 1993,
          era: 'modern',
          kind: 'concept',
          summary:
            'Run untrusted code with almost no authority. What makes it safe to open a web page or install an app at all.',
        },
        {
          id: 'two-factor',
          name: 'Two-Factor Authentication',
          year: 1986,
          era: 'micro',
          kind: 'concept',
          summary:
            'Something you know plus something you hold. The single most effective defence against stolen passwords.',
          children: [
            {
              id: 'yubikey',
              name: 'YubiKey',
              year: 2008,
              era: 'modern',
              kind: 'device',
              origin: 'Sweden',
              summary:
                'A USB key from Yubico, the Stockholm company Stina and Jakob Ehrensvärd founded, first shown at the RSA Conference in April 2008. It made a physical second factor cheap, and later models carry FIDO2.',
            },
            {
              id: 'totp',
              name: 'Time-Based One-Time Password',
              year: 2011,
              era: 'modern',
              kind: 'concept',
              summary:
                'A code that changes every 30 seconds, computed from a shared secret and the current time. It extends the counter based HOTP algorithm and became RFC 6238 in May 2011. It is what most authenticator apps show.',
            },
          ],
        },
        {
          id: 'zero-trust',
          name: 'Zero Trust',
          year: 2010,
          era: 'modern',
          kind: 'concept',
          summary:
            'Stop treating the internal network as safe and authenticate every request. The term first appeared in a 1994 thesis; John Kindervag of Forrester Research gave it this meaning in 2010. An admission that the perimeter model had failed.',
          children: [
            {
              id: 'spiffe',
              name: 'SPIFFE',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'The Secure Production Identity Framework for Everyone, an open standard begun in 2017 for giving software workloads cryptographically verifiable identity across cloud and hybrid environments. Graduated by the Cloud Native Computing Foundation in September 2022 alongside its reference implementation SPIRE, it issues short-lived X.509 and JWT identity documents without static secrets.',
            },
          ],
        },
        {
          id: 'spectre',
          name: 'Spectre and Meltdown',
          year: 2018,
          era: 'modern',
          kind: 'concept',
          summary:
            'Speculative execution leaks data through timing. Made public in January 2018, it is a flaw in a performance technique used across modern processors rather than in any one chip, and the patches cost real speed, 2 to 14 percent in some Intel benchmarks.',
        },
        {
          id: 'log4shell',
          name: 'Log4Shell',
          year: 2021,
          era: 'modern',
          kind: 'concept',
          summary:
            'A flaw in the Java logging library Log4j that let attackers run their own code on a server through its lookups to LDAP and JNDI servers. It had gone unnoticed since 2013 until Chen Zhaojun of Alibaba Cloud reported it on 24 November 2021, and Apache gave it the highest severity score, 10.',
        },
        {
          id: 'tpm',
          name: 'Trusted Platform Module',
          year: 2003,
          era: 'modern',
          kind: 'component',
          summary:
            'A secure cryptoprocessor that checks a computer boots from trusted hardware and software and that stores disk encryption keys. The Trusted Computing Group conceived it, version 1.1b was the first deployed in 2003, and it became ISO/IEC 11889 in 2009.',
          children: [
            {
              id: 'confidential-computing',
              name: 'Confidential Computing',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'Protecting data while it is being processed, by running code inside a hardware trusted execution environment, to go with encryption at rest and in transit. Microsoft announced Azure confidential computing on Intel SGX in September 2017, and the Confidential Computing Consortium formed under the Linux Foundation in 2019.',
              children: [
                {
                  id: 'intel-tdx',
                  name: 'Intel Trust Domain Extensions',
                  year: 2023,
                  era: 'modern',
                  kind: 'component',
                  origin: 'USA',
                  summary:
                    'Intel hardware that runs whole virtual machines as isolated trust domains which the host’s hypervisor and administrators cannot read. Intel proposed it in May 2021, Linux 5.19 supported it in 2022, and Azure virtual machines offered it from April 2023.',
                },
              ],
            },
            {
              id: 'opentitan',
              name: 'OpenTitan',
              year: 2019,
              era: 'modern',
              kind: 'component',
              summary:
                'An open source silicon Root of Trust project started in 2019 by Google and lowRISC around an Ibex RISC-V core. Its Earl Grey discrete security chip, fabricated by Nuvoton, entered commercial Chromebooks in March 2026.',
            },
            {
              id: 'caliptra',
              name: 'Caliptra',
              year: 2022,
              era: 'modern',
              kind: 'component',
              summary:
                'An open source silicon Root of Trust IP block and firmware specification for data centre processors and accelerators, launched in October 2022 by AMD, Google, Microsoft and NVIDIA. Governed through the Open Compute Project with its RTL and firmware hosted at CHIPS Alliance, it provides hardware identity, measured boot and attestation inside a system on chip.',
            },
          ],
        },
        {
          id: 'crowdstrike-outage',
          name: 'CrowdStrike Outage',
          year: 2024,
          era: 'modern',
          kind: 'concept',
          summary:
            'On 19 July 2024 a faulty update to CrowdStrike’s Falcon Sensor crashed roughly 8.5 million Windows systems. It has been called the largest outage in the history of information technology.',
        },
        {
          id: 'i2p',
          name: 'I2P',
          year: 2003,
          era: 'modern',
          kind: 'network',
          summary:
            'An anonymous overlay network that began in 2003 as a fork of Freenet. Like Tor it routes encrypted traffic through volunteer machines, but it is built for services that live inside the network.',
        },
        {
          id: 'captcha',
          name: 'CAPTCHA',
          year: 2003,
          era: 'modern',
          kind: 'concept',
          summary:
            'A test a computer can mark but only a human should pass, used to keep bots out of forms. Distorted text tests appeared in 1997, and Luis von Ahn, Manuel Blum, Nicholas Hopper and John Langford named it in 2003.',
        },
        {
          id: 'differential-privacy',
          name: 'Differential Privacy',
          year: 2006,
          era: 'modern',
          kind: 'concept',
          summary:
            'A mathematical definition of privacy for published statistics: noise sized so the result barely changes whether or not any one person is in the data. Cynthia Dwork, Frank McSherry, Kobbi Nissim and Adam Smith set it out in 2006; Apple used it from iOS 10, and the US Census Bureau for its 2020 census data.',
        },
      ],
    },
  ],
}
