// Blog content.
//
// Each section is a topic; each entry is one post, newest first.
//
// An entry with `draft: true` is NOT rendered on the live site. Write freely,
// then flip it to false (or delete the line) when it is ready to publish.
//
// `body` is an array. Each item can be:
//   'a plain string'                  -> a paragraph
//   { heading: 'Subheading' }         -> a subheading
//   { list: ['one', 'two'] }          -> a bulleted list
//   { quote: 'A pulled-out line.' }   -> an indented quote
//   { link: { label: '...', href: '...' } } -> a standalone link
//   { image: { src: 'blog-media/shot.png', alt: '...', caption: '...' } }
//        -> a screenshot. Put the file in public/blog-media/ and give the
//           path relative to public/. `alt` describes it for screen readers
//           and `caption` is optional text shown underneath.
//
export const blog = {
  sections: [
    {
      id: 'cyber-security',
      title: 'Cyber Security',
      description:
        'A weekly log from the cyber security certificate program I am working through. One entry per week: what the material covered, what I actually built or broke, and what I had to go back and reread.',
      entries: [
        {
          id: 'week-01',
          week: 'Week 01',
          date: '6 December 2026',
          title: 'How the internet works, and setting up a firewall',
          draft: false,
          body: [
            'First week of cyber security school is done. I mainly joined this program to expand my knowledge related to cyber security rather than looking for career opportunities but it is definitely an area where I would like to improve myself. As per our instructor’s recommendation, I decided to write a blog about what I’ve learned and done every week. It is a good way of doing a quick revision of what we’ve learnt and also a record of my efforts so I thought I’d give it a try.',
            'Even though I missed some parts of the first day due to unpredictable circumstances, -I’ll try to rewatch- the first week was a mix of trying to remember information from Computer Networks class from my uni years & a nice introduction to firewall basics. So let me go over them;',

            { heading: 'How the Internet Works' },
            'I remember when I was little I was so sure the internet worked through the satellites because how else would the whole World communicate? Even though there are some technologies related to satellites, the cables at the bottom of the sea are the answer. It still blows my mind how such an enormous, World-wide project can be done but here we are. Not only does it have physical layers but also the protocols, abstraction and all the other stuff must have been hard to organize. But somehow after some hard work and maybe one or two fist fights with sharks, we have the internet. Since I’m not that good of a diver I will focus on the protocols in higher levels as they seem to be enough for a cyber security enthusiast like me.',
            'The OSI architecture has 7 layers and 3,4 and 7 are the most important for my interests. 7th is the application layer which is the ground for http, https, smtp, ftp. It is the layer that faces the users. After some boring work in 6th & 5th layer there comes the 4th layer, Transport. It handles the TCP (the 3-way handshake one) / UDP (just send what you have one) and is an important one as it can be home to different attacks. Do you know that meme where a baby is thrown like a basketball? That’s how I differentiate them.',
            'After session establishment etc comes the Network Layer which has IP. It’s where the addressing & routing happen so it’s an important one.',
            'Which brings us to the next topic of IP addresses. It’s easy to get lost in this part with bits and octets so I’ll keep it simple. An IP is your internet address, and for IPv4, it consists of 32 bits. It’s the 192.168.0.1 you see everywhere. Just for easier understanding, the bits are grouped into octets. Since the numbers are hard to remember DNS enables the translation between these numbers and domain names like google.com. Numbers do tell some information about the network type though, like its class which tells us how many devices can connect at max. The /24 at the end of addresses tell the subnet mask, which enables controlling this max number. /24 equal 255.255.255.0 and is usually enough for home networks.',
            'We have LAN for small places/groups and wan for wide areas like internet. The address is different for both of them and if we want to communicate with outside World, we should translate our LAN address to WAN. NAT exactly does this.',
            'We also have DHCP which assigns an IP for each connected device, because we wouldn’t want 2 devices to have the same IP address right?',
            'That’s enough reminiscing of networks, I’m here for making it secure!!',

            { heading: 'Setting Up FortiNet' },
            'Now time to get our hands dirty. After installing VMWare and importing FortiNet, I was ready to connect to the interface.',
            {
              image: {
                src: 'blog-media/fortigate-cli.png',
                alt: 'FortiGate-VM64 console in VMware Workstation, setting the port1 IP address and allowed access protocols from the command line.',
                caption:
                  '(don’t mind the typos, it was an english keyboard and I couldn’t find the / for the life of me!!!)',
              },
            },
            'Then we connected to the interface and added some firewall rules. Even though there are a lot of details for configuration, it was not that hard to understand. Here’s another ss from mine:',
            {
              image: {
                src: 'blog-media/fortigate-interfaces.png',
                alt: 'The FortiGate web interface showing the Network Interfaces list, with port1 and a named physical interface configured.',
              },
            },
            'That was it for the first week, I’m excited for the next weeks & I’ll be looking into some projects that I can demonstrate these new skills I’ve learnt. Bye!',
            {
              quote:
                'Disc: I’m only gonna use Claude for typo and misinformation check in these posts.',
            },
          ],
        },
      ],
    },
  ],
}

export const publishedEntries = (section) =>
  section.entries.filter((entry) => !entry.draft)
