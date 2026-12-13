// content/y7/computing/islands/t01.js — Year 7 Computing Topic 1: Computer Systems
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-01-1-1", islandId:"c7i-01-1", front:"What does CPU stand for and what does it do?",
   back:"CPU stands for Central Processing Unit.\n\nIt is the \"brain\" of the computer. It carries out the instructions of programs by fetching, decoding and executing them. Its speed is measured in gigahertz (GHz).", difficulty:1, category:"definition"},
  {id:"c7fc-01-1-2", islandId:"c7i-01-1", front:"What is RAM?",
   back:"RAM (Random Access Memory) is the computer's short-term, fast memory. It holds the programs and data currently in use.\n\nIt is volatile: its contents are lost when the power is turned off.", difficulty:1, category:"definition"},
  {id:"c7fc-01-1-3", islandId:"c7i-01-1", front:"What does \"volatile\" mean for computer memory?",
   back:"Volatile memory loses its contents when the power is switched off. RAM is volatile.\n\nNon-volatile storage (like an SSD) keeps its data without power.", difficulty:2, category:"concept"},
  {id:"c7fc-01-1-4", islandId:"c7i-01-1", front:"What is the motherboard?",
   back:"The motherboard is the main circuit board in a computer. The CPU, RAM and other components all plug into it, and it lets them communicate with each other.", difficulty:1, category:"definition"},
  {id:"c7fc-01-2-1", islandId:"c7i-01-2", front:"Give three examples of input devices.",
   back:"Keyboard, mouse, microphone, webcam, scanner and touchscreen are all input devices. They send data into the computer.", difficulty:1, category:"definition"},
  {id:"c7fc-01-2-2", islandId:"c7i-01-2", front:"Give three examples of output devices.",
   back:"Monitor, speakers, headphones and printers are output devices. They send data out of the computer to the user.", difficulty:1, category:"definition"},
  {id:"c7fc-01-2-3", islandId:"c7i-01-2", front:"How many bits are in a byte?",
   back:"There are 8 bits in 1 byte.\n\nA bit is a single 1 or 0, the smallest unit of data.", difficulty:1, category:"definition"},
  {id:"c7fc-01-2-4", islandId:"c7i-01-2", front:"Name the three main types of storage.",
   back:"1. Magnetic (hard disk drives)\n2. Solid-state (SSDs, USB sticks, memory cards)\n3. Optical (CDs, DVDs, Blu-ray)", difficulty:2, category:"concept"}
);

Object.assign(QUESTIONS, {
  "c7i-01-1": [
    {q:"What does CPU stand for?", opts:["Central Program Utility", "Computer Personal Unit", "Central Processing Unit", "Control Panel Unit"], c:2, e:"CPU stands for Central Processing Unit - the part that carries out instructions."},
    {q:"Which part of a computer is often called its \"brain\"?", opts:["The keyboard", "The CPU", "The monitor", "The power supply"], c:1, e:"The CPU processes instructions, so it is called the brain of the computer."},
    {q:"What happens to the data in RAM when the computer is switched off?", opts:["It moves to the monitor", "It is kept for a week", "It is saved to the CPU", "It is lost"], c:3, e:"RAM is volatile, so it loses its contents without power."},
    {q:"Which of these keeps your files even when the computer is turned off?", opts:["The graphics output", "Storage such as an SSD", "The CPU cache only", "RAM"], c:1, e:"Storage is non-volatile, so files stay saved without power."},
    {q:"What is the main circuit board that connects all the components together called?", opts:["The router", "The motherboard", "The keyboard", "The heatsink"], c:1, e:"Components plug into the motherboard, which lets them communicate."},
    {q:"What are the three stages of the basic computer cycle?", opts:["Save, copy, delete", "Input, process, output", "Type, print, scan", "Start, stop, restart"], c:1, e:"A computer takes input, processes it, then produces output."},
    {q:"CPU speed is measured in which unit?", opts:["Gigabytes (GB)", "Gigahertz (GHz)", "Decibels", "Pixels"], c:1, e:"GHz tells you how many billions of cycles the CPU can carry out each second."},
    {q:"A game you are playing is held in which part of the computer so the CPU can reach it quickly?", opts:["The mouse", "The motherboard", "RAM", "The monitor"], c:2, e:"Programs in use are loaded from storage into fast RAM."},
    {q:"Why is a CPU with several cores useful?", opts:["It never needs RAM", "It stores more files", "It can work on more than one task at the same time", "It uses no electricity"], c:2, e:"Each core can carry out instructions, so multiple tasks can run together.", depth:"greater-depth"},
    {q:"A friend says \"RAM and storage are the same thing\". Which is the best reply?", opts:["No - RAM is permanent and storage is temporary", "No - RAM is fast and temporary, storage is slower but permanent", "Yes - they both lose data when switched off", "Yes - both are only used for output"], c:1, e:"RAM is volatile and fast; storage is non-volatile and used to keep files.", depth:"greater-depth"}
  ],
  "c7i-01-2": [
    {q:"Which of these is an input device?", opts:["A monitor", "A speaker", "A printer", "A microphone"], c:3, e:"A microphone sends sound data into the computer."},
    {q:"Which of these is an output device?", opts:["A keyboard", "A scanner", "A printer", "A webcam"], c:2, e:"A printer produces results from the computer."},
    {q:"How many bits are in one byte?", opts:["10", "8", "4", "16"], c:1, e:"1 byte = 8 bits."},
    {q:"Which unit is the smallest?", opts:["Terabyte (TB)", "Megabyte (MB)", "Kilobyte (KB)", "Gigabyte (GB)"], c:2, e:"KB is smaller than MB, GB and TB."},
    {q:"Which type of storage has no moving parts?", opts:["Solid-state (SSD)", "Magnetic hard disk", "Floppy disk", "Optical disc"], c:0, e:"SSDs use flash memory with no moving parts."},
    {q:"How many megabytes are in 1 gigabyte?", opts:["1,000,000", "10", "1,000", "100"], c:2, e:"1 GB = 1,000 MB."},
    {q:"Which storage type uses a laser to read data?", opts:["Solid-state", "Magnetic", "Optical", "Volatile"], c:2, e:"CDs and DVDs are read by a laser."},
    {q:"A touchscreen is special because it is...", opts:["Only an input device", "A storage device", "Only an output device", "Both an input and an output device"], c:3, e:"You touch it to give input, and it displays output."},
    {q:"A song file is 5 MB. How many fit on a 1 GB USB stick?", opts:["500", "2,000", "20", "200"], c:3, e:"1 GB = 1,000 MB. 1,000 divided by 5 is 200.", depth:"greater-depth"},
    {q:"Which is the best reason to choose an SSD over a magnetic hard disk for a laptop?", opts:["It uses a laser", "It is always cheaper per gigabyte", "It is faster and more robust because it has no moving parts", "It loses data when switched off"], c:2, e:"SSDs are quicker and cope better with knocks, which suits portable laptops.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-01-1": "<h2>Inside a Computer</h2>\n<p>A computer is a machine that takes <strong>input</strong>, <strong>processes</strong> it and produces <strong>output</strong>. It can also <strong>store</strong> data for later. Everything a computer does follows this simple cycle.</p>\n<p>The <strong>CPU</strong> (Central Processing Unit) is the \"brain\" of the computer. It carries out instructions, one tiny step at a time, millions or billions of times every second. Its speed is measured in <strong>gigahertz (GHz)</strong>. A modern CPU may have several <strong>cores</strong>, which means it can work on more than one task at once.</p>\n<p><strong>RAM</strong> (Random Access Memory) is the computer's short-term memory. It holds the programs and data that are being used <em>right now</em>. RAM is very fast but <strong>volatile</strong>, which means everything in it is lost when the power is switched off.</p>\n<p><strong>Storage</strong> (a hard disk drive or a solid-state drive) keeps your files and programs permanently, even when the power is off. It is <strong>non-volatile</strong>. All of these parts are connected to the <strong>motherboard</strong>, the main circuit board.</p>\n<h3>Worked example</h3>\n<p>You open a game. The game is copied from <strong>storage</strong> into <strong>RAM</strong> so the <strong>CPU</strong> can reach it quickly. You press a key (<strong>input</strong>), the CPU works out what should happen (<strong>process</strong>) and the screen changes (<strong>output</strong>).</p>\n<h3>Common mistake</h3>\n<p>Many people mix up RAM and storage. Remember: <strong>RAM is for what you are doing now (temporary); storage is for what you want to keep (permanent).</strong></p>",
  "c7i-01-2": "<h2>Input, Output &amp; Storage</h2>\n<p><strong>Input devices</strong> send data <em>into</em> a computer: keyboard, mouse, microphone, webcam, scanner and touchscreen. <strong>Output devices</strong> send data <em>out</em>: monitor, speakers, headphones and printer. Some devices, like a touchscreen, do both.</p>\n<p><strong>Storage devices</strong> keep data. There are three main types. <strong>Magnetic</strong> storage (hard disk drives) is cheap and holds a lot, but has moving parts. <strong>Solid-state</strong> storage (SSDs and USB sticks) has no moving parts, so it is fast and tough. <strong>Optical</strong> storage (CDs, DVDs) uses a laser to read pits on a disc.</p>\n<p>Computers measure data in <strong>bits</strong>. A bit is a single 1 or 0. <strong>8 bits make 1 byte</strong>. Then: 1 kilobyte (KB) = 1,000 bytes; 1 megabyte (MB) = 1,000 KB; 1 gigabyte (GB) = 1,000 MB; 1 terabyte (TB) = 1,000 GB.</p>\n<h3>Worked example</h3>\n<p>A photo is 4 MB. How many fit on a 2 GB memory card? 2 GB = 2,000 MB. 2,000 &divide; 4 = <strong>500 photos</strong>.</p>\n<h3>Common mistake</h3>\n<p>A <strong>bit</strong> is the smallest unit, <strong>not</strong> the same as a byte. A byte is 8 bits.</p>"
});
