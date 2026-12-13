// content/y7/computing/islands/t03.js — Year 7 Computing Topic 3: Algorithms & Computational Thinking
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-03-1-1", islandId:"c7i-03-1", front:"What is an algorithm?",
   back:"An algorithm is a precise, step-by-step set of instructions for solving a problem or completing a task.", difficulty:1, category:"definition"},
  {id:"c7fc-03-1-2", islandId:"c7i-03-1", front:"What is decomposition?",
   back:"Decomposition means breaking a large, complex problem down into smaller, more manageable parts.", difficulty:1, category:"definition"},
  {id:"c7fc-03-1-3", islandId:"c7i-03-1", front:"What is abstraction?",
   back:"Abstraction means removing unnecessary detail and focusing only on what is important to solve the problem. A tube map is an abstraction: it shows connections, not exact distances.", difficulty:2, category:"concept"},
  {id:"c7fc-03-1-4", islandId:"c7i-03-1", front:"What is pattern recognition?",
   back:"Pattern recognition is spotting similarities, trends or repeated steps in a problem, so that one solution can be reused.", difficulty:1, category:"definition"},
  {id:"c7fc-03-2-1", islandId:"c7i-03-2", front:"Which flowchart symbol is used for a decision?",
   back:"A diamond. It contains a question with two exits, usually labelled Yes and No (or True and False).", difficulty:1, category:"definition"},
  {id:"c7fc-03-2-2", islandId:"c7i-03-2", front:"Which flowchart symbol shows input or output?",
   back:"A parallelogram.", difficulty:1, category:"definition"},
  {id:"c7fc-03-2-3", islandId:"c7i-03-2", front:"What is pseudocode?",
   back:"Pseudocode is a way of writing an algorithm in structured, programming-like English. It is not tied to any specific programming language, so it can be turned into any language later.", difficulty:1, category:"definition"},
  {id:"c7fc-03-2-4", islandId:"c7i-03-2", front:"What is a trace table?",
   back:"A trace table is a table used to follow an algorithm step by step, showing how the value of each variable changes. It is used to test algorithms and find errors.", difficulty:2, category:"concept"},
  {id:"c7fc-03-3-1", islandId:"c7i-03-3", front:"How does a linear search work?",
   back:"It checks each item in turn from the start of the list until it finds the target or reaches the end. It works on unsorted lists.", difficulty:1, category:"definition"},
  {id:"c7fc-03-3-2", islandId:"c7i-03-3", front:"How does a binary search work?",
   back:"It looks at the middle item of a sorted list. If it is the target, stop. Otherwise it discards the half that cannot contain the target and repeats on the other half.", difficulty:1, category:"definition"},
  {id:"c7fc-03-3-3", islandId:"c7i-03-3", front:"What must be true of a list before binary search?",
   back:"The list must be sorted into order. Binary search relies on knowing which half to discard.", difficulty:2, category:"concept"},
  {id:"c7fc-03-3-4", islandId:"c7i-03-3", front:"How does a bubble sort work?",
   back:"It compares pairs of neighbouring items and swaps them if they are in the wrong order. It repeats passes through the list until no more swaps are needed.", difficulty:1, category:"definition"}
);

Object.assign(QUESTIONS, {
  "c7i-03-1": [
    {q:"What is an algorithm?", opts:["A type of computer virus", "A programming language", "A step-by-step set of instructions to solve a problem", "A piece of hardware"], c:2, e:"An algorithm is the plan of steps."},
    {q:"Breaking a big problem into smaller parts is called...", opts:["Abstraction", "Iteration", "Debugging", "Decomposition"], c:3, e:"Decomposition splits a problem into manageable pieces."},
    {q:"Ignoring unnecessary detail to focus on what matters is called...", opts:["Decomposition", "Compilation", "Overflow", "Abstraction"], c:3, e:"Abstraction hides irrelevant detail."},
    {q:"Spotting that several tasks use the same steps is an example of...", opts:["Sampling", "Pattern recognition", "Overflow", "Encryption"], c:1, e:"Finding similarities lets you reuse a solution."},
    {q:"A good algorithm must be...", opts:["Vague and flexible", "Written in Python", "As long as possible", "Precise and in the correct order"], c:3, e:"Each step must be clear and the order must be right."},
    {q:"A map of the London Underground shows stations and connections but not exact distances. This is an example of...", opts:["Input", "Decomposition", "Abstraction", "Storage"], c:2, e:"Unneeded detail is left out."},
    {q:"You plan a school play by splitting it into script, costumes, music and lighting. This is...", opts:["Sorting", "Decomposition", "Iteration", "Abstraction"], c:1, e:"The big task is split into smaller parts."},
    {q:"Which is the difference between an algorithm and a program?", opts:["An algorithm is the plan; a program is the plan written in a programming language", "They are exactly the same", "An algorithm needs a computer, a program does not", "A program is always shorter"], c:0, e:"Algorithms can be written in plain English or diagrams."},
    {q:"Why might a vague instruction like \"make the tea nicely\" be a poor step in an algorithm?", opts:["It cannot be done in a flowchart", "It uses too many numbers", "It is too short", "It is not precise enough to follow exactly"], c:3, e:"Computers need precise, unambiguous steps.", depth:"greater-depth"},
    {q:"A team writes code for a game with many levels. They notice every level needs the same \"move the player\" steps. What should they do?", opts:["Delete the movement", "Make the game smaller", "Spot the pattern and write the steps once, then reuse them", "Write the steps again for every level"], c:2, e:"Pattern recognition saves time and reduces errors.", depth:"greater-depth"}
  ],
  "c7i-03-2": [
    {q:"Which flowchart shape represents a decision?", opts:["Parallelogram", "Diamond", "Rectangle", "Oval"], c:1, e:"Decisions are diamonds with Yes/No exits."},
    {q:"Which flowchart shape is used for Start and End?", opts:["Oval", "Parallelogram", "Diamond", "Arrow"], c:0, e:"Terminators are ovals."},
    {q:"Which flowchart shape is used for input and output?", opts:["Parallelogram", "Rectangle", "Diamond", "Oval"], c:0, e:"Input/output uses a parallelogram."},
    {q:"What is pseudocode?", opts:["A kind of virus", "A type of diagram", "A structured way of writing an algorithm using English-like statements", "A real programming language"], c:2, e:"It is not real code but looks similar."},
    {q:"What is a trace table used for?", opts:["Connecting to the internet", "Drawing pictures", "Storing files", "Following an algorithm step by step to see how variables change"], c:3, e:"It helps find logic errors."},
    {q:"What do arrows in a flowchart show?", opts:["The speed of the CPU", "The order in which steps are followed", "The size of the program", "Where to save the file"], c:1, e:"Arrows show the flow."},
    {q:"In the pseudocode \"total = 2 + 3\", what is the final value of total?", opts:["2", "23", "3", "5"], c:3, e:"2 + 3 = 5."},
    {q:"Which pseudocode word usually starts a decision?", opts:["IF", "FOR", "OUTPUT", "NEXT"], c:0, e:"IF checks a condition."},
    {q:"What does this output? total = 0, FOR i = 1 TO 4: total = total + i, OUTPUT total", opts:["10", "6", "24", "4"], c:0, e:"1+2+3+4 = 10.", depth:"greater-depth"},
    {q:"Why is pseudocode useful before writing real code?", opts:["It runs faster than real code", "It never has errors", "It is required by every computer", "It lets you plan the logic without worrying about exact syntax"], c:3, e:"You can focus on the algorithm first.", depth:"greater-depth"}
  ],
  "c7i-03-3": [
    {q:"Which search checks every item one at a time?", opts:["Linear search", "Bubble search", "Merge search", "Binary search"], c:0, e:"Linear search goes through the list in order."},
    {q:"What must be true about a list before using a binary search?", opts:["It must be short", "It must contain only numbers over 100", "It must be stored on paper", "It must be sorted"], c:3, e:"Binary search depends on sorted order."},
    {q:"In a binary search, which item is checked first?", opts:["The first item", "The middle item", "A random item", "The last item"], c:1, e:"It starts in the middle and halves the list."},
    {q:"Which is usually faster for a very long sorted list?", opts:["Neither works", "They are always equal", "Binary search", "Linear search"], c:2, e:"Binary search halves the list each time."},
    {q:"What does a bubble sort do when two neighbouring items are in the wrong order?", opts:["Swaps them", "Ignores them", "Adds them together", "Deletes one"], c:0, e:"Swapping neighbours is the core step."},
    {q:"Which sort repeatedly compares neighbouring items and swaps them?", opts:["Random sort", "Bubble sort", "Binary sort", "Linear sort"], c:1, e:"This is the definition of bubble sort."},
    {q:"A list is [8, 3, 5]. After one bubble sort pass what is the list?", opts:["[3, 8, 5]", "[3, 5, 8]", "[8, 5, 3]", "[5, 3, 8]"], c:1, e:"8 swaps past 3 then 5: [3, 5, 8]."},
    {q:"To find 7 in [1, 3, 5, 7, 9] using binary search, which value is checked first?", opts:["5", "9", "1", "7"], c:0, e:"The middle value of five items is the third item, 5."},
    {q:"Why might a linear search be better than sorting first and then binary searching a list you only search once?", opts:["Linear search is always faster", "Sorting takes time, so for a single search linear can be quicker", "Binary search does not work on numbers", "Sorting deletes items"], c:1, e:"Sorting has a cost that only pays off with many searches.", depth:"greater-depth"},
    {q:"A sorted list has 1000 items. Roughly how many checks does a binary search need at most?", opts:["About 1000", "About 100", "About 10", "About 500"], c:2, e:"Halving 1000 repeatedly reaches 1 after about 10 steps.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-03-1": "<h2>Computational Thinking</h2>\n<p><strong>Computational thinking</strong> is a way of solving problems so that a computer (or a person) can carry out the solution. It has four key ideas.</p>\n<ul><li><strong>Decomposition</strong> - breaking a big problem into smaller, easier parts.</li>\n<li><strong>Pattern recognition</strong> - spotting things that are similar or repeat.</li>\n<li><strong>Abstraction</strong> - ignoring unnecessary detail and focusing on what matters.</li>\n<li><strong>Algorithms</strong> - writing a clear, step-by-step set of instructions to solve the problem.</li></ul>\n<p>An <strong>algorithm</strong> must be <em>precise</em> (no vague steps), in the <em>correct order</em>, and must finish.</p>\n<h3>Worked example: making a sandwich</h3>\n<p><strong>Decomposition:</strong> get ingredients, slice bread, add filling, put it together. <strong>Pattern:</strong> every sandwich needs bread and a filling. <strong>Abstraction:</strong> we don't care what colour the plate is. <strong>Algorithm:</strong> 1. Take two slices of bread. 2. Spread butter. 3. Add filling. 4. Put slices together.</p>\n<h3>Common mistake</h3>\n<p>An algorithm is <strong>not</strong> the same as a program. An algorithm is the plan; a program is that plan written in a programming language.</p>",
  "c7i-03-2": "<h2>Flowcharts &amp; Pseudocode</h2>\n<p>Algorithms can be shown as a <strong>flowchart</strong>, using standard symbols joined by arrows:</p>\n<ul><li><strong>Oval (terminator)</strong> - Start or End</li><li><strong>Parallelogram</strong> - Input or Output</li><li><strong>Rectangle</strong> - a Process (e.g. add 1 to total)</li><li><strong>Diamond</strong> - a Decision (a Yes/No question)</li></ul>\n<p><strong>Pseudocode</strong> is a way of writing an algorithm using short, programming-like English. It is not a real language, so any person can read it. For example:</p>\n<pre>INPUT age\nIF age &gt;= 13 THEN\n    OUTPUT \"You can join\"\nELSE\n    OUTPUT \"Too young\"\nENDIF</pre>\n<p>A <strong>trace table</strong> lets you follow an algorithm step by step, recording the value of each variable as it changes. This helps you find mistakes.</p>\n<h3>Worked example</h3>\n<pre>total = 0\nFOR i = 1 TO 3\n    total = total + i\nNEXT i</pre>\n<p>i=1: total=1. i=2: total=3. i=3: total=6. The final total is <strong>6</strong>.</p>\n<h3>Common mistake</h3>\n<p>Using a rectangle for a question. Questions with a Yes/No answer always use a <strong>diamond</strong>.</p>",
  "c7i-03-3": "<h2>Searching &amp; Sorting</h2>\n<p>Computers often need to <strong>search</strong> for a value in a list, or <strong>sort</strong> a list into order.</p>\n<p><strong>Linear search</strong> checks each item one at a time from the start until it finds the target or reaches the end. It works on any list, even unsorted, but can be slow for long lists.</p>\n<p><strong>Binary search</strong> only works on a <strong>sorted</strong> list. It checks the <strong>middle</strong> item. If that is the target, it stops. If the target is smaller, it throws away the top half; if larger, the bottom half. It repeats on what is left. Each check halves the list, so it is much faster.</p>\n<h3>Worked example</h3>\n<p>Find 23 in [4, 9, 15, 23, 31, 40, 52]. Middle = 23. Found in <strong>one</strong> check! A linear search would need 4 checks.</p>\n<p><strong>Bubble sort</strong> repeatedly compares neighbouring items and swaps them if they are in the wrong order. After each pass through the list, the largest unsorted item has \"bubbled\" to the end. It repeats until no swaps are needed.</p>\n<h3>Common mistake</h3>\n<p>Using binary search on an unsorted list. It will give the wrong result - the list must be sorted first.</p>"
});
