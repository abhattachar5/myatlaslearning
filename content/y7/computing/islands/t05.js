// content/y7/computing/islands/t05.js — Year 7 Computing Topic 5: Networks & the Internet
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-05-1-1", islandId:"c7i-05-1", front:"What is a network?",
   back:"A network is two or more computers or devices connected together so they can share data, files and resources.", difficulty:1, category:"definition"},
  {id:"c7fc-05-1-2", islandId:"c7i-05-1", front:"What is the difference between a LAN and a WAN?",
   back:"A LAN (Local Area Network) covers a small area, such as a school or house.\n\nA WAN (Wide Area Network) covers a large geographical area. The internet is the biggest WAN.", difficulty:1, category:"definition"},
  {id:"c7fc-05-1-3", islandId:"c7i-05-1", front:"What does a router do?",
   back:"A router connects different networks together and directs data between them, for example linking a home network to the internet.", difficulty:1, category:"definition"},
  {id:"c7fc-05-1-4", islandId:"c7i-05-1", front:"What is a star network?",
   back:"A network where every device is connected to a central switch. One broken cable only affects one device, but if the switch fails the whole network stops.", difficulty:2, category:"concept"},
  {id:"c7fc-05-2-1", islandId:"c7i-05-2", front:"What is the difference between the internet and the World Wide Web?",
   back:"The internet is the global network of connected computers and cables.\n\nThe World Wide Web is the collection of web pages and sites accessed over the internet using a browser.", difficulty:1, category:"definition"},
  {id:"c7fc-05-2-2", islandId:"c7i-05-2", front:"What is an IP address?",
   back:"A unique number given to each device on a network so that data can be sent to the right place, like a postal address.", difficulty:1, category:"definition"},
  {id:"c7fc-05-2-3", islandId:"c7i-05-2", front:"What does DNS do?",
   back:"The Domain Name System converts a website name (URL) into its IP address, like a phone book for the internet.", difficulty:1, category:"definition"},
  {id:"c7fc-05-2-4", islandId:"c7i-05-2", front:"What is a packet?",
   back:"A small chunk of data that a message is split into before being sent across a network. Each packet carries its destination address and a sequence number so it can be reassembled in order.", difficulty:2, category:"concept"}
);

Object.assign(QUESTIONS, {
  "c7i-05-1": [
    {q:"What is a network?", opts:["A kind of software", "A single laptop", "Two or more connected devices that can share data", "A type of storage"], c:2, e:"Networks let devices communicate and share."},
    {q:"What does LAN stand for?", opts:["Large Area Network", "Local Area Network", "Linked Access Node", "Long Area Network"], c:1, e:"LANs cover small areas."},
    {q:"What does WAN stand for?", opts:["World Area Number", "Wireless Area Network", "Wide Area Network", "Web Access Node"], c:2, e:"WANs cover large areas."},
    {q:"Which is the largest WAN in the world?", opts:["A school network", "A home Wi-Fi network", "The internet", "A USB cable"], c:2, e:"The internet connects networks across the globe."},
    {q:"Which device connects a home network to the internet?", opts:["Webcam", "Printer", "Router", "Monitor"], c:2, e:"Routers connect different networks."},
    {q:"What is a NIC used for?", opts:["Printing documents", "Storing files", "Cooling the CPU", "Connecting a device to a network"], c:3, e:"A network interface card gives network access."},
    {q:"Which of these is a benefit of networking computers?", opts:["They always run faster", "They need no electricity", "They cannot be hacked", "They can share files and printers"], c:3, e:"Sharing resources is a key benefit."},
    {q:"In a star network, devices connect to...", opts:["The monitor", "Each other in a ring", "A single long cable", "A central switch"], c:3, e:"The switch is at the centre."},
    {q:"What happens in a star network if one cable breaks?", opts:["Only that device loses connection", "All data is deleted", "The whole network stops", "Nothing ever happens"], c:0, e:"Other devices keep their own cables to the switch.", depth:"greater-depth"},
    {q:"A school connects classrooms using switches and links to the internet through a router. Which describes this best?", opts:["It is only a WAN", "The classrooms form a LAN that is connected to a WAN", "It is neither", "It is only a router"], c:1, e:"The building network is a LAN; the internet is a WAN.", depth:"greater-depth"}
  ],
  "c7i-05-2": [
    {q:"Which is the global network of connected networks?", opts:["The internet", "A browser", "A search engine", "The World Wide Web"], c:0, e:"The internet is the infrastructure."},
    {q:"What is the World Wide Web?", opts:["The cables under the sea", "A computer virus", "A type of router", "A collection of web pages accessed using the internet"], c:3, e:"The web runs on the internet."},
    {q:"What is an IP address?", opts:["A website name", "A type of browser", "A kind of virus", "A unique number that identifies a device on a network"], c:3, e:"IP addresses direct data to the right device."},
    {q:"What does DNS do?", opts:["Stores your emails", "Makes the screen brighter", "Blocks viruses", "Turns website names into IP addresses"], c:3, e:"DNS is the internet's phone book."},
    {q:"What are the small chunks that data is split into when sent across a network called?", opts:["Bytes only", "Packets", "Pixels", "Folders"], c:1, e:"Data travels in packets."},
    {q:"What does the padlock and HTTPS in a browser show?", opts:["The website is a game", "The page is free", "The computer is offline", "The connection is encrypted"], c:3, e:"HTTPS means data is encrypted."},
    {q:"Which of these is a URL?", opts:["10110101", "192.168.0.1", "www.example.com", "Router"], c:2, e:"A URL is a web address."},
    {q:"Which of these uses the internet but is NOT the web?", opts:["Email", "Searching in a browser", "Reading an online news page", "Viewing a website"], c:0, e:"Email uses the internet but not web pages."},
    {q:"Why are packets given numbers?", opts:["To make them smaller", "So they are louder", "So they can be put back in the right order when they arrive", "To change the website"], c:2, e:"Packets may arrive out of order.", depth:"greater-depth"},
    {q:"You type a URL into your browser. What happens first?", opts:["The page is deleted", "A DNS server finds the IP address for that name", "Your computer converts it to binary only", "The router switches off"], c:1, e:"The name must be translated into an IP address before the request can be sent.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-05-1": "<h2>Computer Networks</h2>\n<p>A <strong>network</strong> is two or more computers connected so that they can share data and resources such as files, printers and an internet connection.</p>\n<p>A <strong>LAN</strong> (Local Area Network) covers a small area such as a school or home. A <strong>WAN</strong> (Wide Area Network) covers a large area, even the whole world. The <strong>internet</strong> is the largest WAN.</p>\n<p>Key hardware:</p>\n<ul><li><strong>Network interface card (NIC)</strong> - lets a device connect to a network (wired or Wi-Fi).</li><li><strong>Switch</strong> - connects devices in a LAN and sends data only to the device it is meant for.</li><li><strong>Router</strong> - connects different networks together, such as your home LAN to the internet.</li><li><strong>Wireless access point</strong> - lets devices join using Wi-Fi.</li></ul>\n<p>In a <strong>star network</strong> every device connects to a central switch. If one cable breaks, only that device is affected. The cost is that if the central switch fails, the whole network goes down.</p>\n<h3>Worked example</h3>\n<p>In a school, all the classroom computers connect to switches (a LAN). A router links the school to the internet (a WAN).</p>\n<h3>Common mistake</h3>\n<p>A router and a switch are not the same. A <strong>switch</strong> links devices <em>within</em> a network; a <strong>router</strong> links <em>different</em> networks.</p>",
  "c7i-05-2": "<h2>The Internet &amp; the Web</h2>\n<p>The <strong>internet</strong> is the huge global network of connected networks - the physical wires, cables and routers. The <strong>World Wide Web</strong> (the web) is a collection of web pages and websites that you can view <em>using</em> the internet. Email and online games also use the internet, but they are not the web.</p>\n<p>Every device on a network has an <strong>IP address</strong>, a unique number such as 192.168.0.1 that works like a postal address. Websites have friendly names called <strong>URLs</strong> (e.g. www.example.com). A <strong>DNS</strong> (Domain Name System) server works like a phone book: it turns the name into the website's IP address.</p>\n<p>When you send data, it is broken into small chunks called <strong>packets</strong>. Each packet has the destination address and a number. Packets may take different routes and are put back in order when they arrive. <strong>HTTPS</strong> (the padlock in your browser) means the data is <strong>encrypted</strong>, so others cannot read it.</p>\n<h3>Worked example</h3>\n<p>You type a URL. Your browser asks a DNS server for the IP address. It sends a request in packets to that address. The web server replies with the page in packets, which your browser reassembles.</p>\n<h3>Common mistake</h3>\n<p>The internet and the web are <strong>not</strong> the same. The internet is the infrastructure; the web is a service that runs on it.</p>"
});
