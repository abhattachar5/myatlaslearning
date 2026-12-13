// content/y7/computing/islands/t04.js — Year 7 Computing Topic 4: Programming Fundamentals
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-04-1-1", islandId:"c7i-04-1", front:"What is a variable?",
   back:"A variable is a named location in memory that stores a value which can change while the program runs.", difficulty:1, category:"definition"},
  {id:"c7fc-04-1-2", islandId:"c7i-04-1", front:"Name four common data types.",
   back:"Integer (whole number), float (decimal), string (text) and Boolean (True or False).", difficulty:1, category:"definition"},
  {id:"c7fc-04-1-3", islandId:"c7i-04-1", front:"What type of data does input() always return?",
   back:"A string - even if the user types a number. Use int() or float() to convert it before doing maths.", difficulty:2, category:"concept"},
  {id:"c7fc-04-1-4", islandId:"c7i-04-1", front:"What does the = sign mean in programming?",
   back:"It is the assignment operator. It stores the value on the right in the variable on the left, e.g. score = 10.", difficulty:1, category:"definition"},
  {id:"c7fc-04-2-1", islandId:"c7i-04-2", front:"What is selection in programming?",
   back:"Selection is when a program chooses which instructions to run depending on a condition, using if, elif and else.", difficulty:1, category:"definition"},
  {id:"c7fc-04-2-2", islandId:"c7i-04-2", front:"What is the difference between = and ==?",
   back:"= assigns a value to a variable (score = 5).\n\n== compares two values and gives True or False (score == 5).", difficulty:1, category:"definition"},
  {id:"c7fc-04-2-3", islandId:"c7i-04-2", front:"What does the AND operator do?",
   back:"AND is True only when both conditions are True.\n\nExample: age > 10 and age < 20 is True for 15, but False for 25.", difficulty:1, category:"definition"},
  {id:"c7fc-04-2-4", islandId:"c7i-04-2", front:"What does NOT do?",
   back:"NOT reverses a Boolean value: not True is False, and not False is True.", difficulty:2, category:"concept"},
  {id:"c7fc-04-3-1", islandId:"c7i-04-3", front:"What is iteration?",
   back:"Iteration means repeating a set of instructions. It is done with loops such as for and while.", difficulty:1, category:"definition"},
  {id:"c7fc-04-3-2", islandId:"c7i-04-3", front:"What is the difference between a for loop and a while loop?",
   back:"A for loop repeats a set number of times (count-controlled).\n\nA while loop repeats as long as a condition is True (condition-controlled).", difficulty:1, category:"definition"},
  {id:"c7fc-04-3-3", islandId:"c7i-04-3", front:"What is the difference between a syntax error and a logic error?",
   back:"A syntax error breaks the rules of the language, so the program will not run.\n\nA logic error means the program runs but produces the wrong result.", difficulty:2, category:"concept"},
  {id:"c7fc-04-3-4", islandId:"c7i-04-3", front:"What is an infinite loop?",
   back:"A loop that never ends because its condition never becomes False, e.g. a while loop where the counter is never changed.", difficulty:1, category:"definition"}
);

Object.assign(QUESTIONS, {
  "c7i-04-1": [
    {q:"What is a variable?", opts:["A named place in memory that stores a value", "A broken piece of code", "A type of loop", "A computer part"], c:0, e:"Variables hold data that can change."},
    {q:"Which data type stores whole numbers?", opts:["Integer", "Boolean", "Float", "String"], c:0, e:"Integers are whole numbers."},
    {q:"Which data type stores text?", opts:["Integer", "Float", "Boolean", "String"], c:3, e:"Strings store text in quotation marks."},
    {q:"Which data type can only be True or False?", opts:["String", "Integer", "Float", "Boolean"], c:3, e:"Booleans have two possible values."},
    {q:"Which data type would you use to store 3.14?", opts:["Integer", "String", "Float", "Boolean"], c:2, e:"Floats store decimals."},
    {q:"What does the code print(\"Hi\") do?", opts:["Displays Hi on the screen", "Saves Hi to a file", "Reads a number", "Deletes Hi"], c:0, e:"print() produces output."},
    {q:"What type does input() return?", opts:["Integer", "Boolean", "String", "Float"], c:2, e:"input() always gives text."},
    {q:"If x = 5 and y = 2, what is x * y?", opts:["3", "7", "52", "10"], c:3, e:"The * symbol multiplies."},
    {q:"What is the result of \"4\" + \"3\" (both strings)?", opts:["Error", "\"7\"", "7", "\"43\""], c:3, e:"Adding strings joins them together (concatenation).", depth:"greater-depth"},
    {q:"Which line correctly turns the typed answer into a whole number?", opts:["age = int(input(\"Age? \"))", "age = input(int(\"Age? \"))", "age = str(input(\"Age? \"))", "age = input(\"Age? \") + 0"], c:0, e:"int() converts the string returned by input() into an integer.", depth:"greater-depth"}
  ],
  "c7i-04-2": [
    {q:"Which keyword starts a decision in Python?", opts:["for", "print", "loop", "if"], c:3, e:"if tests a condition."},
    {q:"Which operator checks if two values are equal?", opts:["=>", "==", "!=", "="], c:1, e:"Double equals compares values."},
    {q:"What does != mean?", opts:["Less than", "Greater than", "Equal to", "Not equal to"], c:3, e:"!= is the not-equal operator."},
    {q:"What is the result of 7 > 3?", opts:["Error", "True", "7", "False"], c:1, e:"7 is greater than 3, so it is True."},
    {q:"What is the result of (5 > 2) and (3 > 9)?", opts:["Error", "False", "True", "5"], c:1, e:"AND needs both parts True, but 3 > 9 is False."},
    {q:"What is the result of (5 > 2) or (3 > 9)?", opts:["True", "False", "Neither", "Error"], c:0, e:"OR needs only one part True."},
    {q:"What does the \"else\" part of an if statement do?", opts:["Repeats the code", "Runs when the condition is False", "Ends the program", "Runs every time"], c:1, e:"else is the fallback path."},
    {q:"What is the result of not (4 == 4)?", opts:["True", "4", "False", "Error"], c:2, e:"4 == 4 is True and not flips it."},
    {q:"If mark = 55, which message does the example in the lesson display (70+ Distinction, 40+ Pass, else Try again)?", opts:["Try again", "Pass", "Nothing", "Distinction"], c:1, e:"55 is less than 70 but at least 40.", depth:"greater-depth"},
    {q:"A program should allow entry only if age is 12 or over AND the user has a ticket. Which condition is correct?", opts:["age == 12 and has_ticket", "age <= 12 and has_ticket == True", "age >= 12 and has_ticket == True", "age >= 12 or has_ticket == True"], c:2, e:"Both conditions must hold, so use and with >= 12.", depth:"greater-depth"}
  ],
  "c7i-04-3": [
    {q:"What is iteration?", opts:["Storing a value", "Repeating instructions", "Making a decision", "Fixing errors"], c:1, e:"Iteration uses loops."},
    {q:"Which loop repeats a fixed number of times?", opts:["for loop", "while loop", "if loop", "print loop"], c:0, e:"for loops are count-controlled."},
    {q:"Which loop repeats while a condition is True?", opts:["input loop", "while loop", "range loop", "for loop"], c:1, e:"while loops are condition-controlled."},
    {q:"How many times does \"for i in range(5):\" run its body?", opts:["4", "0", "6", "5"], c:3, e:"range(5) gives 0 to 4, which is five values."},
    {q:"A missing bracket stopping a program from running is a...", opts:["Pixel error", "Overflow", "Syntax error", "Logic error"], c:2, e:"Syntax errors break language rules."},
    {q:"A program that runs but adds instead of multiplies has a...", opts:["Memory error", "Input error", "Logic error", "Syntax error"], c:2, e:"The code is valid but the logic is wrong."},
    {q:"What is debugging?", opts:["Making a program faster", "Writing a program for the first time", "Deleting a program", "Finding and fixing errors in a program"], c:3, e:"Debugging removes bugs."},
    {q:"What does \"for i in range(1, 4): print(i)\" display?", opts:["1, 2, 3", "0, 1, 2, 3", "2, 3, 4", "1, 2, 3, 4"], c:0, e:"range(1, 4) stops before 4.", depth:"greater-depth"},
    {q:"Why is this loop infinite?  count = 0 / while count < 3: print(\"Hi\")", opts:["count is never increased", "print is wrong", "3 is too small", "It should be a for loop"], c:0, e:"The condition count < 3 stays True forever.", depth:"greater-depth"},
    {q:"Which is a sensible way to find a logic error?", opts:["Add print statements to check variable values as the program runs", "Change the font", "Switch off the computer", "Delete the whole program"], c:0, e:"Printing variables (or using a trace table) shows where behaviour goes wrong.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-04-1": "<h2>Variables, Data Types &amp; Input</h2>\n<p>A <strong>variable</strong> is a named place in memory where a program stores data that can change. You <strong>assign</strong> a value with the equals sign:</p>\n<pre>score = 10\nname = \"Maya\"</pre>\n<p>Every value has a <strong>data type</strong>:</p>\n<ul><li><strong>Integer (int)</strong> - whole numbers, e.g. 7</li><li><strong>Float</strong> - decimal numbers, e.g. 3.14</li><li><strong>String (str)</strong> - text in quotes, e.g. \"hello\"</li><li><strong>Boolean (bool)</strong> - True or False</li></ul>\n<p>Use <code>print()</code> to display output and <code>input()</code> to ask the user. <code>input()</code> always returns a <strong>string</strong>, so convert it with <code>int()</code> or <code>float()</code> to do maths.</p>\n<pre>age = int(input(\"How old are you? \"))\nprint(\"Next year you will be\", age + 1)</pre>\n<h3>Worked example</h3>\n<p>If <code>a = 4</code> and <code>b = 3</code>, then <code>a * b</code> is 12 and <code>a + b</code> is 7. But <code>\"4\" + \"3\"</code> (strings) joins them to make <strong>\"43\"</strong>.</p>\n<h3>Common mistake</h3>\n<p>Forgetting that <code>input()</code> gives text. <code>\"5\" + \"5\"</code> is \"55\", not 10.</p>",
  "c7i-04-2": "<h2>Selection: Making Decisions</h2>\n<p><strong>Selection</strong> lets a program choose between different paths using <code>if</code>, <code>elif</code> (else if) and <code>else</code>.</p>\n<pre>mark = int(input(\"Mark? \"))\nif mark &gt;= 70:\n    print(\"Distinction\")\nelif mark &gt;= 40:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")</pre>\n<p><strong>Comparison operators:</strong> <code>==</code> equal to, <code>!=</code> not equal to, <code>&lt;</code> less than, <code>&gt;</code> greater than, <code>&lt;=</code> less than or equal, <code>&gt;=</code> greater than or equal.</p>\n<p><strong>Boolean operators</strong> combine conditions: <code>and</code> (both must be true), <code>or</code> (at least one must be true) and <code>not</code> (flips true to false).</p>\n<h3>Worked example</h3>\n<p><code>age &gt;= 11 and age &lt;= 18</code> is True when age is 14, but False when age is 20 (because the second part fails).</p>\n<h3>Common mistake</h3>\n<p>Using <code>=</code> instead of <code>==</code>. A single <code>=</code> <em>stores</em> a value; a double <code>==</code> <em>compares</em> two values.</p>",
  "c7i-04-3": "<h2>Iteration &amp; Debugging</h2>\n<p><strong>Iteration</strong> means repeating instructions. A <strong>for loop</strong> repeats a set number of times (<em>count-controlled</em>). A <strong>while loop</strong> repeats while a condition stays True (<em>condition-controlled</em>).</p>\n<pre>for i in range(3):\n    print(\"Hello\")      # prints Hello 3 times\n\ncount = 0\nwhile count &lt; 3:\n    count = count + 1</pre>\n<p>Note: <code>range(3)</code> gives 0, 1, 2, so it runs <strong>3</strong> times.</p>\n<p><strong>Debugging</strong> is finding and fixing errors (bugs). There are two main kinds:</p>\n<ul><li><strong>Syntax error</strong> - the code breaks the rules of the language (e.g. a missing bracket). The program will not run.</li><li><strong>Logic error</strong> - the code runs but gives the wrong answer (e.g. using + instead of *).</li></ul>\n<p>Good debugging tactics: read the error message, use a trace table, add <code>print()</code> lines to check variables and test with different data.</p>\n<h3>Worked example</h3>\n<p><code>for i in range(1, 4): print(i)</code> prints 1, 2, 3 (it stops <em>before</em> 4).</p>\n<h3>Common mistake</h3>\n<p>Forgetting to change the variable in a while loop. If <code>count</code> never increases, the loop never ends (an <strong>infinite loop</strong>).</p>"
});
