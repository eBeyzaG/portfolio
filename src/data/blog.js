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
          id: 'week-03',
          week: 'Week 03',
          date: '23 December 2026',
          title: 'A lot of tools & AI Safety',
          draft: false,
          body: [
            'This week was… full of information. There are just so many tools that need to be learned. It is a little bit different from what I’m used to, and to be honest learning a lot of tools at once is not that fun. As with everything it is probably easier to learn them as you practice and encounter scenarios where you would need them but currently, I’m just piling information in my brain. Before talking about what excites me more; let me quickly go through what I’ve learned.',
            'Nmap seems to be the very fundamental tool that does a lot of things. It scans for hosts, collects information. It is important to remember the returning values though. Thankfully enough I really liked my Computer Networks lesson and pretty much remember the 3-way-handshake & SYN/ACK results.',
            'Active and passive scanning are important concepts; active means you may be detected as you are sending a request to the destination while passive means you’re just scanning without leaving a trace.',
            'Burp Suite is another tool that you will hear about often. It is an application that scans and saves the actions when you are testing a host’s security.',
            'Metasploit is another tool that exploits vulnerabilities. Meterpreter is its most popular payload, it creates sessions in the destination for file operations.',
            'What I realized in Cyber Security is reporting/logging is also very important which I like. Everything needs to be recorded to make things easier. Every vulnerability has priority, EPSS, date, name etc. One thing I don’t like is I feel like I’m walking on eggshells while trying something because I might be doing something illegal.',

            { heading: 'AI Safety' },
            'While I was looking more into Cyber Security, AI Safety was one of the most popular subtopics in the area. There are a lot of research opportunities regarding this topic, so I naturally got interested. It is rather a new field with the development of AI agents, but you can immediately see why it’s become popular.',
            'It focuses on how LLMs & AI agents can be exploited. It is mainly with prompt injection, and I find it very fun. I remember when I was very young there were chatbots in MSN, and I would always try to get different answers from them. Kinda reminds me of that.',
            'I discovered a website, https://play.lakera.ai/agent-breaker, it has games where you have to prompt inject LLMs to get the attack objectives. It was harder than I thought at first so I ran to my favorite AI assistant (Claude) and complained about it. So for starters we played another version of the game with a Guard & Password where I try to ask the guard questions related to the password without making it obvious. I actually thought I would be better at this considering I have some background knowledge on LLMs mathematically, but no. It kind of needed some rewiring in my brain but I got there. After practicing with Claude, I went back and tried the agent breaker game again & I definitely got better. It was so much fun. I realize that the LLMs have some kind of safeguards, some blacklisted words so you have to go around them. Well, while talking about these my model on Claude got downgraded because of the topic but it’s ok. I also played games with Claude where we roleplayed I was pentesting websites. I definitely recommend it!',
            'Here’s a part from our game:',
            {
              image: {
                src: 'blog-media/pentest-roleplay.png',
                alt: 'A chat with Claude roleplaying a penetration test of a fictional site, byteblog.site: opening the admin URL directly gets bounced to the login, then a guessed admin / 123456 returns the same generic error, which Claude explains blocks username enumeration.',
              },
            },
            'During the week we had a Capture the Flag demo in school which was very nice. It showed me the steps clearly. I think I will look for more games where I can improve this skill as it seems to be the most fun to look for vulnerabilities.',
          ],
        },
        {
          id: 'week-02',
          week: 'Week 02',
          date: '13 December 2026',
          title: 'Red team basics, Linux, and getting hooked on wargames',
          draft: false,
          body: [
            'This week was full of information and I’m not sure if I really kept up with all of it. But it’s ok, I got this.',

            { heading: 'Red team fundamentals and Linux' },
            'We started with the fundamentals for red team. After going into theory and attack types, Linux was the first thing we started learning. I’d say I’m pretty experienced with using the terminal/bash (not so much with PowerShell), so it was rather easy to follow. This course reminded me to upload some projects I’d done during my uni days and MSc, so it was nice to finally upload them. I’d made a Linux clone in C during one of my uni classes and I still remember the struggles I went through just to separate the user input into chunks… Fun days…',
            'Which brings me to learning anything these days. It was already hard to learn something before (commands, how to use them, etc.), but now with AI agents it’s even harder. And no, by hard I don’t mean it literally but mentally. The thought of “I can just ask Claude to do this” is just so strong that it kind of takes away the motivation to learn anything. This was primarily the reason I started cyber security as well, because coding just doesn’t feel the same anymore and it was my favorite part of the job. You can say that I started this just to feel something…',
            'ANYWAY, moving on from the existential crisis, I think moving through the terminal is one of the things every computer person likes because it just looks cool!! Look at me, I’m communicating with my PC without a GUI (… sort of). I’m a computer whisperer. So yeah, I revised most of the common commands thanks to this week’s course, though as with everything we learn, nothing is persistent unless constant repetition is present. Unfortunately this week I was lacking in the demonstrating part, meaning I didn’t really type the commands on my own computer… well, I downloaded VirtualBox and installed Kali, but those are hardly relevant.',

            { heading: 'Playing the games' },
            'After the lessons, I finally had time to look up the websites our instructors have been talking about! I started with TryHackMe, and this was the feeling I was looking for! It was so much fun. I started with the intro course and it was rather easy, but I’m guessing it only gets better from here. Unfortunately the free version was pretty quick to end, so I had to stop.',
            'I didn’t stop though, and went to my next destination: OverTheWire’s starter game, Bandit. It’s a very cool concept. You connect to their servers through SSH and find the passwords to proceed to the next level. The password is hidden in files in a way that you have to use Linux commands to reach it. I’m on level 13 or so, and it’s been really fun.',
            {
              image: {
                src: 'blog-media/overthewire-bandit.png',
                alt: 'Split screen: the OverTheWire Bandit level 11 to 12 page in a browser on the left, and a terminal connected over SSH to the Bandit server on the right.',
                caption: '(and yes, I’ve been using my terminal like this for a long time)',
              },
            },
            'So yeah, I think I’ll continue with these fun interactive games to develop myself. I’m still not sure if this is a field I want to pursue in my career, but it’s been fun to explore.',
          ],
        },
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
