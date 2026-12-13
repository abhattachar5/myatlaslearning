// content/y7/computing/islands/t02.js — Year 7 Computing Topic 2: Binary & Data Representation
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-02-1-1", islandId:"c7i-02-1", front:"What is binary?",
   back:"Binary is a number system with only two digits, 0 and 1. Computers use it because their circuits have two states: on (1) and off (0).", difficulty:1, category:"definition"},
  {id:"c7fc-02-1-2", islandId:"c7i-02-1", front:"What are the place values in an 8-bit binary number?",
   back:"From left to right:\n128, 64, 32, 16, 8, 4, 2, 1\n\nEach column is worth double the one to its right.", difficulty:1, category:"definition"},
  {id:"c7fc-02-1-3", islandId:"c7i-02-1", front:"What is the largest number you can store in 8 bits?",
   back:"255 (11111111 in binary).\n\n8 bits give 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 different values, from 0 to 255.", difficulty:2, category:"concept"},
  {id:"c7fc-02-1-4", islandId:"c7i-02-1", front:"What is \"denary\"?",
   back:"Denary is the normal number system we use every day. It has ten digits (0 to 9) and is also called decimal or base 10.", difficulty:1, category:"definition"},
  {id:"c7fc-02-2-1", islandId:"c7i-02-2", front:"What is 1 + 1 in binary?",
   back:"1 + 1 = 10 in binary. Write 0 and carry 1 into the next column.", difficulty:1, category:"definition"},
  {id:"c7fc-02-2-2", islandId:"c7i-02-2", front:"How do you convert a denary number to binary?",
   back:"Work along the place values 128, 64, 32, 16, 8, 4, 2, 1. If the value fits into the remaining number, write 1 and subtract it. If not, write 0.", difficulty:1, category:"definition"},
  {id:"c7fc-02-2-3", islandId:"c7i-02-2", front:"What is overflow in binary addition?",
   back:"Overflow happens when the result of an addition needs more bits than are available (for example a 9-bit answer in an 8-bit system). The extra bit is lost, giving a wrong answer.", difficulty:2, category:"concept"},
  {id:"c7fc-02-2-4", islandId:"c7i-02-2", front:"What is 00001010 in denary?",
   back:"8 + 2 = 10.\n\nBinary 00001010 is the denary number 10.", difficulty:1, category:"definition"},
  {id:"c7fc-02-3-1", islandId:"c7i-02-3", front:"What is ASCII?",
   back:"ASCII is a character set that gives each letter, digit and symbol a unique binary number so that text can be stored. For example, A = 65 and a = 97.", difficulty:1, category:"definition"},
  {id:"c7fc-02-3-2", islandId:"c7i-02-3", front:"What is a pixel?",
   back:"A pixel (picture element) is the smallest dot of a digital image. Each pixel is stored as a binary colour code.", difficulty:1, category:"definition"},
  {id:"c7fc-02-3-3", islandId:"c7i-02-3", front:"What is the difference between resolution and colour depth?",
   back:"Resolution = the number of pixels in the image.\n\nColour depth = the number of bits used to store each pixel's colour.\n\nIncreasing either makes the file bigger.", difficulty:2, category:"concept"},
  {id:"c7fc-02-3-4", islandId:"c7i-02-3", front:"What is a sample in digital sound?",
   back:"A sample is a measurement of the height of a sound wave at one moment in time, stored as a binary number. The sample rate is how many samples are taken each second.", difficulty:1, category:"definition"}
);

Object.assign(QUESTIONS, {
  "c7i-02-1": [
    {q:"Which two digits does binary use?", opts:["1 and 10", "0 and 1", "0 and 9", "1 and 2"], c:1, e:"Binary is base 2, so it only uses 0 and 1."},
    {q:"Why do computers use binary?", opts:["They cannot count above 10", "Binary was invented by the internet", "Their circuits have two states: on and off", "It is easier for people to read"], c:2, e:"Transistors are switches that are either on or off."},
    {q:"What is the denary value of 00000101?", opts:["4", "5", "101", "15"], c:1, e:"4 + 1 = 5."},
    {q:"What is the denary value of 00001000?", opts:["1000", "8", "4", "16"], c:1, e:"Only the 8 column has a 1."},
    {q:"What is the denary value of 00010011?", opts:["23", "13", "21", "19"], c:3, e:"16 + 2 + 1 = 19."},
    {q:"What is the denary value of 11111111?", opts:["128", "256", "127", "255"], c:3, e:"128+64+32+16+8+4+2+1 = 255."},
    {q:"What is the place value of the left-most column in an 8-bit number?", opts:["8", "128", "256", "64"], c:1, e:"The columns are 128, 64, 32, 16, 8, 4, 2, 1."},
    {q:"What is the denary value of 01100100?", opts:["36", "64", "110", "100"], c:3, e:"64 + 32 + 4 = 100."},
    {q:"How many different values can 8 bits store?", opts:["256", "128", "8", "255"], c:0, e:"2 to the power 8 is 256 (from 0 to 255).", depth:"greater-depth"},
    {q:"Which binary number is the biggest?", opts:["01011111", "01111111", "10010000", "00111111"], c:2, e:"10010000 = 144. The others are 127, 95 and 63.", depth:"greater-depth"}
  ],
  "c7i-02-2": [
    {q:"What is denary 6 in 8-bit binary?", opts:["00000110", "00000101", "01100000", "00001100"], c:0, e:"4 + 2 = 6."},
    {q:"What is denary 17 in 8-bit binary?", opts:["00100001", "00010010", "00010001", "00001111"], c:2, e:"16 + 1 = 17."},
    {q:"What is denary 40 in 8-bit binary?", opts:["00101000", "00011000", "00100100", "01010000"], c:0, e:"32 + 8 = 40."},
    {q:"What is denary 128 in 8-bit binary?", opts:["11000000", "01111111", "00000001", "10000000"], c:3, e:"Only the 128 column is needed."},
    {q:"What is binary 1 + 1?", opts:["11", "2", "0", "10"], c:3, e:"1 + 1 = 10 (write 0, carry 1)."},
    {q:"What is 0011 + 0001 in binary?", opts:["0010", "0111", "1000", "0100"], c:3, e:"3 + 1 = 4, which is 0100."},
    {q:"What is 0101 + 0101 in binary?", opts:["0110", "1010", "1100", "1001"], c:1, e:"5 + 5 = 10, which is 1010."},
    {q:"What is denary 100 in 8-bit binary?", opts:["00110100", "01001100", "01100010", "01100100"], c:3, e:"64 + 32 + 4 = 100."},
    {q:"What is 00001111 + 00000001?", opts:["00011111", "00010000", "10000000", "00001110"], c:1, e:"15 + 1 = 16.", depth:"greater-depth"},
    {q:"Adding 11111111 and 00000001 in an 8-bit system causes what problem?", opts:["A syntax error", "Nothing - it works perfectly", "Underflow", "Overflow, because the answer needs 9 bits"], c:3, e:"255 + 1 = 256, which needs 9 bits to store.", depth:"greater-depth"}
  ],
  "c7i-02-3": [
    {q:"What does a character set like ASCII do?", opts:["Connects to the internet", "Compresses images", "Measures sound waves", "Gives each character a unique binary number"], c:3, e:"Each character maps to a number which is stored in binary."},
    {q:"In ASCII, capital A is 65. What would capital B be?", opts:["97", "66", "67", "64"], c:1, e:"The codes go up in order: A=65, B=66."},
    {q:"What is a pixel?", opts:["A type of sound", "The smallest dot in a digital image", "A computer virus", "A unit of storage"], c:1, e:"Images are grids of pixels."},
    {q:"What does increasing the resolution of an image do?", opts:["Makes the file smaller", "Adds more pixels, making it sharper and the file larger", "Reduces the colours", "Makes it black and white"], c:1, e:"More pixels mean more detail but more data."},
    {q:"What does colour depth measure?", opts:["The size of the screen", "The number of pixels", "The number of bits used for each pixel", "The brightness of the monitor"], c:2, e:"More bits per pixel allow more colours."},
    {q:"What is the sample rate of sound?", opts:["The number of speakers", "How many samples are taken each second", "How long the file is", "How loud the sound is"], c:1, e:"Sample rate is measured in samples per second (hertz)."},
    {q:"Why does a higher sample rate usually make a bigger file?", opts:["The sound is louder", "More measurements must be stored", "The file uses colour", "It uses ASCII"], c:1, e:"More samples per second means more binary data."},
    {q:"Which character set can store emojis and many world alphabets?", opts:["Binary", "Pixel", "Unicode", "Denary"], c:2, e:"Unicode has far more characters than ASCII."},
    {q:"A 1-bit image is 8 pixels wide and 8 pixels high. How many bytes does it need?", opts:["64", "1", "16", "8"], c:3, e:"64 pixels x 1 bit = 64 bits, and 64 / 8 = 8 bytes.", depth:"greater-depth"},
    {q:"Two photos are the same size on screen, but one has twice as many pixels. Which statement is true?", opts:["It uses fewer bits in total", "It has a lower colour depth", "It has a higher resolution and is likely a larger file", "It must be black and white"], c:2, e:"More pixels means higher resolution and more data to store.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-02-1": "<h2>Binary Basics</h2>\n<p>Inside a computer are billions of tiny switches called <strong>transistors</strong>. Each switch is either <strong>on</strong> or <strong>off</strong>. We write \"on\" as <strong>1</strong> and \"off\" as <strong>0</strong>. This two-digit number system is called <strong>binary</strong>. Everyday numbers use ten digits (0-9) and are called <strong>denary</strong> (or decimal).</p>\n<p>In denary, each column is worth 10 times the one to its right (1, 10, 100...). In binary, each column is worth <strong>2 times</strong> the one to its right. For an 8-bit number (one byte) the column values are:</p>\n<table class=\"lesson-table\"><tr><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr></table>\n<h3>Worked example</h3>\n<p>Convert <strong>00101101</strong> to denary. Write it under the place values: 32 + 8 + 4 + 1 (the columns with a 1). 32 + 8 + 4 + 1 = <strong>45</strong>.</p>\n<p>The largest 8-bit number is <strong>11111111</strong> = 255. With 8 bits you can make 256 different values (0 to 255).</p>\n<h3>Common mistake</h3>\n<p>Do not read binary as a normal number. <strong>101</strong> in binary is 4 + 1 = 5, not one hundred and one.</p>",
  "c7i-02-2": "<h2>Converting &amp; Adding Binary</h2>\n<p>To convert <strong>denary to binary</strong>, go along the place values 128, 64, 32, 16, 8, 4, 2, 1. For each one: if it fits into what is left, write <strong>1</strong> and subtract it; otherwise write <strong>0</strong>.</p>\n<h3>Worked example: convert 77</h3>\n<p>128 doesn't fit (0). 64 fits: 77 - 64 = 13 (1). 32 no (0). 16 no (0). 8 fits: 13 - 8 = 5 (1). 4 fits: 5 - 4 = 1 (1). 2 no (0). 1 fits (1). So 77 = <strong>01001101</strong>.</p>\n<p><strong>Binary addition</strong> follows four rules: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). Work from the right, like column addition.</p>\n<h3>Worked example: 0110 + 0011</h3>\n<p>Right column: 0 + 1 = 1. Next: 1 + 1 = 10, write 0, carry 1. Next: 1 + 0 + carry 1 = 10, write 0, carry 1. Left: 0 + 0 + carry 1 = 1. Answer <strong>1001</strong> (6 + 3 = 9 &#10003;).</p>\n<p>If the answer needs more than 8 bits, the extra bit cannot be stored. This is called <strong>overflow</strong>.</p>\n<h3>Common mistake</h3>\n<p>Writing 1 + 1 = 2. There is no digit 2 in binary: 1 + 1 = <strong>10</strong>.</p>",
  "c7i-02-3": "<h2>Representing Text, Images &amp; Sound</h2>\n<p>Computers only store 1s and 0s, so everything must be <strong>encoded</strong> into binary.</p>\n<p><strong>Text:</strong> every character is given a number in a <strong>character set</strong>. In <strong>ASCII</strong>, capital A is 65, B is 66, and so on; lowercase a is 97. Each ASCII character uses 7 or 8 bits. <strong>Unicode</strong> is a larger character set that includes emojis and alphabets from around the world.</p>\n<p><strong>Images:</strong> a picture is a grid of tiny squares called <strong>pixels</strong>. Each pixel has a binary colour code. <strong>Resolution</strong> is the number of pixels (more pixels = sharper image). <strong>Colour depth</strong> is the number of bits per pixel (more bits = more colours). Higher resolution and colour depth mean a bigger file.</p>\n<p><strong>Sound:</strong> sound is a smooth wave. The computer measures the wave height many times per second. Each measurement is a <strong>sample</strong>, stored as a binary number. The <strong>sample rate</strong> is how many samples per second. More samples give better quality, but a bigger file.</p>\n<h3>Worked example</h3>\n<p>A black-and-white image uses 1 bit per pixel (0 = white, 1 = black). A 10 x 10 image has 100 pixels, so needs 100 bits = 12.5 bytes.</p>\n<h3>Common mistake</h3>\n<p>Resolution is about <em>how many</em> pixels. Colour depth is about <em>how many bits</em> each pixel uses. They are different.</p>"
});
