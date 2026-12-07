(() => {
  const B = "Beginner", I = "Intermediate", A = "Advanced";
  const lesson = (id, title, level, explanation, code, output, practice) =>
    ({id, title, level, explanation, code, output, practice});

  window.STUDY_TRACKS.push({
    id: "javascript",
    title: "JavaScript",
    kind: "javascript",
    description: "Build from values and control flow to data modeling, asynchronous code, and accessible browser behavior. Run examples individually in Node.js or in a browser console unless noted.",
    lessons: [
      lesson("values", "Values, constants, and type conversion", B,
        "Use const for a binding that will not be reassigned and let for one that will. Text from forms starts as a string. Convert it explicitly before arithmetic: JavaScript's + concatenates when one operand is a string. Validate numeric input with Number.isFinite and check blank text first: Number('') is 0.",
        `const input = "12";
const quantity = Number(input);
const unitPrice = 75;
console.log(typeof input);
console.log(quantity * unitPrice);
console.log(Number.isFinite(Number("twelve"))); `,
        "string\n900\nfalse",
        "Parse two string inputs as a quantity and unit price. Reject blank or nonnumeric inputs and quantities below 1. For '3' and '40', print 120."),
      lesson("branches", "Decisions and early returns", B,
        "Use strict equality (===) rather than allowing implicit type conversion. Put validation first, then write branches ordered from the narrowest condition to the fallback. A return ends the function immediately, so subsequent branches need not be nested.",
        `function shipping(total) {
  if (!Number.isFinite(total) || total < 0) return "Invalid";
  if (total >= 500) return "Free";
  return "₹49";
}
console.log(shipping(-1));
console.log(shipping(499));
console.log(shipping(500));`,
        "Invalid\n₹49\nFree",
        "Write a grading function with Invalid for scores outside 0–100, Pass for 40–100, and Retry otherwise. Test -1, 39, 40, and 101."),
      lesson("reuse", "Functions and default arguments", B,
        "A function can return a result instead of printing it, making the same logic useful in a page, a command line, or a test. A default parameter is used when the argument is omitted or explicitly undefined; passing 0 still counts as providing an argument.",
        `function bill(price, quantity = 1) {
  return price * quantity;
}
console.log(bill(60));
console.log(bill(60, 3));
console.log(bill(60, 0));`,
        "60\n180\n0",
        "Write discount(price, percent = 10). Return the discounted amount and test an omitted percent, 0%, and 25%. Round only for display."),
      lesson("collections", "Arrays: map, filter, and reduce", B,
        "Use filter to keep a subset, map to transform each item, and reduce to fold a collection into one value. An explicit initial value for reduce means empty input has a defined result. These methods create their return values without removing elements from the input array.",
        `const prices = [90, 120, 40, 150];
const labels = prices.filter(price => price >= 100)
  .map(price => "₹" + price);
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(labels.join(", "));
console.log(total);`,
        "₹120, ₹150\n400",
        "Given [18, 5, 40, 7], print the sum of only values at least 10. Verify an empty array gives 0."),
      lesson("objects", "Objects, destructuring, and immutable updates", I,
        "Objects group named fields. Destructuring pulls names into local variables. A spread copy makes a new outer object, but nested objects are still shared unless you copy them separately. Update nested UI state by copying each changed level.",
        `const original = { title: "Practice", meta: { done: false } };
const updated = { ...original, meta: { ...original.meta, done: true } };
const { title, meta } = updated;
console.log(title + ": " + meta.done);
console.log(original.meta.done);`,
        "Practice: true\nfalse",
        "Add a priority field inside meta without changing original. Verify updated.meta.priority is 'high' and original.meta.priority is undefined."),
      lesson("maps", "Maps, sets, and a frequency counter", I,
        "Set stores unique values while preserving first insertion order. Map associates values with keys and is useful for counts keyed by user-provided strings. Use nullish coalescing (??) to supply 0 only when a key is absent rather than when a stored value happens to be falsy.",
        `const topics = ["js", "sql", "js", "html"];
const counts = new Map();
for (const topic of topics) {
  counts.set(topic, (counts.get(topic) ?? 0) + 1);
}
console.log([...new Set(topics)].join(", "));
console.log(counts.get("js"));`,
        "js, sql, html\n2",
        "Build a word counter that lowercases input first. For ['SQL', 'sql', 'JS'], it should record 2 for sql and 1 for js."),
      lesson("events", "DOM events and accessible feedback", I,
        "Run this one in a browser console. Using native elements provides keyboard behavior without rebuilding it. A click listener changes application state and textContent updates the page without interpreting text as markup. The live status region lets assistive technology identify updates.",
        `const button = document.createElement("button");
button.textContent = "Complete lesson";
const status = document.createElement("p");
status.setAttribute("role", "status");
let completed = 0;
button.addEventListener("click", () => {
  completed += 1;
  status.textContent = "Completed: " + completed;
});
document.body.append(button, status);
button.click();
console.log(status.textContent);`,
        "Completed: 1",
        "Add a reset button and have it set both the count and the status back to 0. Test with keyboard Tab then Enter, not just a mouse."),
      lesson("promises", "Promises, async/await, and errors", I,
        "An async function returns a promise. await suspends that function until a promise settles, not the entire application. Use try/catch around awaited work to handle failures. This example uses a local promise instead of the network so its output is reproducible.",
        `async function getTotal(rows) {
  if (!Array.isArray(rows)) throw new Error("Expected a list");
  return rows.reduce((sum, row) => sum + row.amount, 0);
}
async function main() {
  console.log(await getTotal([{amount: 20}, {amount: 30}]));
  try {
    await getTotal(null);
  } catch (error) {
    console.log(error.message);
  }
}
main();`,
        "50\nExpected a list",
        "Add validation for rows whose amount is not finite. Call getTotal with one invalid row and print its error. In a real fetch-based app also check response.ok before parsing JSON."),
      lesson("stale", "Prevent stale async results", A,
        "Search can issue one request per change; an earlier answer may arrive after a newer one and overwrite the screen. Give each request a sequence number and apply a result only if it still matches the latest request. The controlled promises below deliberately resolve out of order.",
        `let latest = 0;
async function show(load) {
  const request = ++latest;
  const value = await load;
  if (request === latest) console.log(value);
}
let finishOld;
const old = new Promise(resolve => { finishOld = resolve; });
show(old);
show(Promise.resolve("Newest result"));
finishOld("Old result");`,
        "Newest result",
        "Add rejection handling that reports an error only for the current request. For a fetch-based version, also explore AbortController to cancel old requests.")
    ],
    project: {
      title: "Build a browser study planner",
      brief: "Track assignments from a form, filter by completion, and preserve the list after a refresh. Use synthetic examples and keep the page usable with just a keyboard.",
      checklist: [
        "Give each task a stable ID, title, subject, and completed flag.",
        "Build an accessible add form that rejects blank titles. Render user text with textContent.",
        "Add All, Open, and Done views; support marking complete, reopening, and deleting by ID.",
        "Save task data to localStorage as JSON. Catch invalid stored JSON and handle an empty list.",
        "Test a reload, a duplicate title with a different ID, and all three filter views."
      ],
      stretch: "Load optional starter tasks asynchronously. Show Loading, Error, and Empty states and ignore stale responses."
    }
  });

  window.STUDY_TRACKS.push({
    id: "sql",
    title: "SQL",
    kind: "sql",
    description: "Use SQLite to query and model structured data. Each lesson is standalone: start a fresh SQLite database or a new in-memory connection and run the entire snippet. Outputs show final SELECT rows without headers; vertical bars separate columns.",
    lessons: [
      lesson("select", "Read columns with SELECT", B,
        "A table is rows of records with named columns. SELECT chooses columns, AS names a result column, and ORDER BY makes output order intentional. SQLite supports VALUES inside a common table expression (CTE), which provides small data without creating a permanent table.",
        `WITH tasks(id, title, minutes) AS (
  VALUES (1, 'Review', 25), (2, 'Build', 45), (3, 'Sketch', 15)
)
SELECT title, minutes AS planned
FROM tasks ORDER BY id;`,
        "Review|25\nBuild|45\nSketch|15",
        "Select id and title only. Order by minutes from highest to lowest so Build appears first."),
      lesson("filter", "Filter and order rows", B,
        "WHERE limits the rows before the projection. BETWEEN includes both endpoints. ORDER BY can break ties with a second column; then LIMIT keeps only the first matching rows. The query below requests two results with a deterministic tie-breaker.",
        `WITH tasks(id, title, minutes) AS (
  VALUES (1, 'Review', 25), (2, 'Build', 45), (3, 'Sketch', 15), (4, 'Read', 25)
)
SELECT title, minutes
FROM tasks
WHERE minutes BETWEEN 20 AND 45
ORDER BY minutes DESC, id ASC LIMIT 2;`,
        "Build|45\nReview|25",
        "Remove LIMIT, add a filter that excludes Build, and check that Review appears immediately before Read."),
      lesson("null", "Represent missing data with NULL", B,
        "NULL represents missing or unknown data, not zero, empty text, or the word 'NULL'. Test it with IS NULL, not = NULL. COALESCE returns the first non-NULL expression and is useful for readable display labels.",
        `WITH tasks(id, due) AS (
  VALUES (1, NULL), (2, '2026-12-10'), (3, NULL)
)
SELECT id, COALESCE(due, 'Unscheduled')
FROM tasks
WHERE due IS NULL
ORDER BY id;`,
        "1|Unscheduled\n3|Unscheduled",
        "Remove WHERE and predict all three output rows. Then display only tasks with known due dates."),
      lesson("groups", "Count and summarize groups", I,
        "GROUP BY produces one row per group. SUM totals values and COUNT(*) counts rows. WHERE filters input rows, while HAVING filters after each group is formed. Here, only topics whose sum is at least 30 minutes appear.",
        `WITH sessions(topic, minutes) AS (
  VALUES ('JS', 20), ('JS', 15), ('SQL', 40), ('HTML', 10)
)
SELECT topic, COUNT(*) AS sessions, SUM(minutes) AS total
FROM sessions GROUP BY topic
HAVING SUM(minutes) >= 30
ORDER BY total DESC, topic;`,
        "SQL|1|40\nJS|2|35",
        "Change the report to only topics with at least two sessions. Predict whether HTML or JS appears."),
      lesson("joins", "Join tables without dropping unmatched rows", I,
        "An INNER JOIN returns matched pairs only. A LEFT JOIN also keeps each left-side row with no match, setting right-side columns to NULL. COUNT(right_table.id) ignores those NULLs, so a project without tasks is counted as zero.",
        `WITH projects(id, name) AS (VALUES (1, 'Desk'), (2, 'Weather')),
tasks(id, project_id) AS (VALUES (10, 1), (11, 1))
SELECT p.name, COUNT(t.id) AS task_count
FROM projects AS p
LEFT JOIN tasks AS t ON t.project_id = p.id
GROUP BY p.id, p.name ORDER BY p.id;`,
        "Desk|2\nWeather|0",
        "Replace LEFT JOIN with JOIN and explain why Weather disappears. Restore LEFT JOIN and compare COUNT(*) with COUNT(t.id)."),
      lesson("schema", "Create a table with useful constraints", I,
        "PRIMARY KEY identifies a row. NOT NULL rejects missing input, UNIQUE prevents duplicates, and CHECK encodes valid ranges. Pair NOT NULL with CHECK when missing values should be invalid. Constraints apply regardless of which client writes the data.",
        `CREATE TABLE study_sessions (
  id INTEGER PRIMARY KEY,
  session_code TEXT NOT NULL UNIQUE,
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 240)
);
INSERT INTO study_sessions(session_code, minutes) VALUES ('JS-01', 25);
SELECT id, session_code, minutes FROM study_sessions ORDER BY id;`,
        "1|JS-01|25",
        "Try a second row with code JS-01 and then a different code with 0 minutes. Check that both writes fail for different reasons."),
      lesson("transactions", "Update and roll back safely", I,
        "Wrap related writes in a transaction when they must succeed together. COMMIT keeps changes; ROLLBACK cancels uncommitted changes. To avoid unintended edits, first check the WHERE clause in a SELECT, then use the same condition in the UPDATE or DELETE.",
        `CREATE TABLE tasks(id INTEGER PRIMARY KEY, done INTEGER NOT NULL);
INSERT INTO tasks VALUES (1, 0), (2, 0);
BEGIN;
UPDATE tasks SET done = 1 WHERE id = 2;
ROLLBACK;
SELECT id, done FROM tasks ORDER BY id;`,
        "1|0\n2|0",
        "Change ROLLBACK to COMMIT and verify 2|1. Then write a new transaction that deletes task 1, roll it back, and verify both rows still exist."),
      lesson("windows", "Rank rows inside groups", A,
        "Window functions compute across related rows without collapsing them into a single group result. PARTITION BY defines the group and ROW_NUMBER assigns a sequence inside its ordered rows. Put window output in a CTE before filtering it so the rank is available to WHERE.",
        `WITH scores(topic, learner, score) AS (
  VALUES ('JS', 'Asha', 82), ('JS', 'Vik', 93), ('SQL', 'Mina', 91)
),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY topic ORDER BY score DESC, learner
  ) AS position
  FROM scores
)
SELECT topic, learner, score FROM ranked
WHERE position = 1 ORDER BY topic;`,
        "JS|Vik|93\nSQL|Mina|91",
        "Insert a second JS score of 93 and verify the name tie-breaker. Then experiment with DENSE_RANK() ordered only by score to keep equal scores together."),
      lesson("indexes", "Add an index for a repeated lookup", A,
        "An index can speed up selective reads but costs storage and adds work to writes. A composite index beginning with topic can support queries filtering on topic and a date range. SQLite's EXPLAIN QUERY PLAN can show the optimizer's choice, which may vary with database size and version.",
        `CREATE TABLE sessions(topic TEXT, day TEXT, minutes INTEGER);
INSERT INTO sessions VALUES
  ('SQL','2026-12-03',20), ('JS','2026-12-02',30), ('SQL','2026-12-01',15);
CREATE INDEX sessions_topic_day ON sessions(topic, day);
SELECT day, minutes FROM sessions
WHERE topic = 'SQL' AND day >= '2026-12-01'
ORDER BY day;`,
        "2026-12-01|15\n2026-12-03|20",
        "Run EXPLAIN QUERY PLAN before the SELECT, both with and without the index. Inspect the plan for index search, table scan, or extra sorting. Correctness must remain unchanged.")
    ],
    project: {
      title: "Create a study-time analytics database",
      brief: "Use a small SQLite database of invented courses and study sessions. Produce reports that show time spent, missed targets, and the busiest course each week.",
      checklist: [
        "Define courses and sessions with integer primary keys, positive minute constraints, and a course foreign key. Enable PRAGMA foreign_keys = ON on the connection.",
        "Add at least three courses, including one with no sessions, and ten fictional sessions spanning two weeks.",
        "Generate a course report that includes zero-minute courses by using LEFT JOIN and COALESCE.",
        "Write an inclusive date-range report. If running through application code, bind dates as parameters rather than concatenating SQL strings.",
        "Check totals against a manual calculation and demonstrate that one invalid write fails."
      ],
      stretch: "Rank each week’s courses by minutes with a window function. Add an index for course-plus-date lookups and compare query plans."
    }
  });
})();

// Additional worked practice, grouped by learning unit.
(() => {
  const js = window.STUDY_TRACKS.find(t => t.id === "javascript");
  const sql = window.STUDY_TRACKS.find(t => t.id === "sql");
  function add(track, id, title, level, explanation, code, output, practice) {
    track.lessons.push({id,title,level,explanation,code,output,practice});
  }
  add(js,"loops","Loops and early exits","Beginner",
    "Use for...of to read values in order. continue skips the remaining work for one value; break exits the entire loop. A for...of loop is a clear choice when you only need values and might stop before reaching the end.",
    `let total = 0;
for (const number of [4, -1, 6, 10]) {
  if (number < 0) continue;
  total += number;
  if (total >= 10) break;
}
console.log(total);`,
    "10","Count the positive entries until the first zero in [3, -2, 5, 0, 10]. Print 2.");
  add(js,"closures","Scope and closures","Intermediate",
    "A closure keeps access to bindings in its enclosing scope even after that function returns. Every call to the factory below creates its own count. Closures are useful for state that should not live on a global variable.",
    `function counter() {
  let count = 0;
  return () => ++count;
}
const first = counter(), second = counter();
console.log(first(), first(), second());`,
    "1 2 1","Add start and step parameters. With counter(10, 2), two calls should return 12 and 14.");
  add(js,"json","JSON persistence and defensive parsing","Intermediate",
    "JSON.stringify creates a string for storage; JSON.parse reads it back. Parsing checks syntax, not your application schema. For a task list, also verify that the parsed root is an array and entries are strings. This pure helper is usable in Node.js or the browser.",
    `function loadTasks(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every(v => typeof v === "string") ? parsed : [];
  } catch {
    return [];
  }
}
console.log(loadTasks(JSON.stringify(["Plan", "Test"])).join(", "));
console.log(loadTasks('{"task":"Plan"}').length);
console.log(loadTasks("invalid data").length);`,
    "Plan, Test\n0\n0","In a browser, store ['Review'] under study-tasks. Read via loadTasks and print Review. Confirm a malformed stored string recovers.");

  add(sql,"case","Create calculated columns with CASE","Beginner",
    "CASE visits WHEN branches in order and returns the first matching result. ELSE catches rows that did not match any condition. A calculated label can simplify a report without altering the stored data. Use explicit ordering to make output repeatable.",
    `WITH sessions(id, minutes) AS (VALUES (1, 10), (2, 30), (3, 60))
SELECT id, CASE WHEN minutes >= 30 THEN 'Focus' ELSE 'Quick' END AS kind
FROM sessions ORDER BY id;`,
    "1|Quick\n2|Focus\n3|Focus","Introduce 'Deep' for 60 minutes and above, retaining 'Focus' for 30–59.");
  add(sql,"foreign","Keep tables consistent with foreign keys","Intermediate",
    "A foreign key prevents child rows from pointing at nonexistent parents. enable enforcement with PRAGMA foreign_keys=ON for each SQLite connection before a transaction begins. This example uses the default NO ACTION rule, which rejects deleting a parent still referenced by a child.",
    `PRAGMA foreign_keys = ON;
CREATE TABLE courses(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sessions(id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL REFERENCES courses(id));
INSERT INTO courses VALUES (7, 'SQL');
INSERT INTO sessions VALUES (1, 7);
SELECT s.id, c.name FROM sessions AS s JOIN courses AS c ON c.id = s.course_id ORDER BY s.id;`,
    "1|SQL","Demonstrate an invalid reference, then fix it by inserting the parent before the child.");
  add(sql,"exists","Find missing matches with NOT EXISTS","Intermediate",
    "EXISTS asks whether a subquery matches at least one row. A correlated subquery can use the current row from the outer SELECT. NOT EXISTS is useful for finding missing relationships and avoids the NULL behavior of NOT IN.",
    `WITH courses(id, name) AS (VALUES (1, 'Java'), (2, 'SQL'), (3, 'Web')),
sessions(course_id) AS (VALUES (2), (2), (NULL))
SELECT c.name FROM courses AS c
WHERE NOT EXISTS (SELECT 1 FROM sessions AS s WHERE s.course_id = c.id)
ORDER BY c.id;`,
    "Java\nWeb","Invert the condition so only courses with at least one session appear. Explain why the SQL result is not repeated.");

  const f="01 · Foundations", d="02 · Data and state", br="03 · Browser and async",
    q="01 · Query basics", r="02 · Relations and reporting", db="03 · Database design", p="04 · Advanced SQL";

  function expand(track, entries) {
    const byId = Object.fromEntries(track.lessons.map(l => [l.id,l]));
    if (Object.keys(entries).length !== track.lessons.length) throw Error("Incomplete lesson metadata");
    track.lessons = Object.entries(entries).map(([id, [unit, objectives, steps, pitfall, solution]]) =>
      Object.assign(byId[id], {unit, objectives, steps, pitfall, solution}));
  }

  expand(js, {
    values:[f,["Identify whether a binding stores a string or number.","Convert and validate form inputs before multiplying."],
      ["Observe that typeof input prints string even though the string looks numeric.","Number(input) converts '12' to 12, so multiplying by 75 returns 900.","Number('twelve') gives NaN, and Number.isFinite catches it."],
      "Check trimmed text before conversion. Blank strings become 0, not NaN.",
      "const quantityText = '3', priceText = '40'; const quantity = Number(quantityText), price = Number(priceText); if (!quantityText.trim() || !priceText.trim() || !Number.isFinite(quantity) || !Number.isFinite(price) || quantity < 1) console.log('Invalid'); else console.log(quantity * price); // 120"],
    branches:[f,["Use early return to validate inputs.","Test inclusive cutoffs at both sides of a boundary."],
      ["Reject invalid or negative totals before testing eligibility.","Check total >= 500 so the 500 boundary qualifies.","Return ₹49 only after the validation and free-shipping conditions fail."],
      "Use >= rather than > when the threshold itself should qualify.",
      "function grade(score) { if (!Number.isFinite(score) || score < 0 || score > 100) return 'Invalid'; return score >= 40 ? 'Pass' : 'Retry'; } console.log([-1, 39, 40, 101].map(grade).join(', ')); // Invalid, Retry, Pass, Invalid"],
    reuse:[f,["Return values for reuse in tests and user interfaces.","Distinguish an omitted argument from zero."],
      ["Define quantity = 1 in the function signature.","Return multiplication instead of logging inside bill.","Compare the omitted, explicit 3, and explicit 0 invocations."],
      "Do not write quantity || 1 if zero is meaningful; || also replaces 0.",
      "function discount(price, percent = 10) { return price * (1 - percent / 100); } console.log(discount(80), discount(80, 0), discount(80, 25)); // 72 80 60"],
    loops:[f,["Loop through values with for...of.","Trace the distinct effects of continue and break."],
      ["Read 4 first and add it to total.","Skip -1 with continue, leaving total unchanged.","Add 6, then break at total 10 before visiting the final element."],
      "Check the stop value before processing it if it should never count.",
      "let count = 0; for (const n of [3, -2, 5, 0, 10]) { if (n === 0) break; if (n > 0) count++; } console.log(count); // 2"],
    collections:[d,["Select and reshape an array without mutating it.","Set an initial value for empty reductions."],
      ["Filter out 90 and 40 because they are below 100.","Map each retained number to a currency label and join the labels.","Reduce the original array from 0, so all four prices contribute to 400."],
      "Supply a starting accumulator; reduce without one throws on an empty array.",
      "const sumLarge = values => values.filter(n => n >= 10).reduce((sum, n) => sum + n, 0); console.log(sumLarge([18, 5, 40, 7]), sumLarge([])); // 58 0"],
    objects:[d,["Destructure named object properties.","Copy nested state without mutating the previous object."],
      ["Copy the outer original object with spread.","Build a separate meta object and replace its done field.","Read the new and old values to verify only the newer object changed."],
      "A single outer spread does not copy an inner object.",
      "const prioritized = { ...original, meta: { ...original.meta, priority: 'high' } }; console.log(prioritized.meta.priority, original.meta.priority); // high undefined"],
    maps:[d,["Deduplicate values in insertion order.","Count normalized keys with Map."],
      ["Construct a Set to keep only the first occurrence of each topic.","Read counts.get(topic); an unseen key returns undefined.","Use ?? 0 as the starting count, then add one and store it."],
      "Normalize case before counting if SQL and sql should share a key.",
      "const counts = new Map(); for (const word of ['SQL','sql','JS']) { const k = word.toLowerCase(); counts.set(k, (counts.get(k) ?? 0) + 1); } console.log(counts.get('sql'), counts.get('js')); // 2 1"],
    closures:[d,["Recognize a function that captures a local binding.","Confirm independent state across two factory calls."],
      ["Calling counter creates a local count binding.","The returned arrow remembers that binding and increments it.","first is called twice; second has its own count and only increments once."],
      "Putting count outside the factory would make all counters share it.",
      "function counter(start = 0, step = 1) { let count = start; return () => (count += step); } const next = counter(10, 2); console.log(next(), next()); // 12 14"],
    json:[d,["Serialize and parse a string list.","Validate data shape before using storage contents."],
      ["Serialize the practice values with JSON.stringify before passing them to loadTasks.","Check both Array.isArray and every string item after parsing.","Catch invalid serialized text and return an empty list instead of interrupting the app."],
      "Valid JSON may describe an object or number; do not treat parse success as shape validation.",
      "localStorage.setItem('study-tasks', JSON.stringify(['Review'])); console.log(loadTasks(localStorage.getItem('study-tasks'))[0]); localStorage.setItem('study-tasks', '{'); console.log(loadTasks(localStorage.getItem('study-tasks')).length); // Review, then 0"],
    events:[br,["Connect a native button to a state update.","Expose feedback as text in a status element."],
      ["Create a native button and status paragraph and set their text and role.","Register click before inserting the elements into the page.","Call button.click to exercise the same listener a keyboard user can activate."],
      "Use textContent for user-provided labels; avoid turning arbitrary strings into markup.",
      "const reset = document.createElement('button'); reset.textContent = 'Reset'; reset.addEventListener('click', () => { completed = 0; status.textContent = 'Completed: 0'; }); document.body.append(reset);"],
    promises:[br,["Await a fulfilled promise without blocking the whole page.","Catch a rejected asynchronous call and print its message."],
      ["getTotal validates the list and its async return resolves a promise.","await in main waits before logging the total of 50.","The invalid call rejects; its catch branch prints the error."],
      "A try/catch outside an un-awaited promise cannot catch its later rejection.",
      "Add this after the array check: if (rows.some(row => !Number.isFinite(row?.amount))) throw new Error('Invalid amount'); Then call getTotal([{amount: '20'}]).catch(error => console.log(error.message));"],
    stale:[br,["Identify how out-of-order responses can overwrite newer data.","Use a request number to guard results and errors."],
      ["Give the old call request number 1 while it waits.","The new call increments latest to 2 and resolves immediately.","When request 1 finally resumes, its number no longer matches and nothing is printed."],
      "Guard error state too or an old rejection may replace newer success feedback.",
      "async function show(load) { const request = ++latest; try { const value = await load; if (request === latest) console.log(value); } catch (error) { if (request === latest) console.log(error.message); } }"]
  });

  expand(sql, {
    select:[q,["Return specific columns from a temporary dataset.","Use an alias and specify an output order."],
      ["Name the three columns when defining tasks.","Select title and alias minutes as planned without renaming stored data.","Order by id so the rows follow the written sequence."],
      "Without ORDER BY, the database can return rows in a different order.",
      "Replace the last two lines with SELECT id, title FROM tasks ORDER BY minutes DESC, id; Output: 2|Build, 1|Review, 3|Sketch."],
    filter:[q,["Filter with an inclusive interval.","Sort with a secondary key before limiting."],
      ["BETWEEN retains the rows at 25 and 45 and drops 15.","The first sort key places 45 at the top.","id ASC breaks the 25-minute tie so LIMIT keeps Review rather than Read."],
      "Parenthesize grouped OR filters when mixing them with AND.",
      "Use WHERE minutes BETWEEN 20 AND 45 AND title <> 'Build' ORDER BY minutes DESC, id ASC; Output: Review|25, Read|25."],
    null:[q,["Test for missing data using IS NULL.","Provide a visible fallback with COALESCE."],
      ["The first and third rows have NULL due dates.","WHERE IS NULL excludes the dated row.","COALESCE converts the two missing values into the display label Unscheduled."],
      "Use IS NULL or IS NOT NULL; due = NULL is never true.",
      "Without WHERE, output is 1|Unscheduled, 2|2026-12-10, 3|Unscheduled. Use WHERE due IS NOT NULL for only 2|2026-12-10."],
    case:[q,["Use CASE to label values without modifying data.","Order overlapping conditions correctly."],
      ["Start with three fictional session lengths.","The >=30 comparison identifies 30 and 60 as Focus.","The ELSE branch labels the remaining 10 as Quick."],
      "Put the narrower >=60 condition first; otherwise a 60-minute value matches >=30 early.",
      "Use CASE WHEN minutes >= 60 THEN 'Deep' WHEN minutes >= 30 THEN 'Focus' ELSE 'Quick' END. Output: 1|Quick, 2|Focus, 3|Deep."],
    groups:[r,["Group rows into one summary per topic.","Choose between WHERE and HAVING."],
      ["GROUP BY collects the two JS rows in one group.","COUNT(*) gives session count and SUM adds its minutes.","HAVING removes the HTML group because its 10 minutes are below 30."],
      "Use HAVING for a SUM or COUNT condition; WHERE runs before grouping.",
      "Replace HAVING SUM(minutes) >= 30 with HAVING COUNT(*) >= 2. Only JS appears as JS|2|35."],
    joins:[r,["Keep parents even when a matching child is absent.","Count matching rows without counting NULL placeholders."],
      ["Match every task to its project on project_id.","The LEFT JOIN keeps Weather with a NULL task id.","COUNT(t.id) ignores that NULL, so Weather gets a zero."],
      "A WHERE predicate on the right-side table can silently drop unmatched rows.",
      "JOIN removes Weather. With LEFT JOIN, changing COUNT(t.id) to COUNT(*) counts Weather's placeholder row, so its count becomes 1."],
    exists:[r,["Use a correlated subquery to check for a matching row.","Choose NOT EXISTS for safely finding absent matches."],
      ["The outer query visits one course at a time.","The inner WHERE uses the current course's id to look for a session.","NOT EXISTS retains Java and Web; the NULL session does not equal either id."],
      "NOT IN can evaluate to unknown when a candidate is NULL; NOT EXISTS avoids that trap here.",
      "Remove NOT, keeping WHERE EXISTS (SELECT 1 FROM sessions AS s WHERE s.course_id = c.id). Output: SQL. EXISTS yields a yes/no test, not one row per match."],
    schema:[db,["Give records a primary key and a unique business identifier.","Reject missing or out-of-range values with constraints."],
      ["The integer primary key identifies each row and SQLite fills the omitted id.","UNIQUE prevents a second occurrence of session_code.","CHECK tests the minute interval while NOT NULL excludes missing values."],
      "CHECK alone may accept NULL; add NOT NULL if a value is required.",
      "Run INSERT INTO study_sessions(session_code, minutes) VALUES ('JS-01', 30); it fails UNIQUE. Then run the same INSERT with ('JS-02', 0); it fails CHECK."],
    foreign:[db,["Enable foreign-key enforcement on a SQLite connection.","Distinguish parent insertion from child insertion."],
      ["Enable PRAGMA before creating and updating the tables.","Declare the foreign key from sessions.course_id to courses.id.","Insert parent 7 first; the child can then reference it, and the JOIN recovers its name."],
      "Do not assume enforcement is enabled automatically on a new SQLite connection.",
      "INSERT INTO sessions VALUES (2, 8); fails. INSERT INTO courses VALUES (8, 'Java'); then INSERT INTO sessions VALUES (2, 8); succeeds."],
    transactions:[db,["Group writes into an explicit transaction.","Demonstrate what commit and rollback do."],
      ["Seed two open tasks before BEGIN.","The UPDATE targets only id 2.","ROLLBACK restores id 2 to 0, leaving both rows in their original state."],
      "Run the snippet in a fresh SQLite shell or a connection in autocommit mode before BEGIN.",
      "Use COMMIT in place of ROLLBACK to get 1|0 then 2|1. Then run BEGIN; DELETE FROM tasks WHERE id = 1; ROLLBACK; SELECT id, done FROM tasks ORDER BY id; Both rows still remain."],
    windows:[p,["Rank each partition independently.","Filter on a window result using a CTE."],
      ["Partition by topic so JS and SQL start their ranks at 1.","Sort by descending score, then name to break a tie.","Use the ranked CTE to filter to position 1 without collapsing source rows."],
      "You cannot filter a window function directly in the same SELECT's WHERE clause.",
      "Add ('JS','Uma',93). With ROW_NUMBER and the lesson's tie-breaker, Uma comes first. For both tied leaders use DENSE_RANK() OVER (PARTITION BY topic ORDER BY score DESC); then filter position = 1 and order by topic, learner."],
    indexes:[p,["Choose an index matching common filter columns.","Compare a query plan without changing query results."],
      ["Create a composite index with topic first and day second.","Filter for one topic and a range of ISO-format days.","Order by day and verify the two SQL rows remain the same with or without the index."],
      "An index is not guaranteed to be used; verify the plan, and avoid indexing every column.",
      "Run EXPLAIN QUERY PLAN SELECT day, minutes FROM sessions WHERE topic = 'SQL' AND day >= '2026-12-01' ORDER BY day; Then DROP INDEX sessions_topic_day; and repeat. The indexed plan may show SEARCH using the index; the other may show SCAN and a sort."]
  });
})();
