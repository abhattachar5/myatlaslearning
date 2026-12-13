// content/y7/computing/islands/t07.js — Year 7 Computing Topic 7: Spreadsheets & Data
// Flashcards, question banks and lessons. All original content.

FLASHCARDS.push(
  {id:"c7fc-07-1-1", islandId:"c7i-07-1", front:"What is a cell reference?",
   back:"A cell reference is the address of a cell, made of its column letter and row number, e.g. C4.", difficulty:1, category:"definition"},
  {id:"c7fc-07-1-2", islandId:"c7i-07-1", front:"How must every spreadsheet formula begin?",
   back:"With an equals sign (=). For example =A1+B1.", difficulty:1, category:"definition"},
  {id:"c7fc-07-1-3", islandId:"c7i-07-1", front:"What do SUM and AVERAGE do?",
   back:"SUM adds up all the numbers in a range.\n\nAVERAGE calculates the mean of the numbers in a range.", difficulty:1, category:"definition"},
  {id:"c7fc-07-1-4", islandId:"c7i-07-1", front:"What is the difference between a relative and an absolute reference?",
   back:"A relative reference (B2) changes when the formula is copied to another cell.\n\nAn absolute reference ($B$2) stays fixed when copied.", difficulty:2, category:"concept"},
  {id:"c7fc-07-2-1", islandId:"c7i-07-2", front:"What is the difference between sorting and filtering?",
   back:"Sorting rearranges all the rows into order.\n\nFiltering hides rows that do not match your rule so only the relevant ones are shown. The hidden data is not deleted.", difficulty:1, category:"definition"},
  {id:"c7fc-07-2-2", islandId:"c7i-07-2", front:"When should you use a line graph?",
   back:"To show how something changes over time, such as temperature each month.", difficulty:1, category:"definition"},
  {id:"c7fc-07-2-3", islandId:"c7i-07-2", front:"When should you use a pie chart?",
   back:"To show how a whole is split into parts, with each slice a proportion of the total.", difficulty:1, category:"definition"},
  {id:"c7fc-07-2-4", islandId:"c7i-07-2", front:"What features should a good chart have?",
   back:"A clear title, labelled axes with units, a key (if needed) and a sensible scale.", difficulty:2, category:"concept"}
);

Object.assign(QUESTIONS, {
  "c7i-07-1": [
    {q:"What is the reference of the cell in column C, row 5?", opts:["C-5", "5C", "CC5", "C5"], c:3, e:"Column letter first, then row number."},
    {q:"What must every formula start with?", opts:["?", "=", "+", "#"], c:1, e:"The = tells the spreadsheet to calculate."},
    {q:"What does =A1+B1 do?", opts:["Adds the values in cells A1 and B1", "Joins the text A1 and B1", "Subtracts A1 from B1", "Prints A1+B1"], c:0, e:"It adds the two cell values."},
    {q:"Which function adds a range of numbers?", opts:["AVERAGE", "SUM", "COUNT", "MAX"], c:1, e:"SUM totals the range."},
    {q:"Which function finds the largest value in a range?", opts:["COUNT", "MIN", "MAX", "SUM"], c:2, e:"MAX returns the highest number."},
    {q:"What is =SUM(B2:B4) if B2=3, B3=4 and B4=5?", opts:["12", "9", "45", "3"], c:0, e:"3 + 4 + 5 = 12."},
    {q:"What is =AVERAGE(B2:B4) if B2=3, B3=4 and B4=5?", opts:["12", "3", "5", "4"], c:3, e:"12 divided by 3 is 4."},
    {q:"What does B2:B6 mean?", opts:["A range of cells from B2 to B6", "Only cells B2 and B6", "A formula", "The ratio of B2 to B6"], c:0, e:"A colon marks a range."},
    {q:"Why is it better to use cell references in formulas than typing the numbers?", opts:["The spreadsheet runs faster only", "It deletes old data", "It looks tidier", "The answer updates automatically when the data changes"], c:3, e:"Cell references link the result to the data.", depth:"greater-depth"},
    {q:"A formula =B2*$B$1 is copied down. Which part stays fixed?", opts:["B2", "$B$1", "Both parts change", "Neither part is used"], c:1, e:"The $ signs make the reference absolute.", depth:"greater-depth"}
  ],
  "c7i-07-2": [
    {q:"What does sorting data do?", opts:["Hides rows that do not match", "Puts the rows into an order", "Colours the cells", "Deletes rows"], c:1, e:"Sorting arranges data A-Z or by size."},
    {q:"What does filtering data do?", opts:["Deletes all data", "Shows only the rows that match a rule", "Makes a chart", "Puts rows in order"], c:1, e:"Filtering hides non-matching rows."},
    {q:"Which chart best shows how temperature changes over twelve months?", opts:["Pie chart", "Line graph", "Table of names", "Bar chart of categories only"], c:1, e:"Line graphs show change over time."},
    {q:"Which chart best shows how a class's favourite pets compare?", opts:["Formula", "Line graph", "Bar chart", "Scatter graph"], c:2, e:"Bar charts compare categories."},
    {q:"Which chart shows parts of a whole?", opts:["Scatter graph", "Pie chart", "Line graph", "Bar chart"], c:1, e:"Pie slices show proportions."},
    {q:"Which is NOT needed on a good chart?", opts:["A key when there are several series", "Random decorations", "Axis labels", "A title"], c:1, e:"Clear labels matter more than decoration."},
    {q:"After filtering a list to show scores over 50, what happens to the hidden rows?", opts:["They are permanently deleted", "They turn into zeros", "They move to another file", "They are hidden, not deleted"], c:3, e:"Filtering only hides rows."},
    {q:"A scatter graph is mainly used to show...", opts:["Parts of a whole", "Names in order", "Whether two sets of data are related", "How much storage is used"], c:2, e:"It shows relationships between two variables."},
    {q:"A student plots \"average height of 5 friends\" as a line graph joining the points. Why is this a poor choice?", opts:["Line graphs cannot show numbers", "Heights must be shown as a pie chart", "The friends are separate categories, not a change over time", "The title is too long"], c:2, e:"A bar chart suits separate categories.", depth:"greater-depth"},
    {q:"A pie chart has slices of 25%, 30% and 50%. Why is this wrong?", opts:["Percentages are not allowed", "The slices add up to more than 100%", "Pie charts must have exactly two slices", "25 is too small"], c:1, e:"The parts of a whole must total 100%.", depth:"greater-depth"}
  ]
});

Object.assign(LESSONS, {
  "c7i-07-1": "<h2>Cells, Formulas &amp; Functions</h2>\n<p>A <strong>spreadsheet</strong> is a grid of <strong>cells</strong> arranged in <strong>columns</strong> (letters A, B, C...) and <strong>rows</strong> (numbers 1, 2, 3...). Each cell has a <strong>cell reference</strong> such as <strong>B3</strong> (column B, row 3). A group of cells is a <strong>range</strong>, written like <strong>B2:B6</strong>.</p>\n<p>A <strong>formula</strong> always starts with <strong>=</strong>. It can use cell references so the answer updates automatically when the data changes: <code>=B2+C2</code>. Operators: <code>+</code> add, <code>-</code> subtract, <code>*</code> multiply, <code>/</code> divide.</p>\n<p>A <strong>function</strong> is a built-in formula: <code>=SUM(B2:B6)</code> adds a range, <code>=AVERAGE(B2:B6)</code> finds the mean, <code>=MAX()</code> the biggest, <code>=MIN()</code> the smallest and <code>=COUNT()</code> how many cells contain numbers.</p>\n<h3>Worked example</h3>\n<p>If B2:B5 contains 4, 8, 6 and 2: SUM = 20, AVERAGE = 5, MAX = 8, MIN = 2, COUNT = 4.</p>\n<p><strong>Copying a formula</strong> down a column adjusts the references (B2 becomes B3, B4 ...) - this is called a <strong>relative reference</strong>. Adding $ (e.g. $B$1) makes a reference fixed (an <strong>absolute reference</strong>).</p>\n<h3>Common mistake</h3>\n<p>Typing a formula without the = sign. The spreadsheet then treats it as plain text.</p>",
  "c7i-07-2": "<h2>Charts &amp; Handling Data</h2>\n<p>Spreadsheets help us organise data and see patterns. <strong>Sorting</strong> puts rows in order (e.g. A-Z or highest to lowest). <strong>Filtering</strong> hides the rows that don't meet a rule, so you only see what you want (e.g. only scores above 50).</p>\n<p>Charts make data easier to understand. Choose the right type:</p>\n<ul><li><strong>Bar chart</strong> - compare separate categories (e.g. favourite fruit).</li><li><strong>Line graph</strong> - show change over time (e.g. temperature each month).</li><li><strong>Pie chart</strong> - show parts of a whole as proportions (e.g. how a day is spent).</li><li><strong>Scatter graph</strong> - show whether two sets of data are related.</li></ul>\n<p>A good chart has a <strong>title</strong>, <strong>labelled axes</strong> (with units), a <strong>key</strong> if it has more than one series and a sensible <strong>scale</strong>.</p>\n<h3>Worked example</h3>\n<p>To show how the number of visitors to a museum changed from January to December, use a <strong>line graph</strong>, because the data is a change over time.</p>\n<h3>Common mistake</h3>\n<p>Using a pie chart for data that does not add up to a whole, or using a line graph for unrelated categories.</p>"
});
