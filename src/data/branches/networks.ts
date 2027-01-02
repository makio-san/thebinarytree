import type { ComputerDatum } from '../types'

/**
 * Networks. The branch where computing stops being about a machine and starts
 * being about the space between machines.
 */
export const networks: ComputerDatum = {
  id: 'networks',
  name: 'Networks and the Internet',
  era: 'network',
  kind: 'group',
  summary:
    'Where computing stops being about a machine and starts being about the space between machines. From packet switching to the web.',
  children: [
    {
      id: 'packet-switching',
      name: 'Packet Switching',
      era: 'network',
      kind: 'group',
      summary: 'Sending data as independent pieces rather than over a continuous circuit.',
      children: [
        {
          id: 'baran-davies',
          name: 'The Packet Switching Idea',
          year: 1964,
          era: 'network',
          kind: 'concept',
          summary:
            'Paul Baran arrived at it in the US for survivability, Donald Davies in Britain for efficiency, independently. The word "packet" is Davies’s.',
        },
        {
          id: 'queueing-theory',
          name: 'Network Queueing Theory',
          year: 1961,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Leonard Kleinrock modelled delay and queueing in data networks, giving packet networks their mathematical basis.',
        },
        {
          id: 'alohanet',
          name: 'ALOHAnet',
          year: 1971,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'A packet radio network at the University of Hawaii, begun in 1968 under Norman Abramson and Franklin Kuo and operational in June 1971, the first public demonstration of a wireless packet data network. A station sent without waiting and sent again if no acknowledgement came back, a random access method later used in Ethernet and Wi-Fi.',
        },
        {
          id: 'x-25',
          name: 'X.25',
          year: 1976,
          era: 'network',
          kind: 'network',
          summary:
            'A protocol suite for packet switched wide area networks, finalised by the CCITT in 1976. Telephone companies ran public data networks on it from the late 1970s to the 1990s, and cash machines and card payments used it.',
        },
      ],
    },
    {
      id: 'arpanet',
      name: 'ARPANET',
      year: 1969,
      era: 'network',
      kind: 'network',
      origin: 'USA',
      summary:
        'The first packet switched network, between four universities. The first thing transmitted was "LO", because the system crashed partway through "LOGIN".',
      facts: ['First four nodes: UCLA, SRI, UCSB, Utah', 'Interface Message Processors as the network layer'],
      children: [
        {
          id: 'ftp',
          name: 'File Transfer Protocol',
          year: 1971,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Abhay Bhushan specified it in RFC 114 in April 1971, which makes it one of the oldest application protocols still in use. It moved to TCP/IP in 1980, and its current form, RFC 959, dates from 1985.',
          children: [
            {
              id: 'rsync',
              name: 'rsync',
              year: 1996,
              era: 'modern',
              kind: 'concept',
              summary:
                'A utility that synchronises files across machines using delta encoding so only changed parts cross the network. Andrew Tridgell and Paul Mackerras announced it on 19 June 1996, and software package mirrors still depend on it.',
            },
          ],
        },
        {
          id: 'project-gutenberg',
          name: 'Project Gutenberg',
          year: 1971,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A volunteer digital library begun in 1971, when Michael S. Hart typed the US Declaration of Independence into a University of Illinois computer on ARPANET and shared it with the network. It is the oldest digital library and offers about 78,000 public domain books.',
        },
        {
          id: 'email',
          name: 'Email',
          year: 1971,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Ray Tomlinson got messages working between machines over the network, and picked the @ sign to separate user from host.',
          children: [
            {
              id: 'smtp',
              name: 'SMTP',
              year: 1982,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'The protocol mail servers still use to hand messages to each other, specified by Jon Postel in RFC 821 in August 1982. It built on the mail exchange ARPANET had used since 1971.',
            },
            {
              id: 'pop3',
              name: 'POP',
              year: 1984,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'A simple way for a mail client to download its messages from a server and then disconnect. Joyce Reynolds wrote the first version as RFC 918 in 1984, and version 3, the one still in use, followed from Marshall Rose as RFC 1081 in 1988.',
            },
            {
              id: 'imap',
              name: 'IMAP',
              year: 1986,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'Mark Crispin designed it in 1986 so mail could stay on the server and be managed from several clients, where POP only downloaded it. Version 2 became RFC 1064 in 1988, and almost every mail client speaks it today.',
            },
            {
              id: 'mime',
              name: 'MIME',
              year: 1992,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Multipurpose Internet Mail Extensions, RFC 1341 in June 1992, let an email carry attachments, images and text in any character set, not just ASCII. HTTP later borrowed its content types, so every web response still names its MIME type.',
            },
            {
              id: 'sendmail',
              name: 'Sendmail',
              year: 1983,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A mail routing program Allman derived from his earlier delivermail at UC Berkeley. It shipped with 4.1c BSD in 1983, the first BSD with TCP/IP, and carried much of the early Internet\'s mail.',
            },
            {
              id: 'exchange-server',
              name: 'Microsoft Exchange Server',
              year: 1996,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Microsoft’s mail and calendar server, first released on 2 April 1996 as Exchange Server 4.0, the successor to Microsoft Mail 3.5. It speaks its own MAPI protocol to clients and SMTP to other mail servers.',
            },
          ],
        },
        {
          id: 'telnet',
          name: 'Telnet',
          year: 1969,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'The first way to log in to a remote computer over ARPANET, proposed by Steve Carr in RFC 15 in September 1969 and standardised as RFC 854 in 1983. It sent everything, passwords included, in plain text, which is why SSH replaced it.',
        },
        {
          id: 'tcp-ip',
          name: 'TCP/IP',
          year: 1974,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Vint Cerf and Bob Kahn’s protocol family for joining dissimilar networks. The network is dumb and the intelligence sits at the edges: that is how the internet works.',
          facts: ['ARPANET moved fully to TCP/IP in 1983', 'The end to end principle'],
          children: [
            {
              id: 'tcp-congestion-control',
              name: 'TCP Congestion Control',
              year: 1988,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Slow start and additive increase, multiplicative decrease of the sending window so internet hosts back off before overloading links. Van Jacobson’s 1988 SIGCOMM paper "Congestion Avoidance and Control" is credited with saving the Internet from congestive collapse in the late 1980s.',
            },
            {
              id: 'mpls',
              name: 'MPLS',
              year: 2001,
              era: 'network',
              kind: 'network',
              summary:
                'Multiprotocol Label Switching forwards packets along set paths by short labels instead of looking up the address at every router. It grew out of Ipsilon’s IP Switching and Cisco’s Tag Switching, was standardised in RFC 3031 in 2001, and is now used mostly for traffic engineering and VPNs.',
            },
            {
              id: 'dns',
              name: 'DNS',
              year: 1983,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'A distributed naming system, built once a single hand maintained host list stopped scaling.',
              children: [
                {
                  id: 'dnssec',
                  name: 'DNSSEC',
                  year: 1997,
                  era: 'network',
                  kind: 'network',
                  origin: 'USA',
                  summary:
                    'Extensions that let a resolver check that a DNS answer was signed by the owner of the zone, since the original DNS had no security. The first specification, RFC 2065, came out in January 1997, and the root zone was signed in July 2010.',
                },
                {
                  id: 'dns-over-https',
                  name: 'DNS over HTTPS',
                  year: 2018,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'DNS queries sent inside encrypted HTTPS exchanges, so networks along the way can neither read nor alter them. The IETF published it as RFC 8484 in October 2018, and Firefox and Chrome turned it on by default in 2020.',
                },
              ],
            },
            {
              id: 'ntp',
              name: 'NTP',
              year: 1985,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'David Mills’s protocol for keeping computer clocks in step over a network, published as RFC 958 in 1985. It is one of the oldest internet protocols still in use.',
            },
            {
              id: 'nsfnet',
              name: 'NSFNET',
              year: 1985,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'The backbone connecting universities. It replaced ARPANET and set up the transition to a commercial internet.',
            },
            {
              id: 'bgp',
              name: 'BGP',
              year: 1989,
              era: 'network',
              kind: 'network',
              summary:
                'The protocol by which independent networks announce routes to each other, and the routing backbone of the internet today.',
            },
            {
              id: 'snmp',
              name: 'SNMP',
              year: 1988,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'A standard way to ask routers, switches and printers how they are doing and to change their settings remotely. Published as RFC 1067 in August 1988, it became the base of network monitoring.',
              children: [
                {
                  id: 'nagios',
                  name: 'Nagios',
                  year: 1999,
                  era: 'network',
                  kind: 'concept',
                  summary:
                    'An open source monitoring system that Ethan Galstad released as NetSaint in March 1999 and renamed in 2002 after a trademark dispute. It checks hosts and services through small plugins and raises an alert when one fails and again when it recovers.',
                },
              ],
            },
            {
              id: 'ldap',
              name: 'LDAP',
              year: 1993,
              era: 'network',
              kind: 'network',
              summary:
                'The Lightweight Directory Access Protocol, a lighter way to reach X.500 directories over TCP/IP, first published as RFC 1487 in 1993. It became the usual central store for user accounts and passwords inside organisations.',
              children: [
                {
                  id: 'openid',
                  name: 'OpenID',
                  year: 2005,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'A decentralized login standard that Brad Fitzpatrick, creator of LiveJournal, developed in May 2005, letting one identity provider sign a user in to many unrelated sites. OpenID Connect later rebuilt it as a layer on top of OAuth 2.0.',
                },
                {
                  id: 'saml',
                  name: 'SAML',
                  year: 2002,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'The Security Assertion Markup Language, an XML standard for an identity provider to tell a service who a user is. SAML 1.0 became an OASIS Standard in November 2002, and version 2.0 in 2005 made it the usual way to sign in to business software in the cloud.',
                },
                {
                  id: 'active-directory',
                  name: 'Active Directory',
                  year: 2000,
                  era: 'modern',
                  kind: 'network',
                  origin: 'USA',
                  summary:
                    'Microsoft’s directory service for Windows networks, which signs in users and computers and applies policy across a domain. Previewed in 1999 and first shipped with Windows 2000 Server, it is built on LDAP, Kerberos and DNS.',
                },
              ],
            },
            {
              id: 'dhcp',
              name: 'DHCP',
              year: 1993,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'Ralph Droms’s protocol for handing a device its IP address and network settings when it joins a network, published as RFC 1531 in October 1993. It is why plugging in a cable or joining Wi-Fi needs no manual setup.',
            },
            {
              id: 'mqtt',
              name: 'MQTT',
              year: 1999,
              era: 'network',
              kind: 'network',
              summary:
                'A tiny publish and subscribe messaging protocol, written by Andy Stanford-Clark and Arlen Nipper in 1999 to monitor oil pipelines over expensive satellite links. It became the common language of the Internet of things and an OASIS and ISO standard.',
              children: [
                {
                  id: 'rabbitmq',
                  name: 'RabbitMQ',
                  year: 2007,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'An open source message broker written in Erlang that originally implemented AMQP, begun in 2007 by Rabbit Technologies, a joint venture of LShift and CohesiveFT. It later added MQTT and STOMP, and passed through SpringSource, VMware and Pivotal.',
                  children: [
                    {
                      id: 'zeromq',
                      name: 'ZeroMQ',
                      year: 2007,
                      era: 'modern',
                      kind: 'network',
                      summary:
                        'A messaging library with an interface like Berkeley sockets that needs no central broker, the zero in its name. Pieter Hintjens of iMatix started it with Martin Sustrik in 2007, and in 2010 iMatix, the original designer of AMQP, left the AMQP workgroup in its favour.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'gopher',
              name: 'Gopher',
              year: 1991,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'A menu driven system for finding and fetching documents across the internet, released at the University of Minnesota in 1991. It caught on while the web was still new, until the university announced licence fees for its server in 1993.',
            },
            {
              id: 'ipv6',
              name: 'IPv6',
              year: 1995,
              era: 'network',
              kind: 'network',
              summary:
                'The successor to IPv4, first specified in RFC 1883 in December 1995 with 128 bit addresses so the internet would not run out. It became a full Internet Standard in 2017.',
            },
            {
              id: 'ospf',
              name: 'Open Shortest Path First (OSPF)',
              year: 1989,
              era: 'network',
              kind: 'network',
              summary:
                'A link state routing protocol for IP networks inside one autonomous system, first standardised in 1989 as RFC 1131. Each router builds a map of the network and computes shortest paths over it.',
            },
            {
              id: 'nat',
              name: 'Network Address Translation',
              year: 1994,
              era: 'network',
              kind: 'concept',
              summary:
                'Rewriting the addresses in packets as they pass a router, so a whole private network can share one public IPv4 address. RFC 1631 called it a short-term solution to address depletion in 1994, and by 2004 it was widespread.',
            },
            {
              id: 'tcpdump',
              name: 'tcpdump',
              year: 1988,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A command line packet analyzer written in 1988 at the Lawrence Berkeley Laboratory Network Research Group that prints the packets crossing a network interface. It captures through the libpcap library, filters with BPF expressions and runs on nearly every Unix-like system.',
            },
            {
              id: 'wireshark',
              name: 'Wireshark',
              year: 1998,
              era: 'modern',
              kind: 'concept',
              summary:
                'A free packet analyzer that Gerald Combs announced as Ethereal in July 1998, renamed Wireshark in 2006 over a trademark. It captures traffic and decodes each protocol layer, for troubleshooting and for teaching.',
            },
          ],
        },
      ],
    },
    {
      id: 'local-networks',
      name: 'Local Networks',
      era: 'network',
      kind: 'group',
      summary: 'Connecting machines inside one building.',
      children: [
        {
          id: 'smb',
          name: 'Server Message Block',
          year: 1983,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Barry Feigenbaum designed it at IBM in 1983 to share files and printers between PCs running PC DOS. Microsoft and 3Com carried it into LAN Manager in 1987, and it is still how Windows machines share files.',
          children: [
            {
              id: 'samba',
              name: 'Samba',
              year: 1992,
              era: 'network',
              kind: 'network',
              origin: 'Australia',
              summary:
                'A free implementation of SMB that lets Unix machines serve files and printers to Windows clients. Andrew Tridgell wrote the first version as a PhD student at the Australian National University in December 1991 and January 1992, by watching the protocol on the wire.',
            },
          ],
        },
        {
          id: 'ethernet',
          name: 'Ethernet',
          year: 1973,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Robert Metcalfe and David Boggs developed it at Xerox PARC. Rather than preventing collisions it detects them and retries, which turned out to be the practical answer.',
          facts: ['First rate 2.94 Mbit/s', '400 Gbit/s versions exist today'],
          children: [
            {
              id: 'ultra-ethernet',
              name: 'Ultra Ethernet',
              year: 2025,
              era: 'modern',
              kind: 'network',
              summary:
                'An Ethernet based communication stack for AI and supercomputer clusters, bringing modern RDMA to Ethernet and IP as an open, multi vendor specification. The Ultra Ethernet Consortium released version 1.0 on 11 June 2025.',
            },
          ],
        },
        {
          id: 'token-ring',
          name: 'Token Ring',
          year: 1985,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'IBM’s ring topology local network. More predictable, but it could not withstand Ethernet’s price.',
        },
        {
          id: 'wifi',
          name: 'Wi-Fi',
          year: 1997,
          era: 'modern',
          kind: 'network',
          summary:
            'The 802.11 standard made wireless local networking uniform. Laptops and phones being genuinely portable depends on it.',
          children: [
            {
              id: 'wifi-halow',
              name: 'Wi-Fi HaLow',
              year: 2017,
              era: 'modern',
              kind: 'network',
              summary:
                'IEEE 802.11ah, published in 2017, which runs Wi-Fi in licence exempt bands below 1 GHz for longer range and lower power. It aims at thousands of sensors and meters per access point, the Internet of things ordinary Wi-Fi reaches poorly.',
            },
            {
              id: 'wifi-7',
              name: 'Wi-Fi 7',
              year: 2024,
              era: 'modern',
              kind: 'network',
              summary:
                'IEEE 802.11be, built upon Wi-Fi 6 and working in the 2.4, 5 and 6 GHz bands. The Wi-Fi Alliance opened its Wi-Fi Certified 7 program on 8 January 2024, after draft based products had reached shops in early 2023.',
            },
            {
              id: 'wpa',
              name: 'Wi-Fi Protected Access',
              year: 2003,
              era: 'modern',
              kind: 'network',
              summary:
                'The Wi-Fi Alliance’s security programs, written after researchers found serious weaknesses in WEP. WPA arrived in 2003 as a stopgap, WPA2 in 2004 as the full IEEE 802.11i standard, and WPA3 was announced in January 2018.',
            },
          ],
        },
        {
          id: 'bluetooth',
          name: 'Bluetooth',
          year: 1998,
          era: 'modern',
          kind: 'network',
          origin: 'Sweden',
          summary: 'A short range personal area standard, named after a Danish king.',
        },
        {
          id: 'nfs',
          name: 'Network File System',
          year: 1984,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'A distributed file system protocol developed at Sun Microsystems in 1984, which lets a client use files over a network much as it uses local storage. Every version after the first is published as an RFC, so anyone can implement it.',
        },
      ],
    },
    {
      id: 'web',
      name: 'World Wide Web',
      year: 1989,
      era: 'modern',
      kind: 'network',
      origin: 'Switzerland / England',
      summary:
        'Tim Berners-Lee designed HTTP, HTML, and the URL at CERN to link documents. Releasing it royalty free in 1993 is the real reason it spread.',
      facts: ['The first server ran on a NeXT machine', 'Placed in the public domain in 1993'],
      children: [
        {
          id: 'shockwave',
          name: 'Shockwave',
          year: 1995,
          era: 'modern',
          kind: 'concept',
          summary:
            'Multimedia platform that played content made in Director inside a browser plug-in. MacroMind originated it and Macromedia released Shockwave Player around 1995 with Director 4.0; Adobe discontinued it in April 2019.',
        },
        {
          id: 'server-sent-events',
          name: 'Server-Sent Events',
          year: 2006,
          era: 'modern',
          kind: 'network',
          summary:
            'A server keeps one HTTP connection open and pushes a stream of events to the page, which reads them through the EventSource API. Ian Hickson specified it in WHATWG Web Applications 1.0 from 2004, and Opera shipped it first in September 2006.',
        },
        {
          id: 'wikiwikiweb',
          name: 'WikiWikiWeb',
          year: 1995,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'The first wiki, a website any reader could edit, launched by Ward Cunningham on 25 March 1995. It has been a read only archive since 2015.',
        },
        {
          id: 'geocities',
          name: 'GeoCities',
          year: 1994,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'A free web hosting service started in November 1994 by David Bohnett and John Rezner, where people listed their pages in themed "cities". Yahoo bought it in 1999, when it was the third most visited site on the web, and closed it in 2009.',
        },
        {
          id: 'matrix-protocol',
          name: 'Matrix',
          year: 2014,
          era: 'modern',
          kind: 'network',
          summary:
            'An open standard for federated real time chat, voice and video over HTTP APIs, started by Matthew Hodgson and Amandine Le Pape inside Amdocs and public from 2014. Users on different servers reach each other the way email works across providers; it does the job of XMPP without being based on it.',
        },
        {
          id: 'lynx',
          name: 'Lynx',
          year: 1992,
          era: 'modern',
          kind: 'network',
          origin: 'USA',
          summary:
            'A text based web browser for character terminals, started in 1992 at the University of Kansas to serve a campus information system. It is the oldest web browser still maintained.',
        },
        {
          id: 'webkit',
          name: 'WebKit',
          year: 2003,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            "Lisa Melton started it at Apple in June 2001 as a fork of KDE's KHTML and KJS, and it came out with Safari in January 2003. It runs almost every browser on iOS, and Google forked Blink from it in 2013.",
          children: [
            {
              id: 'safari',
              name: 'Safari',
              year: 2003,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Apple’s web browser, introduced in January 2003 for Mac OS X and built on WebKit. It shipped on the first iPhone in 2007 and is the second most used browser in the world.',
            },
          ],
        },
        {
          id: 'mosaic',
          name: 'NCSA Mosaic',
          year: 1993,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The browser that showed text and images in the same window, and took the web out of specialist hands.',
          children: [
            {
              id: 'netscape',
              name: 'Netscape Navigator',
              year: 1994,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'The browser that commercialised the web. Cookies, SSL, and JavaScript all came from it.',
              children: [
                {
                  id: 'gecko',
                  name: 'Gecko',
                  year: 1998,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'The layout engine Netscape began in 1997 and released as open source with the Mozilla project in 1998, first under the name NGLayout. It still renders Firefox and Thunderbird.',
                },
                {
                  id: 'mozilla-firefox',
                  name: 'Mozilla Firefox',
                  year: 2004,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'Grew out of the open sourcing of the Netscape code, and restarted browser competition.',
                  children: [
                    {
                      id: 'kaios',
                      name: 'KaiOS',
                      year: 2017,
                      era: 'modern',
                      kind: 'os',
                      origin: 'Hong Kong',
                      summary:
                        'A mobile Linux system for keypad feature phones, forked from Mozilla’s Firefox OS and running web apps on the Gecko engine. KaiOS Technologies of Hong Kong first released it in 2017, and the low cost JioPhone carried much of its growth.',
                    },
                    {
                      id: 'servo-engine',
                      name: 'Servo',
                      year: 2012,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An experimental browser engine written in Rust, started at Mozilla in 2012 to run layout and rendering in parallel. Parts of it went into Firefox through Project Quantum, and since 2020 it lives at Linux Foundation Europe.',
                    },
                  ],
                },
                {
                  id: 'http-cookie',
                  name: 'HTTP Cookie',
                  year: 1994,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Lou Montulli had the idea at Netscape in June 1994 and wrote the first specification with John Giannandrea. Mosaic Netscape supported it that October, which gave the stateless web shopping carts and logins.',
                },
              ],
            },
            {
              id: 'internet-explorer',
              name: 'Internet Explorer',
              year: 1995,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Bundling it with Windows took nearly the whole market, and led to a major antitrust case.',
              children: [
                  {
                    id: 'activex',
                    name: 'ActiveX',
                    year: 1996,
                    era: 'modern',
                    kind: 'concept',
                    summary:
                      'Microsoft adapted its COM and OLE component technology in 1996 so compiled controls could be downloaded from the web, and Internet Explorer 3.0 hosted them inside pages. Most controls ran only on x86 Windows, and Edge keeps them only in its Internet Explorer mode.',
                  },
                  {
                    id: 'silverlight',
                    name: 'Microsoft Silverlight',
                    year: 2007,
                    era: 'modern',
                    kind: 'concept',
                    summary:
                      'Microsoft framework for rich internet applications, launched in 2007 and compared with Adobe Flash from the start. It streamed NBC coverage of the 2008 Beijing Olympics, and support on Internet Explorer 11, its last browser, ended on 12 October 2021.',
                  },
              ],
            },
          ],
        },
        {
          id: 'http-1-1',
          name: 'HTTP/1.1',
          year: 1997,
          era: 'modern',
          kind: 'network',
          summary:
            'Persistent connections and virtual hosting. The transport of the web for twenty years.',
          children: [
            {
              id: 'tls',
              name: 'TLS / HTTPS',
              year: 1999,
              era: 'modern',
              kind: 'network',
              summary:
                'Netscape’s SSL became a standard, and encrypted connections are now the default.',
              children: [
                {
                  id: 'openvpn',
                  name: 'OpenVPN',
                  year: 2001,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'An open source VPN that James Yonan first released on 13 May 2001. It uses OpenSSL and its own protocol, with keys exchanged over TLS, and can pass through NAT and firewalls.',
                },
                {
                  id: 'heartbleed',
                  name: 'Heartbleed',
                  year: 2014,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A missing bounds check in OpenSSL’s TLS heartbeat code that let anyone read a server’s memory, disclosed and fixed on 7 April 2014. Neel Mehta at Google and a team at Codenomicon found it independently.',
                  children: [
                    {
                      id: 'libressl',
                      name: 'LibreSSL',
                      year: 2014,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'A TLS library that the OpenBSD project forked from OpenSSL 1.0.1g in April 2014 in response to Heartbleed, to modernise the code and remove what was unsafe.',
                    },
                  ],
                },
                {
                  id: 'lets-encrypt',
                  name: 'Let’s Encrypt',
                  year: 2016,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A free, automated certificate authority run by the nonprofit Internet Security Research Group, out of beta in April 2016. It made HTTPS the default on the web and is now the largest certificate authority in the world.',
                  children: [
                    {
                      id: 'acme',
                      name: 'ACME',
                      year: 2019,
                      era: 'modern',
                      kind: 'network',
                      summary:
                        'The protocol that lets a web server prove it controls a domain and get a certificate with no human in the loop. Designed by the Internet Security Research Group for Let’s Encrypt and published as RFC 8555 in March 2019.',
                    },
                  ],
                },
                {
                  id: 'tls-1-3',
                  name: 'TLS 1.3',
                  year: 2018,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'The 2018 revision of TLS, RFC 8446, which cut the handshake to one round trip and dropped old, weak ciphers. It is the version QUIC and HTTP/3 are built on.',
                  children: [
                    {
                      id: 'encrypted-client-hello',
                      name: 'Encrypted Client Hello',
                      year: 2026,
                      era: 'modern',
                      kind: 'network',
                      summary:
                        'A TLS extension that encrypts the opening ClientHello, which hides the name of the site being visited from anyone watching the network. Published as RFC 9849 in March 2026, with RFC 9848 for advertising its keys in DNS.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'http-2',
              name: 'HTTP/2',
              year: 2015,
              era: 'modern',
              kind: 'network',
              summary: 'Multiplexing and header compression over a single connection.',
              children: [
                {
                  id: 'http-3',
                  name: 'HTTP/3 and QUIC',
                  year: 2022,
                  era: 'modern',
                  kind: 'network',
                  summary:
                    'HTTP carried over QUIC, a transport built on UDP instead of TCP. QUIC became RFC 9000 in May 2021 and HTTP/3 became RFC 9114 in June 2022, the first time the web moved off TCP.',
                  children: [
                    {
                      id: 'webtransport',
                      name: 'WebTransport',
                      year: 2022,
                      era: 'modern',
                      kind: 'network',
                      summary:
                        'A W3C and IETF web API built over HTTP/3 and QUIC that provides multiplexed bidirectional and unidirectional streams alongside unreliable UDP-like datagrams between browsers and servers. First shipped in Chrome 97 in 2022 and reaching cross-browser Baseline status in 2026 with Safari 26.4, it avoids the TCP head-of-line blocking of WebSockets.',
                    },
                    {
                      id: 'oblivious-http',
                      name: 'Oblivious HTTP',
                      year: 2024,
                      era: 'modern',
                      kind: 'network',
                      summary:
                        'An IETF privacy standard published as RFC 9458 in January 2024 by Martin Thomson and Christopher A. Wood. Using a relay proxy and Hybrid Public Key Encryption over Binary HTTP, it lets a client send requests without exposing its IP address to the target server or its request content to the relay.',
                    },
                  ],
                },
                {
                  id: 'grpc',
                  name: 'gRPC',
                  year: 2016,
                  era: 'modern',
                  kind: 'component',
                  origin: 'USA',
                  summary:
                    'An open source remote procedure call framework on HTTP/2 and Protocol Buffers, grown from Stubby, the RPC system Google had used internally for over a decade. Google opened it in 2015 and version 1.0 shipped in August 2016; it is now a common way for microservices to talk.',
                },
              ],
            },
            {
              id: 'oauth',
              name: 'OAuth',
              year: 2007,
              era: 'modern',
              kind: 'concept',
              summary:
                'A way to let one site act on your account at another without handing over your password. It began at Twitter in November 2006, OAuth Core 1.0 came out in October 2007, and OAuth 2.0 became RFC 6749 in 2012.',
            },
            {
              id: 'spdy',
              name: 'SPDY',
              year: 2009,
              era: 'modern',
              kind: 'network',
              origin: 'USA',
              summary:
                'Google’s experimental web protocol, announced in November 2009 and shipped in Chrome 6 in 2010, which cut page load times with compression, multiplexing and prioritization. It became the starting point for HTTP/2 and was retired once that was standardized.',
            },
            {
              id: 'varnish-cache',
              name: 'Varnish Cache',
              year: 2006,
              era: 'modern',
              kind: 'concept',
              origin: 'Norway',
              summary:
                'A reverse caching proxy built only to speed up HTTP, started for the website of the Norwegian newspaper Verdens Gang with Poul-Henning Kamp as architect, and released as 1.0 in 2006. It has since been renamed Vinyl Cache.',
            },
            {
              id: 'http-query',
              name: 'HTTP QUERY Method',
              year: 2026,
              era: 'modern',
              kind: 'network',
              summary:
                'Standardized by the IETF in June 2026 as RFC 10008, adding a safe, idempotent and cacheable HTTP request method that carries query input in a request body. It fills the gap between GET, which cannot carry a body, and POST, which is neither safe nor cacheable by default.',
            },
          ],
        },
        {
          id: 'search-engines',
          name: 'Search Engines',
          year: 1998,
          era: 'modern',
          kind: 'concept',
          summary:
            'Using link structure as a ranking signal moved the web from browsable to searchable.',
          children: [
            {
              id: 'archie',
              name: 'Archie',
              year: 1990,
              era: 'network',
              kind: 'network',
              origin: 'Canada',
              summary:
                'Alan Emtage’s index of the files on public FTP servers, written at McGill University in 1990 so people could find a file by its name. It is usually called the first Internet search engine.',
            },
            {
              id: 'pagerank',
              name: 'PageRank',
              year: 1996,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Larry Page and Sergey Brin ranked a page by the number and weight of the links pointing at it. Developed at Stanford in 1996, it was the first ranking algorithm Google used.',
              children: [
                {
                  id: 'google-search',
                  name: 'Google Search',
                  year: 1998,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Google’s first product, launched in 1998 and mostly built by Larry Page and Sergey Brin, ranking its results with PageRank. Google.com became the most visited website in the world.',
                },
              ],
            },
            {
              id: 'chrome',
              name: 'Google Chrome',
              year: 2008,
              era: 'modern',
              kind: 'concept',
              summary:
                'A browser running each tab in its own process, with the fast V8 JavaScript engine. It made web applications competitive with desktop software.',
              children: [
                {
                  id: 'playwright',
                  name: 'Playwright',
                  year: 2020,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'An open source browser automation and end-to-end testing library developed at Microsoft by former members of Google’s Puppeteer team and launched on 31 January 2020. It drives Chromium, Firefox and WebKit through a single API with automatic waiting and multi-language bindings.',
                },
              ],
            },
            {
              id: 'apache-lucene',
              name: 'Apache Lucene',
              year: 1999,
              era: 'modern',
              kind: 'concept',
              summary:
                'A full text search library that Doug Cutting wrote in Java in 1999. It joined Apache in September 2001 and became the usual foundation for production search, Solr and Elasticsearch included.',
              children: [
                {
                  id: 'apache-solr',
                  name: 'Apache Solr',
                  year: 2004,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A search server built on Lucene, written by Yonik Seeley at CNET Networks in 2004 to search the company website and donated to Apache in January 2006. It wraps the library in HTTP APIs, faceted search and replication.',
                },
              ],
            },
            {
              id: 'wais',
              name: 'WAIS',
              year: 1990,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'Wide Area Information Server, a client and server system for full text search across remote databases. Thinking Machines built it in 1990 with Apple, Dow Jones and KPMG Peat Marwick, and released a free version for Unix in 1991.',
            },
            {
              id: 'altavista',
              name: 'AltaVista',
              year: 1995,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A web search engine from Digital Equipment Corporation, launched on 15 December 1995 as the first full text index of the web. Paul Flaherty had the idea, Louis Monier wrote the crawler and Michael Burrows the indexer.',
            },
            {
              id: 'baidu',
              name: 'Baidu',
              year: 2000,
              era: 'modern',
              kind: 'concept',
              origin: 'China',
              summary:
                'The search engine that leads the Chinese market, founded in January 2000 by Robin Li and Eric Xu. It grew out of RankDex, a search engine Li built in 1996.',
            },
          ],
        },
        {
          id: 'web-2-0',
          name: 'Web 2.0',
          year: 2004,
          era: 'modern',
          kind: 'concept',
          summary:
            'The name for websites built on what their users contribute. Darcy DiNucci coined it in 1999, and Tim O’Reilly and Dale Dougherty made it common at the first Web 2.0 Conference in 2004.',
          children: [
            {
              id: 'flickr',
              name: 'Flickr',
              year: 2004,
              era: 'modern',
              kind: 'concept',
              origin: 'Canada',
              summary:
                'A photo sharing site made by Ludicorp in 2004 and bought by Yahoo in 2005. It popularised tagging and holds the largest collection of Creative Commons photos on the web.',
            },
          ],
        },
        {
          id: 'ladybird',
          name: 'Ladybird',
          year: 2022,
          era: 'modern',
          kind: 'concept',
          summary:
            'An open source browser whose engine is not based on Chromium, Gecko or WebKit. It began in 2019 as part of SerenityOS, Andreas Kling made it a separate project in September 2022, and a first alpha came out in 2026.',
        },
      ],
    },
    {
      id: 'online-services',
      name: 'Online Services and Cloud',
      era: 'modern',
      kind: 'group',
      summary: 'Computation moving off your own machine and onto rented ones.',
      children: [
        {
          id: 'bitnet',
          name: 'BITNET',
          year: 1981,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'A cooperative university network founded in 1981 by Ira Fuchs at CUNY and Greydon Freeman at Yale, whose first link joined the two. It brought email and file transfer to thousands of academics outside the ARPANET.',
        },
        {
          id: 'usenet',
          name: 'Usenet',
          year: 1980,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'A distributed discussion network with no central server, and the first large example of online community culture.',
        },
        {
          id: 'bbs',
          name: 'BBS',
          year: 1978,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'Bulletin boards running on a single machine, reached by dialling in. Online life before the internet.',
          children: [
            {
              id: 'fidonet',
              name: 'FidoNet',
              year: 1984,
              era: 'network',
              kind: 'network',
              origin: 'USA',
              summary:
                'A store and forward network that passed mail and forum messages between bulletin board systems over phone lines. Tom Jennings released the first FidoNet software in June 1984, and almost every BBS package came to support it.',
            },
            {
              id: 'irc',
              name: 'Internet Relay Chat (IRC)',
              year: 1988,
              era: 'network',
              kind: 'network',
              origin: 'Finland',
              summary:
                'A text chat system built around channels, written at the University of Oulu in August 1988 to replace a chat program on a bulletin board system. It spread to other Finnish and then American universities.',
            },
            {
              id: 'discourse',
              name: 'Discourse',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              summary:
                'Open source forum software founded by Jeff Atwood, Robin Ward and Sam Saffron, released on 26 August 2014. It runs on Ruby on Rails and PostgreSQL under the GPL.',
            },
          ],
        },
        {
          id: 'aws',
          name: 'Amazon Web Services',
          year: 2006,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'S3 and EC2 made a server something you rent by the hour, and cloud computing became an industry.',
          children: [
            {
              id: 'docker',
              name: 'Docker',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'Packaged the Linux kernel’s isolation features into something usable: shipping an application with its dependencies.',
              children: [
                {
                  id: 'kubernetes',
                  name: 'Kubernetes',
                  year: 2014,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A container orchestrator derived from Google’s internal systems, and now the standard way to run distributed applications.',
                  children: [
                    {
                      id: 'kubeflow',
                      name: 'Kubeflow',
                      year: 2017,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source machine learning platform for Kubernetes introduced by Google in late 2017 and grown into a modular MLOps suite covering notebooks, pipelines, distributed training and model serving. It graduated from the Cloud Native Computing Foundation in August 2026.',
                    },
                    {
                      id: 'knative',
                      name: 'Knative',
                      year: 2018,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source serverless and event-driven application layer for Kubernetes launched by Google and partners in 2018 and graduated by the Cloud Native Computing Foundation in October 2025. It adds scale-to-zero request autoscaling and CloudEvents-based event routing on top of Kubernetes clusters.',
                    },
                    {
                      id: 'open-policy-agent',
                      name: 'Open Policy Agent',
                      year: 2016,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source, general-purpose policy engine created in 2016 by Tim Hinrichs and Torin Sandall at Styra and graduated by the Cloud Native Computing Foundation in February 2021. It decouples policy decisions from application code through the declarative Rego language across Kubernetes, microservices and CI/CD pipelines.',
                    },
                    {
                      id: 'kubevirt',
                      name: 'KubeVirt',
                      year: 2016,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source virtualization extension for Kubernetes begun at Red Hat in 2016 and graduated by the Cloud Native Computing Foundation in November 2026. Using Kubernetes Custom Resource Definitions, it lets operators schedule and manage virtual machines alongside containers through standard Kubernetes APIs.',
                    },
                    {
                      id: 'linkerd',
                      name: 'Linkerd',
                      year: 2016,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'The service mesh project created in 2016 by Buoyant founders William Morgan and Oliver Gould, donated to the Cloud Native Computing Foundation in 2017 and graduated in July 2021. Rebuilt in version 2 around a Rust data-plane micro-proxy, it adds mutual TLS, observability and traffic routing to Kubernetes services without application changes.',
                    },
                    {
                      id: 'crossplane',
                      name: 'Crossplane',
                      year: 2018,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source control plane framework created by Bassam Tabbara and Jared Watts at Upbound in 2018 and graduated by the Cloud Native Computing Foundation in November 2025. Built on Kubernetes, it lets platform teams provision and compose cloud infrastructure and managed services through declarative APIs.',
                    },
                    {
                      id: 'talos-linux',
                      name: 'Talos Linux',
                      year: 2019,
                      era: 'modern',
                      kind: 'os',
                      summary:
                        'An immutable, minimal Linux distribution created by Andrew Rynhard and unveiled in 2019 at Talos Systems, later Sidero Labs, specifically for running Kubernetes clusters. It omits SSH, shells and package managers so all host configuration and upgrades happen through a declarative gRPC API.',
                    },
                  ],
                },
                {
                  id: 'containerd',
                  name: 'containerd',
                  year: 2015,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'An industry-standard container runtime begun inside Docker in 2015, donated to the Cloud Native Computing Foundation in March 2017 and graduated in February 2019. It manages the container lifecycle from image transfer and storage to execution and supervision beneath Docker and Kubernetes.',
                  children: [
                    {
                      id: 'kata-containers',
                      name: 'Kata Containers',
                      year: 2017,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open-source container runtime launched in December 2017 by the OpenStack Foundation, merging Intel Clear Containers and Hyper.sh runV. It runs each container or pod inside a lightweight hardware-virtualized virtual machine with its own kernel while staying compatible with OCI and Kubernetes interfaces.',
                    },
                  ],
                },
                {
                  id: 'gvisor',
                  name: 'gVisor',
                  year: 2018,
                  era: 'modern',
                  kind: 'os',
                  origin: 'USA',
                  summary:
                    'Google’s open source container sandbox, released on 2 May 2018. Written in Go, it intercepts a container’s system calls and implements much of the Linux interface itself, so they do not reach the host kernel directly.',
                },
              ],
            },
          ],
        },
        {
          id: 'minitel',
          name: 'Minitel',
          year: 1980,
          era: 'network',
          kind: 'network',
          origin: 'France',
          summary:
            'A French videotex service reached over telephone lines, launched as an experiment in Saint-Malo in July 1980 and sold across France from 1982. It offered shopping, train tickets, a telephone directory and chat years before the web, and ran until 30 June 2012.',
        },
        {
          id: 'icq',
          name: 'ICQ',
          year: 1996,
          era: 'network',
          kind: 'network',
          origin: 'Israel',
          summary:
            'The first widely adopted instant messenger, released in November 1996 by the Israeli company Mirabilis. A central service with personal accounts and one to one chats set the pattern for later messengers. It passed 100 million registered accounts around 2001 and shut down in June 2024.',
        },
        {
          id: 'xmpp',
          name: 'XMPP',
          year: 1999,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'An open, federated protocol for instant messaging and presence, first released as Jabber when Jeremie Miller put out the jabberd server on 4 January 1999. As with email, anyone can run a server and talk to the others.',
        },
        {
          id: 'aim',
          name: 'AOL Instant Messenger',
          year: 1997,
          era: 'network',
          kind: 'network',
          origin: 'USA',
          summary:
            'AOL’s messenger, launched in May 1997 on its OSCAR protocol, whose buddy lists and away messages were how many teenagers kept in touch around 2000. AOL shut it down on 15 December 2017.',
        },
      ],
    },
  ],
}
