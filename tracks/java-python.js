window.STUDY_TRACKS.push({
  "id": "java",
  "title": "Java",
  "kind": "Programming language",
  "description": "From JDK setup to exam problems, object-oriented Java, collections, streams, file I/O, and tests.",
  "lessons": [
    {
      "id": "java-setup",
      "title": "JDK setup & first program",
      "level": "Beginner",
      "explanation": "Install a JDK (not just a runtime) and check both tools. Commands: java -version, javac -version, javac Main.java, java Main. The compiler turns source into bytecode; the JVM runs it. Java 17+ is a practical baseline for this track.",
      "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java is ready\");\n    }\n}",
      "output": "Java is ready",
      "practice": "Change the message to Hello, Java!, then compile and run it again.",
      "unit": "01 · Foundations",
      "tags": [
        "jdk",
        "main",
        "compilation"
      ],
      "objectives": [
        "Verify that both the compiler and runtime are available.",
        "Compile and run a main class."
      ],
      "steps": [
        "Save the source exactly as Main.java.",
        "Run javac Main.java and check that Main.class was created.",
        "Run java Main without a filename extension."
      ],
      "pitfall": "If javac is not found, install the JDK and open a new terminal where it is on PATH.",
      "solution": "Replace the argument to println with \"Hello, Java!\", run javac Main.java, then java Main. The output is Hello, Java!."
    },
    {
      "id": "primitive-defaults",
      "title": "Primitive types & default values",
      "level": "Beginner",
      "explanation": "Numeric fields receive zero, boolean fields receive false, and a char field receives the NUL character. Local variables are different: Java requires that you assign them before use. Cast char to int to print its numeric value.",
      "code": "class Main {\n    static byte b; static short s; static int i; static long l;\n    static float f; static double d; static char c; static boolean flag;\n    public static void main(String[] args) {\n        System.out.println(b + \" \" + s + \" \" + i + \" \" + l);\n        System.out.println(f + \" \" + d + \" \" + (int) c + \" \" + flag);\n    }\n}",
      "output": "0 0 0 0\n0.0 0.0 0 false",
      "practice": "Add an uninitialized local int and try to print it. Read the compiler error, then fix it by assigning 7 before use.",
      "unit": "01 · Foundations",
      "tags": [
        "primitives",
        "variables"
      ],
      "objectives": [
        "List Java's eight primitive types.",
        "Distinguish field defaults from local definite assignment."
      ],
      "steps": [
        "Read each static field without assigning it.",
        "Observe that integer and floating defaults print differently.",
        "Cast the char to int so the invisible NUL is visible as 0."
      ],
      "pitfall": "Do not assume locals start at zero; initialize them before the first read.",
      "solution": "Inside main, int local; System.out.println(local); fails definite-assignment checking. Replace the declaration with int local = 7; to print 7."
    },
    {
      "id": "branching",
      "title": "Branches and integer division",
      "level": "Beginner",
      "explanation": "An if–else chain selects the first true condition. Dividing two integers truncates toward zero, even if the result is later stored as a double. Cast an operand before division when you need a decimal result.",
      "code": "class Main {\n    public static void main(String[] args) {\n        int marks = 71, maximum = 80;\n        double percent = 100.0 * marks / maximum;\n        if (percent >= 90) System.out.println(\"A\");\n        else if (percent >= 75) System.out.println(\"B\");\n        else System.out.println(\"Keep practicing\");\n        System.out.println(percent);\n    }\n}",
      "output": "B\n88.75",
      "practice": "Try a score of 60 out of 80 and then 59 out of 80. Check that exactly 75% qualifies for B.",
      "unit": "01 · Foundations",
      "tags": [
        "operators",
        "conditionals"
      ],
      "objectives": [
        "Compute a decimal percentage.",
        "Test an inclusive grade boundary."
      ],
      "steps": [
        "Multiply by 100.0 before division to use double arithmetic.",
        "Check the higher threshold first so A remains reachable.",
        "Compare 75.0 and a number just below it."
      ],
      "pitfall": "Avoid 100 * marks / maximum when you need decimals. Use 100.0 or cast an operand first.",
      "solution": "60/80 yields 75.0 and B. 59/80 yields 73.75 and Keep practicing."
    },
    {
      "id": "strings-input",
      "title": "Strings, equality & normalization",
      "level": "Beginner",
      "explanation": "Strings are immutable: strip and case conversion return new strings. Use equals for content comparison and Locale.ROOT for language-neutral case normalization. The variable declared as raw is intentionally padded.",
      "code": "import java.util.Locale;\n\nclass Main {\n    public static void main(String[] args) {\n        String raw = \"  JAVA  \";\n        String key = raw.strip().toLowerCase(Locale.ROOT);\n        System.out.println(key.equals(\"java\"));\n        System.out.println(raw.length());\n    }\n}",
      "output": "true\n8",
      "practice": "Count java as a match regardless of surrounding spaces or capital letters. Try changing raw to \"JavaScript\".",
      "unit": "01 · Foundations",
      "tags": [
        "strings",
        "equality"
      ],
      "objectives": [
        "Explain why text equality uses equals.",
        "Normalize raw text for comparison."
      ],
      "steps": [
        "Strip surrounding spaces into a new value.",
        "Lowercase using Locale.ROOT.",
        "Compare the normalized value to the exact target java."
      ],
      "pitfall": "Avoid using == to compare string contents. It compares references.",
      "solution": "The provided normalization already accepts \"  JAVA  \" and \" Java\". With \"JavaScript\", the normalized value is javascript, so the equality check prints false."
    },
    {
      "id": "arrays",
      "title": "Arrays, loops, and methods",
      "level": "Beginner",
      "explanation": "An array has fixed length and zero-based indexes. A for-each loop gives each value in order. Extracting a loop into a method makes it reusable and easier to test.",
      "code": "class Main {\n    static int countPassing(int[] marks) {\n        int passed = 0;\n        for (int score : marks) {\n            if (score >= 40) passed++;\n        }\n        return passed;\n    }\n    public static void main(String[] args) {\n        System.out.println(countPassing(new int[]{42, 38, 40, 91}));\n    }\n}",
      "output": "3",
      "practice": "Add a method that returns a new int array containing only passing scores. Check that 40 is included and an empty input returns an empty array.",
      "unit": "02 · Problem Solving",
      "tags": [
        "arrays",
        "loops",
        "methods"
      ],
      "objectives": [
        "Traverse an array with for-each.",
        "Return an independently allocated result array."
      ],
      "steps": [
        "Start a counter at zero.",
        "Visit each score once and increment for score >= 40.",
        "Return the count after the loop completes."
      ],
      "pitfall": "Use >= rather than > to include an exact pass of 40.",
      "solution": "Use int[] result = new int[countPassing(marks)]; int pos = 0; for (int score : marks) if (score >= 40) result[pos++] = score; return result; in a new method."
    },
    {
      "id": "quadratic",
      "title": "Quadratic equations & edge cases",
      "level": "Intermediate",
      "explanation": "The discriminant b²−4ac tells you whether there are two real roots, one repeated root, or no real roots. Check a before division. This example assumes small fixed coefficients and uses exact zero tests; real numeric applications may need tolerance and a numerically stable formula.",
      "code": "class Main {\n    static void roots(double a, double b, double c) {\n        if (a == 0) { System.out.println(\"Not quadratic\"); return; }\n        double d = b * b - 4 * a * c;\n        if (d < 0) System.out.println(\"No real roots\");\n        else if (d == 0) System.out.println(\"Repeated: \" + (-b / (2 * a)));\n        else {\n            double t = Math.sqrt(d);\n            System.out.println((-b + t) / (2 * a));\n            System.out.println((-b - t) / (2 * a));\n        }\n    }\n    public static void main(String[] args) { roots(1, -5, 6); }\n}",
      "output": "3.0\n2.0",
      "practice": "Test (1, 2, 1) and (1, 0, 1). Extend the a = 0 branch to solve bx + c = 0 when b is nonzero.",
      "unit": "02 · Problem Solving",
      "tags": [
        "algebra",
        "branches",
        "numerics"
      ],
      "objectives": [
        "Use the discriminant to classify roots.",
        "Avoid dividing by zero on a linear input."
      ],
      "steps": [
        "Check a before calculating a denominator of 2*a.",
        "Compute b*b - 4*a*c once and compare with zero.",
        "Take the square root only in the positive branch."
      ],
      "pitfall": "Handle a=0 first. For floating-point data near the boundary, choose a scale-aware tolerance instead of blindly comparing d to zero.",
      "solution": "(1,2,1) gives Repeated: -1.0. (1,0,1) gives No real roots. Inside the a==0 branch, if b!=0 print -c/b; otherwise report infinitely many solutions for c==0, or no solution."
    },
    {
      "id": "input-validation",
      "title": "Exceptions & input validation",
      "level": "Intermediate",
      "explanation": "Parse raw input at the boundary. Catch the specific exception you can handle instead of catching every possible failure. Numeric ranges still need separate validation after parsing succeeds.",
      "code": "class Main {\n    static void readHours(String raw) {\n        try {\n            int hours = Integer.parseInt(raw);\n            if (hours < 1 || hours > 24) System.out.println(\"Out of range\");\n            else System.out.println(\"Hours: \" + hours);\n        } catch (NumberFormatException badNumber) {\n            System.out.println(\"Enter a whole number\");\n        }\n    }\n    public static void main(String[] args) {\n        readHours(\"3\");\n        readHours(\"many\");\n        readHours(\"25\");\n    }\n}",
      "output": "Hours: 3\nEnter a whole number\nOut of range",
      "practice": "Extend readHours to accept leading/trailing whitespace. Try -1, 0, 24, and a value too large for int.",
      "unit": "02 · Problem Solving",
      "tags": [
        "exceptions",
        "parsing"
      ],
      "objectives": [
        "Separate malformed input from a range failure.",
        "Catch the exception you can handle."
      ],
      "steps": [
        "Parse with Integer.parseInt inside try.",
        "Check hours from 1 through 24 after parsing succeeds.",
        "Handle only NumberFormatException at the input boundary."
      ],
      "pitfall": "Integer.parseInt does not trim whitespace. Trim before parsing rather than broadening the catch.",
      "solution": "Change parsing to Integer.parseInt(raw.trim()). -1 and 0 are out of range, 24 is accepted, and 2147483648 is rejected as an invalid whole-number input because it exceeds int."
    },
    {
      "id": "encapsulation",
      "title": "Classes & encapsulation",
      "level": "Intermediate",
      "explanation": "A class combines state with behavior. Private fields prevent outside code from directly changing state. Route changes through methods so validation happens at a single point.",
      "code": "class Main {\n    static class Counter {\n        private int value;\n        void add(int amount) {\n            if (amount < 0) throw new IllegalArgumentException(\"Negative amount\");\n            value += amount;\n        }\n        int get() { return value; }\n    }\n    public static void main(String[] args) {\n        Counter progress = new Counter();\n        progress.add(3); progress.add(2);\n        System.out.println(progress.get());\n    }\n}",
      "output": "5",
      "practice": "Add a decrement operation that refuses to go below zero. Check the counter state after 0, 1, and several operations.",
      "unit": "03 · Object-Oriented Java",
      "tags": [
        "classes",
        "validation"
      ],
      "objectives": [
        "Keep counter state private.",
        "Enforce a class invariant at mutation points."
      ],
      "steps": [
        "Create a Counter so value starts at the field default zero.",
        "Validate input in add before changing value.",
        "Read state only through the getter."
      ],
      "pitfall": "Do not expose value publicly; that would let callers bypass validation.",
      "solution": "Add void decrement() { if (value == 0) throw new IllegalStateException(\"Already zero\"); value--; }. A failed decrement at 0 leaves 0; adding 1 then decrementing returns to 0."
    },
    {
      "id": "constructors",
      "title": "Constructors, fields & static members",
      "level": "Intermediate",
      "explanation": "Constructors establish initial object state and have no return type. Instance fields belong to each object; static fields belong to the class. final instance fields must receive a value during construction.",
      "code": "class Main {\n    static class Task {\n        static int created;\n        final String title;\n        Task(String title) {\n            this.title = title;\n            created++;\n        }\n    }\n    public static void main(String[] args) {\n        Task first = new Task(\"Review Java\");\n        new Task(\"Write tests\");\n        System.out.println(first.title);\n        System.out.println(Task.created);\n    }\n}",
      "output": "Review Java\n2",
      "practice": "Reject titles that are blank and keep created unchanged when construction fails.",
      "unit": "03 · Object-Oriented Java",
      "tags": [
        "classes",
        "constructors",
        "static"
      ],
      "objectives": [
        "Use this to distinguish fields from parameters.",
        "Decide whether state belongs to an individual object or the class."
      ],
      "steps": [
        "Declare the shared creation count as static.",
        "Assign the new object's title in its constructor.",
        "Access the shared count using the class name."
      ],
      "pitfall": "Validate before incrementing. Otherwise a failed constructor could still count as a created task.",
      "solution": "Insert if (title == null || title.isBlank()) throw new IllegalArgumentException(\"Title required\"); before the existing assignments."
    },
    {
      "id": "interface-inheritance",
      "title": "Interface inheritance",
      "level": "Intermediate",
      "explanation": "An interface describes a contract. A child interface uses extends to inherit its parent's methods; a concrete class uses implements and provides all required methods. Implementation methods must be public.",
      "code": "class Main {\n    interface Readable { String read(); }\n    interface Report extends Readable { int pages(); }\n\n    static class Weekly implements Report {\n        public String read() { return \"Weekly summary\"; }\n        public int pages() { return 2; }\n    }\n    public static void main(String[] args) {\n        Report report = new Weekly();\n        System.out.println(report.read() + \": \" + report.pages() + \" pages\");\n    }\n}",
      "output": "Weekly summary: 2 pages",
      "practice": "Create a Monthly class that implements Report. Store a Monthly instance in a Readable variable and check which methods you can call.",
      "unit": "03 · Object-Oriented Java",
      "tags": [
        "interfaces",
        "inheritance"
      ],
      "objectives": [
        "Inherit a parent interface contract.",
        "Distinguish reference type from implementation."
      ],
      "steps": [
        "Define read() on Readable.",
        "Extend Readable from Report and add pages().",
        "Provide both public method implementations in Weekly."
      ],
      "pitfall": "Use extends between interfaces and implements on concrete classes; an implementation cannot reduce method visibility.",
      "solution": "Implement both public String read() and public int pages() in Monthly. In Readable item = new Monthly(); you can call item.read(), but item.pages() does not compile through that reference."
    },
    {
      "id": "runtime-polymorphism",
      "title": "Runtime polymorphism",
      "level": "Intermediate",
      "explanation": "The declared reference type controls which methods you can call. At runtime, Java chooses the overridden instance method based on the actual object. Overloading (same name with different parameters) is a separate mechanism.",
      "code": "class Main {\n    static class Reminder {\n        String label() { return \"General\"; }\n    }\n    static class ExamReminder extends Reminder {\n        @Override String label() { return \"Exam\"; }\n    }\n    public static void main(String[] args) {\n        Reminder[] items = {new Reminder(), new ExamReminder()};\n        for (Reminder item : items) System.out.println(item.label());\n    }\n}",
      "output": "General\nExam",
      "practice": "Add an AssignmentReminder and include it in the same array without modifying the for loop.",
      "unit": "03 · Object-Oriented Java",
      "tags": [
        "inheritance",
        "overriding"
      ],
      "objectives": [
        "Predict overridden instance method dispatch.",
        "Store subclasses in a base-class array."
      ],
      "steps": [
        "Declare a method on the Reminder base class.",
        "Override label() with the exact signature on ExamReminder.",
        "Iterate a Reminder[]; each object's version is called."
      ],
      "pitfall": "Use @Override; an accidental parameter or spelling change can silently create a different method without it.",
      "solution": "Add static class AssignmentReminder extends Reminder { @Override String label() { return \"Assignment\"; } } and add new AssignmentReminder() to items. The loop prints Assignment for the new element."
    },
    {
      "id": "generics-collections",
      "title": "Generics & collections",
      "level": "Advanced",
      "explanation": "List<String> holds an ordered sequence of strings. Set<String> holds unique strings, while Map<String, Integer> associates names with counts. Generic types catch many type mistakes before runtime. LinkedHashMap keeps first-insertion order.",
      "code": "import java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\n\nclass Main {\n    public static void main(String[] args) {\n        List<String> topics = List.of(\"Java\", \"Python\", \"Java\");\n        Map<String, Integer> counts = new LinkedHashMap<>();\n        for (String topic : topics) counts.merge(topic, 1, Integer::sum);\n        System.out.println(counts);\n    }\n}",
      "output": "{Java=2, Python=1}",
      "practice": "Normalize topic names before counting so Java and java are treated as one topic. Try Locale.ROOT when calling toLowerCase.",
      "unit": "04 · Collections, I/O & Testing",
      "tags": [
        "generics",
        "collections",
        "maps"
      ],
      "objectives": [
        "Use a typed list and map.",
        "Count duplicate entries using Map.merge."
      ],
      "steps": [
        "Create a list of topic strings with a duplicate Java entry.",
        "Start with an empty LinkedHashMap to preserve insertion order.",
        "Merge an initial 1 or add 1 to an existing count."
      ],
      "pitfall": "Do not use raw Map types; Map<String, Integer> catches wrong key or value types at compile time.",
      "solution": "Import java.util.Locale; derive String key = topic.toLowerCase(Locale.ROOT); and call counts.merge(key, 1, Integer::sum). Java and java now contribute to the same \"java\" key."
    },
    {
      "id": "streams",
      "title": "Streams & declarative pipelines",
      "level": "Advanced",
      "explanation": "A stream pipeline transforms a source without modifying it. Intermediate operations such as filter and mapToInt describe work; a terminal operation such as sum triggers it. Keep pipeline functions free of side effects.",
      "code": "import java.util.List;\n\nclass Main {\n    record Session(String topic, int minutes) {}\n    public static void main(String[] args) {\n        List<Session> sessions = List.of(\n            new Session(\"Java\", 30), new Session(\"Python\", 40),\n            new Session(\"Java\", 25));\n        int total = sessions.stream()\n            .filter(s -> s.topic().equals(\"Java\"))\n            .mapToInt(Session::minutes)\n            .sum();\n        System.out.println(\"Java minutes: \" + total);\n    }\n}",
      "output": "Java minutes: 55",
      "practice": "Add a stream that counts sessions longer than 25 minutes. Rewrite the same calculation as a for loop and compare clarity.",
      "unit": "04 · Collections, I/O & Testing",
      "tags": [
        "streams",
        "records"
      ],
      "objectives": [
        "Use filter and a primitive terminal sum.",
        "Translate the pipeline to an equivalent loop."
      ],
      "steps": [
        "Read sessions from the list as a stream.",
        "Filter by topic, then map each Session to int minutes.",
        "Call sum to actually execute the pipeline."
      ],
      "pitfall": "A Stream cannot normally be reused after a terminal operation. Start from sessions.stream() for a second calculation.",
      "solution": "sessions.stream().filter(s -> s.minutes() > 25).count() returns 2. The loop equivalent starts long count=0 and increments if s.minutes() > 25."
    },
    {
      "id": "files-io",
      "title": "Read and write text files",
      "level": "Advanced",
      "explanation": "The Files utility offers convenient operations for small files. This example creates an isolated temporary file, uses explicit UTF-8, then removes it in finally. For large files use streaming readers and close them with try-with-resources.",
      "code": "import java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"study-\", \".txt\");\n        try {\n            Files.writeString(file, \"Java\\nPython\\n\", StandardCharsets.UTF_8);\n            System.out.println(Files.readAllLines(file, StandardCharsets.UTF_8).size());\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
      "output": "2",
      "practice": "Find the first line containing Java instead of counting lines. Handle a file that has no match.",
      "unit": "04 · Collections, I/O & Testing",
      "tags": [
        "files",
        "nio",
        "utf-8"
      ],
      "objectives": [
        "Read and write UTF-8 text files.",
        "Clean up a temporary resource even on failure."
      ],
      "steps": [
        "Create a Path for a newly created temporary file.",
        "Write two lines with an explicit charset.",
        "Read the two lines and delete the temporary file in finally."
      ],
      "pitfall": "readAllLines loads the whole file into memory. For large inputs use try (var lines = Files.lines(file, StandardCharsets.UTF_8)).",
      "solution": "Use Files.readAllLines(file, StandardCharsets.UTF_8).stream().filter(line -> line.contains(\"Java\")).findFirst().orElse(\"No match\"). It yields Java for the sample."
    },
    {
      "id": "debug-test",
      "title": "Debugging & small automated tests",
      "level": "Advanced",
      "explanation": "A useful failing test names the input and expected behavior. Reproduce a bug on a tiny case, compare expected and actual, then add a regression test. To keep this example dependency-free it explicitly throws AssertionError instead of relying on Java's disabled-by-default assert keyword.",
      "code": "class Main {\n    static int remaining(int goal, int done) { return Math.max(0, goal - done); }\n    static void check(int goal, int done, int expected) {\n        int actual = remaining(goal, done);\n        if (expected != actual) {\n            throw new AssertionError(\"goal=\" + goal + \", done=\" + done + \", actual=\" + actual);\n        }\n    }\n    public static void main(String[] args) {\n        check(60, 45, 15);\n        check(60, 75, 0);\n        System.out.println(\"2 checks passed\");\n    }\n}",
      "output": "2 checks passed",
      "practice": "Temporarily remove Math.max and find the test that catches the bug. Add a test for exactly reaching the goal.",
      "unit": "04 · Collections, I/O & Testing",
      "tags": [
        "debugging",
        "testing"
      ],
      "objectives": [
        "Identify ordinary and boundary test inputs.",
        "Keep a regression check after fixing the bug."
      ],
      "steps": [
        "Check a case with a positive remainder.",
        "Check an overshoot case that should be clamped to zero.",
        "Report context in the test failure instead of swallowing the exception."
      ],
      "pitfall": "Do not calculate expected results with the same implementation under test; set known expected outcomes.",
      "solution": "Without Math.max, check(60, 75, 0) fails because actual is -15. Restore the clamp and add check(60, 60, 0); update the printed count to 3."
    }
  ],
  "project": {
    "title": "Study Session Tracker CLI",
    "brief": "Build a Java 17+ command-line app that records and summarizes your study sessions.",
    "checklist": [
      "Create a Session record containing subject, date, and minutes; reject blank subjects and nonpositive durations.",
      "Add menu options to create sessions, list all sessions, and show total minutes by subject.",
      "Define a Summary interface and implement separate weekly and per-subject strategies.",
      "Save sessions to a local tab-delimited file and reload them at startup.",
      "Write tests for empty data, invalid input, duplicate subjects, and a save/restart cycle."
    ],
    "stretch": "Add search by date range and export weekly totals to CSV."
  }
});

window.STUDY_TRACKS.push({
  "id": "python",
  "title": "Python",
  "kind": "Programming language",
  "description": "From your first Python script to modules, packages, classes, CSV, debugging, type hints, and tests.",
  "lessons": [
    {
      "id": "python-setup",
      "title": "Python setup & first script",
      "level": "Beginner",
      "explanation": "Install Python 3 and run python --version (or python3 --version on macOS/Linux; py --version may work on Windows). Save the program as hello.py. Run python hello.py using the same launcher that showed Python 3. Indentation is part of Python's syntax.",
      "code": "name = \"Study Desk\"\nprint(\"Hello,\", name)",
      "output": "Hello, Study Desk",
      "practice": "Change the script to print your name on the second line after Hello.",
      "unit": "01 · Python Foundations",
      "tags": [
        "interpreter",
        "terminal",
        "setup"
      ],
      "objectives": [
        "Confirm the Python 3 interpreter.",
        "Run a saved file from the terminal."
      ],
      "steps": [
        "Check Python's version in a terminal.",
        "Save an UTF-8 file called hello.py in your current folder.",
        "Run it with the launcher you verified."
      ],
      "pitfall": "Do not enter terminal commands at the Python >>> prompt. Use exit() to return to the shell first.",
      "solution": "Use print('Hello') followed by print(name) on a separate code line. The output has Hello on line one and the value of name on line two."
    },
    {
      "id": "types",
      "title": "Values, types & formatted output",
      "level": "Beginner",
      "explanation": "Python gives values types without requiring declarations for everyday variables. The division operator / returns a float. An f-string formats expressions directly; :.2f displays two decimal places.",
      "code": "total = 137\ndays = 4\naverage = total / days\nprint(f\"{days} days\")\nprint(f\"{average:.2f} minutes per day\")",
      "output": "4 days\n34.25 minutes per day",
      "practice": "Change total to 100 and days to 3. Predict the output with two decimal places and then with one.",
      "unit": "01 · Python Foundations",
      "tags": [
        "types",
        "operators",
        "f-strings"
      ],
      "objectives": [
        "Divide to obtain a floating-point result.",
        "Control decimal display with an f-string."
      ],
      "steps": [
        "Store total and day count as integers.",
        "Use / to compute the average without truncation.",
        "Display the average with two decimal places using :.2f."
      ],
      "pitfall": "Avoid // when you want fractional averages; it performs floor division.",
      "solution": "100 / 3 is approximately 33.3333. The display is 33.33 minutes per day with :.2f and 33.3 minutes per day with :.1f."
    },
    {
      "id": "strings-slicing",
      "title": "Strings, indexes & slicing",
      "level": "Beginner",
      "explanation": "Strings are immutable sequences. A slice includes its start and excludes its stop. Negative positions count from the end. A slice is safe if the string is shorter than its requested range, but a single out-of-range index raises IndexError.",
      "code": "topic = \"  Python Programming  \".strip()\nprint(topic[:6])\nprint(topic[-11:])\nprint(topic.lower().startswith(\"python\"))",
      "output": "Python\nProgramming\nTrue",
      "practice": "Print just the initial letters P and P without hard-coding the letters.",
      "unit": "01 · Python Foundations",
      "tags": [
        "strings",
        "slicing",
        "indexing"
      ],
      "objectives": [
        "Read slices using inclusive-start/exclusive-stop rules.",
        "Separate normalization from output formatting."
      ],
      "steps": [
        "Strip the input before indexing.",
        "Get the first six characters via a slice.",
        "Get the last eleven characters and check the normalized prefix."
      ],
      "pitfall": "Use slices for a variable-length excerpt; s[0] fails on an empty string.",
      "solution": "parts = topic.split(); print(parts[0][0], parts[1][0], sep='') prints PP for the sample. In reusable code, validate that at least two words exist."
    },
    {
      "id": "control-flow",
      "title": "Conditions & loops",
      "level": "Beginner",
      "explanation": "Use indentation to define blocks. A for loop iterates over values, not just integer indexes. Use range when you specifically need a sequence of integers; its stop value is excluded.",
      "code": "marks = [38, 40, 59, 91]\nfor score in marks:\n    if score >= 40:\n        print(f\"{score}: pass\")\n    else:\n        print(f\"{score}: retry\")",
      "output": "38: retry\n40: pass\n59: pass\n91: pass",
      "practice": "Add a Distinction branch for scores of 75 or more. Place it so 91 is not classified as an ordinary pass.",
      "unit": "01 · Python Foundations",
      "tags": [
        "conditions",
        "loops"
      ],
      "objectives": [
        "Select an exclusive branch.",
        "Iterate values directly from a list."
      ],
      "steps": [
        "Read one mark at a time using for score in marks.",
        "Compare it to the inclusive cutoff of 40.",
        "Keep each print indented inside its own branch."
      ],
      "pitfall": "Check highest thresholds first; elif is skipped as soon as a prior branch matches.",
      "solution": "Use if score >= 75 for Distinction, elif score >= 40 for pass, otherwise retry. That classifies 91 as Distinction and 40 as pass."
    },
    {
      "id": "collections",
      "title": "Lists, dictionaries & sets",
      "level": "Beginner",
      "explanation": "Lists preserve order, dictionaries associate keys with values, and sets remove duplicates. A dictionary's get method returns a default if the key is missing, which makes counting straightforward.",
      "code": "subjects = [\"Java\", \"Python\", \"Java\", \"Web\"]\ncounts = {}\nfor subject in subjects:\n    counts[subject] = counts.get(subject, 0) + 1\nprint(counts[\"Java\"])\nprint(sorted(set(subjects)))",
      "output": "2\n['Java', 'Python', 'Web']",
      "practice": "Count subjects without case sensitivity. Verify that java, Java, and JAVA use the same key.",
      "unit": "01 · Python Foundations",
      "tags": [
        "lists",
        "dictionaries",
        "sets"
      ],
      "objectives": [
        "Choose a dictionary for frequency counts.",
        "Sort the unique values from a set."
      ],
      "steps": [
        "Pass through the subjects list including duplicates.",
        "Start each unseen dictionary key from 0 using get.",
        "Use sorted(set(subjects)) for predictable unique output."
      ],
      "pitfall": "Do not use a set to count repetitions; it discards duplicates.",
      "solution": "For each subject, set key = subject.casefold() and use counts[key] = counts.get(key, 0) + 1. All three spellings increment \"java\"."
    },
    {
      "id": "functions",
      "title": "Functions & boundaries",
      "level": "Beginner",
      "explanation": "A parameter receives data and return sends a result back. Keep data logic separate from print/input to make functions easy to test. Validate values where the contract matters.",
      "code": "def percentage(score, maximum):\n    if maximum <= 0 or not 0 <= score <= maximum:\n        raise ValueError(\"Invalid score or maximum\")\n    return 100 * score / maximum\n\nprint(f\"{percentage(42, 60):.1f}%\")",
      "output": "70.0%",
      "practice": "Use this function for scores of 0 and 60 out of 60. Check what happens with a negative score or maximum equal to zero.",
      "unit": "02 · Organizing Programs",
      "tags": [
        "functions",
        "validation"
      ],
      "objectives": [
        "Return a number instead of printing inside a function.",
        "Reject arguments outside the function's contract."
      ],
      "steps": [
        "Define a function with score and maximum parameters.",
        "Reject nonpositive maxima and scores outside 0..maximum.",
        "Return the calculated percentage for the caller to display."
      ],
      "pitfall": "Validate maximum before dividing to avoid ZeroDivisionError and misleading results.",
      "solution": "percentage(0, 60) returns 0.0; percentage(60, 60) returns 100.0. A negative score or maximum of zero raises ValueError."
    },
    {
      "id": "comprehensions",
      "title": "Filtering with comprehensions",
      "level": "Intermediate",
      "explanation": "A list comprehension combines a loop, a conditional filter, and a transform. Keep it short: use a named loop when you need several rules or side effects.",
      "code": "names = [\" Java \", \"\", \" python\", \"  \", \"Web\"]\nclean = [name.strip().lower() for name in names if name.strip()]\nprint(clean)",
      "output": "['java', 'python', 'web']",
      "practice": "Create a dictionary comprehension with the normalized subject as the key and its length as the value. Keep blank inputs out.",
      "unit": "02 · Organizing Programs",
      "tags": [
        "comprehensions",
        "strings"
      ],
      "objectives": [
        "Normalize values before use.",
        "Build a filtered dictionary comprehension."
      ],
      "steps": [
        "Iterate each original string.",
        "Check its stripped form to filter blanks.",
        "Strip and normalize case before collecting output."
      ],
      "pitfall": "A condition like if name alone keeps whitespace-only strings. Test the stripped value.",
      "solution": "Use {name.strip().lower(): len(name.strip()) for name in names if name.strip()}; the example produces {'java': 4, 'python': 6, 'web': 3}."
    },
    {
      "id": "modules",
      "title": "Modules, imports & main guard",
      "level": "Intermediate",
      "explanation": "Each .py file can be imported as a module. Use if __name__ == '__main__' to run command-line behavior only when the file is executed directly. A second file can import the function without the demo printing during import.",
      "code": "from statistics import mean\n\ndef study_average(minutes):\n    return mean(minutes)\n\nif __name__ == \"__main__\":\n    print(study_average([20, 25, 30]))",
      "output": "25",
      "practice": "Save this example as study_stats.py. In a different file import study_average and print the result for [10, 20].",
      "unit": "02 · Organizing Programs",
      "tags": [
        "modules",
        "imports",
        "main-guard"
      ],
      "objectives": [
        "Import selected standard-library functions.",
        "Avoid running demo code when the module is imported."
      ],
      "steps": [
        "Import mean from statistics.",
        "Define study_average at module top level.",
        "Protect script-specific printing with the main guard."
      ],
      "pitfall": "Avoid names like statistics.py for your own files; they can shadow standard-library modules.",
      "solution": "Place the new file beside study_stats.py. Write from study_stats import study_average followed by print(study_average([10, 20])). It prints 15 only."
    },
    {
      "id": "packages-environments",
      "title": "Packages, virtual environments & pip",
      "level": "Intermediate",
      "explanation": "A package groups modules under one import namespace. A virtual environment isolates installed third-party distributions per project, not per source file. Use python -m venv .venv, then the environment's Python executable with -m pip; use .venv/bin/python on macOS/Linux and .venv\\Scripts\\python.exe on Windows. The shown package comes with Python, so this example needs no pip install.",
      "code": "from urllib.parse import urlencode\n\nparams = {\"subject\": \"Java Programming\", \"count\": 2}\nprint(urlencode(params))",
      "output": "subject=Java+Programming&count=2",
      "practice": "Create a virtual environment and run the same example with its Python executable. Check pip --version using that executable's -m pip.",
      "unit": "02 · Organizing Programs",
      "tags": [
        "packages",
        "venv",
        "pip"
      ],
      "objectives": [
        "Distinguish a Python import package from a virtual environment.",
        "Select the interpreter that owns a pip install."
      ],
      "steps": [
        "Create the environment inside your project directory.",
        "Run your sample using the environment's Python.",
        "Check the reported pip path with the same interpreter."
      ],
      "pitfall": "Avoid bare pip when several Python installations exist; python -m pip selects the matched installer.",
      "solution": "Run python -m venv .venv and save the code as query.py. Run .venv/bin/python query.py and .venv/bin/python -m pip --version (Windows: use .venv\\Scripts\\python.exe). The query line stays unchanged."
    },
    {
      "id": "exceptions",
      "title": "Handling malformed input",
      "level": "Intermediate",
      "explanation": "Catch only expected errors. int raises ValueError for invalid numeric text. Return an explicit sentinel such as None only when callers know to check it.",
      "code": "def read_minutes(raw):\n    try:\n        minutes = int(raw)\n    except ValueError:\n        return None\n    return minutes if minutes > 0 else None\n\nfor raw in (\" 45 \", \"forty\", \"-10\"):\n    print(read_minutes(raw))",
      "output": "45\nNone\nNone",
      "practice": "Modify the function to accept only 1–240 minutes. Try '0', '240', and '241'.",
      "unit": "02 · Organizing Programs",
      "tags": [
        "exceptions",
        "validation"
      ],
      "objectives": [
        "Catch expected errors narrowly.",
        "Separate malformed data from out-of-range data."
      ],
      "steps": [
        "Attempt int conversion inside try.",
        "Return None for conversion errors via except ValueError.",
        "Check the numeric range after parsing succeeds."
      ],
      "pitfall": "Do not catch Exception here; an unrelated coding error should remain visible.",
      "solution": "Replace the last line with return minutes if 1 <= minutes <= 240 else None. The inputs '0', '240', and '241' return None, 240, and None."
    },
    {
      "id": "files-csv",
      "title": "Files & CSV parsing",
      "level": "Intermediate",
      "explanation": "Use a with block when opening files so they close even on errors. A CSV reader handles commas and quotes you would miss by splitting lines. This example uses an in-memory file so it runs without creating a file.",
      "code": "import csv\nfrom io import StringIO\n\ndata = StringIO(\"subject,minutes\\nJava,25\\nPython,35\\n\")\nrows = csv.DictReader(data)\ntotal = sum(int(row[\"minutes\"]) for row in rows)\nprint(f\"Total: {total}\")",
      "output": "Total: 60",
      "practice": "Put the same CSV rows in sessions.csv. Replace StringIO with with open('sessions.csv', encoding='utf-8', newline='') as data and test missing files.",
      "unit": "03 · Data & Objects",
      "tags": [
        "files",
        "csv",
        "parsing"
      ],
      "objectives": [
        "Read named columns from CSV.",
        "Keep file resources under a context manager."
      ],
      "steps": [
        "Open a text source containing a header row.",
        "Pass it to csv.DictReader so each row has named columns.",
        "Convert minutes from text to int before summing."
      ],
      "pitfall": "Do not use line.split(',') for CSV because quoted fields can contain commas.",
      "solution": "Put the header and rows in sessions.csv. Use with open('sessions.csv', encoding='utf-8', newline='') as data: total = sum(int(row['minutes']) for row in csv.DictReader(data)). Catch FileNotFoundError around open to explain a missing file."
    },
    {
      "id": "classes-inheritance",
      "title": "Classes, constructors & inheritance",
      "level": "Intermediate",
      "explanation": "A class bundles attributes and behavior. __init__ initializes an instance. A subclass can override methods and call the parent with super() when it needs to build on existing behavior. Use inheritance when the subtype really fits the same interface.",
      "code": "class Task:\n    def __init__(self, title):\n        self.title = title\n\n    def label(self):\n        return self.title\n\nclass TimedTask(Task):\n    def __init__(self, title, minutes):\n        super().__init__(title)\n        self.minutes = minutes\n\n    def label(self):\n        return f\"{super().label()} ({self.minutes} min)\"\n\nfor task in (Task(\"Read\"), TimedTask(\"Practice\", 25)):\n    print(task.label())",
      "output": "Read\nPractice (25 min)",
      "practice": "Add an UrgentTask subclass that prefixes Urgent: to the normal label.",
      "unit": "03 · Data & Objects",
      "tags": [
        "classes",
        "inheritance",
        "overriding"
      ],
      "objectives": [
        "Initialize shared fields through super().",
        "Override a method while keeping the same interface."
      ],
      "steps": [
        "Store title on each Task instance.",
        "Have TimedTask call the parent initializer and store its extra field.",
        "Call label in a loop and observe the subclass's override."
      ],
      "pitfall": "Do not omit super().__init__(title) while the inherited label expects self.title.",
      "solution": "Define class UrgentTask(Task): with def label(self): return f'Urgent: {super().label()}'. UrgentTask('Review').label() returns 'Urgent: Review'."
    },
    {
      "id": "dataclasses",
      "title": "Data models with dataclasses",
      "level": "Intermediate",
      "explanation": "A dataclass generates methods such as __init__ based on declared fields. Type hints document intent, but Python does not enforce them automatically. __post_init__ is useful for validating fields after initialization.",
      "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Session:\n    subject: str\n    minutes: int\n\n    def __post_init__(self):\n        if not self.subject.strip() or self.minutes <= 0:\n            raise ValueError(\"Invalid session\")\n\nsession = Session(\"Python\", 45)\nprint(f\"{session.subject}: {session.minutes} minutes\")",
      "output": "Python: 45 minutes",
      "practice": "Add a date field using datetime.date and reject sessions dated in the future.",
      "unit": "03 · Data & Objects",
      "tags": [
        "dataclasses",
        "validation"
      ],
      "objectives": [
        "Declare a record-like object with annotated fields.",
        "Validate it after dataclass initialization."
      ],
      "steps": [
        "Define annotated subject and minutes fields.",
        "Set frozen=True to prevent normal reassignment.",
        "Check validity in __post_init__ before accepting the object."
      ],
      "pitfall": "Annotations alone allow invalid values. Add runtime validation for data arriving from input or files.",
      "solution": "Import date from datetime. Add day: date and, inside __post_init__, add if self.day > date.today(): raise ValueError('Date cannot be in the future'). Construct a valid object with Session('Python', 45, date.today())."
    },
    {
      "id": "generators",
      "title": "Generators & lazy iteration",
      "level": "Advanced",
      "explanation": "A generator pauses at yield and resumes when the caller asks for another value. It can avoid storing an entire transformed result in memory. Once consumed, create a new generator to start again.",
      "code": "def long_sessions(minutes, minimum):\n    for duration in minutes:\n        if duration >= minimum:\n            yield duration\n\nselected = long_sessions([15, 65, 40, 20], 30)\nprint(next(selected))\nprint(list(selected))",
      "output": "65\n[40]",
      "practice": "Print list(selected) a second time and explain why it is empty. Try sum with a fresh generator.",
      "unit": "04 · Advanced Python",
      "tags": [
        "generators",
        "iterators"
      ],
      "objectives": [
        "Explain how yield resumes.",
        "Recognize a partially consumed iterator."
      ],
      "steps": [
        "Call long_sessions without forcing a result list.",
        "Pull the first matching duration with next.",
        "Consume the remaining values with list."
      ],
      "pitfall": "A second list() of the same exhausted generator cannot recover previous results.",
      "solution": "The second list(selected) is []. sum(long_sessions([15, 65, 40, 20], 30)) gives 105 because it uses a fresh generator."
    },
    {
      "id": "debugging",
      "title": "Read tracebacks & debug logic",
      "level": "Advanced",
      "explanation": "A traceback shows call frames leading to the exception. Start from the exception at the bottom, then find the nearest relevant line in your code. For wrong results with no exception, reduce to a minimal input and inspect locals using breakpoint() in an interactive terminal.",
      "code": "import traceback\n\ndef session_total(values):\n    return sum(int(value) for value in values)\n\ntry:\n    session_total([\"25\", \"oops\"])\nexcept ValueError as error:\n    frames = traceback.extract_tb(error.__traceback__)\n    print(type(error).__name__)\n    print(any(frame.name == \"session_total\" for frame in frames))",
      "output": "ValueError\nTrue",
      "practice": "Find the bad value without discarding the cause. Raise a ValueError that mentions the invalid input and chains the original exception.",
      "unit": "04 · Advanced Python",
      "tags": [
        "debugging",
        "tracebacks",
        "exceptions"
      ],
      "objectives": [
        "Locate an offending frame from an exception traceback.",
        "Add useful error context without hiding the original cause."
      ],
      "steps": [
        "Start with the smallest input containing the malformed value.",
        "Inspect the exception type and caller frames.",
        "Move parsing into an explicit loop to associate errors with a value."
      ],
      "pitfall": "Remove breakpoint() after debugging; leaving it in a normal or automated run makes it stop unexpectedly.",
      "solution": "Loop over values and try total += int(value). In except ValueError as error, use raise ValueError(f'Invalid minutes: {value!r}') from error. For 'oops' the new error identifies the input and preserves the original."
    },
    {
      "id": "type-hints",
      "title": "Type hints & explicit contracts",
      "level": "Advanced",
      "explanation": "Type hints let readers and static checkers understand expected values; Python does not enforce them at runtime. Sequence[int] accepts list or tuple inputs without promising mutation support. Add runtime validation where untrusted or user-entered data crosses into the program.",
      "code": "from collections.abc import Sequence\n\ndef above_target(values: Sequence[int], target: int) -> list[int]:\n    return [value for value in values if value > target]\n\nprint(above_target((15, 30, 45), 25))",
      "output": "[30, 45]",
      "practice": "Write a version that accepts floats and includes values equal to the target. Test it with (20.5, 25.0, 31.0).",
      "unit": "04 · Advanced Python",
      "tags": [
        "type-hints",
        "collections",
        "validation"
      ],
      "objectives": [
        "Annotate a sequence input and a list return value.",
        "Explain the difference between documented types and runtime validation."
      ],
      "steps": [
        "Annotate values as a read-only-friendly Sequence of ints.",
        "Annotate the threshold and return type.",
        "Pass a tuple and observe that the function returns a new list."
      ],
      "pitfall": "Do not treat type hints as security checks. Parse and validate input even when parameters are annotated.",
      "solution": "Use def above_target(values: Sequence[float], target: float) -> list[float]: return [value for value in values if value >= target]. The given tuple with target 25.0 yields [25.0, 31.0]."
    },
    {
      "id": "unit-tests",
      "title": "Unit testing behavior",
      "level": "Advanced",
      "explanation": "Unit tests capture expectations for normal, boundary, and failure cases. Keep the tested function independent of files or input so tests are fast and deterministic. This runnable example keeps output deterministic by avoiding a timing-based test runner.",
      "code": "import unittest\n\ndef remaining(target, done):\n    if target < 0 or done < 0:\n        raise ValueError(\"Negative input\")\n    return max(0, target - done)\n\nchecks = unittest.TestCase()\nchecks.assertEqual(remaining(60, 45), 15)\nchecks.assertEqual(remaining(60, 90), 0)\nwith checks.assertRaises(ValueError):\n    remaining(60, -1)\nprint(\"3 checks passed\")",
      "output": "3 checks passed",
      "practice": "Move the checks into a unittest.TestCase subclass with three test_ methods. Run the suite with python -m unittest.",
      "unit": "04 · Advanced Python",
      "tags": [
        "testing",
        "unittest"
      ],
      "objectives": [
        "Test normal, boundary and invalid cases.",
        "Organize test methods for discovery."
      ],
      "steps": [
        "Check an ordinary positive remainder.",
        "Check that completed or exceeded work does not produce negative remaining minutes.",
        "Assert a specific exception for invalid input."
      ],
      "pitfall": "Name test files test_*.py and methods test_* so unittest discovery can find them.",
      "solution": "Define class TestRemaining(unittest.TestCase): with test_normal checking 15, test_over_goal checking 0, and test_negative using with self.assertRaises(ValueError): remaining(60, -1). Save it in test_remaining.py and run python -m unittest."
    }
  ],
  "project": {
    "title": "Study Log & Weekly Report CLI",
    "brief": "Build a Python tool that records study sessions to CSV and prints useful weekly totals.",
    "checklist": [
      "Use argparse with add, list, and report subcommands.",
      "Model a Session with dataclasses and validate subject, ISO date, and positive minutes.",
      "Persist sessions with the csv module and avoid crashing on an empty file or one invalid row.",
      "Allow the report to filter by week and summarize minutes by subject.",
      "Write unittest cases for validation, empty reports, grouping, and a CSV round trip."
    ],
    "stretch": "Add a configurable weekly target and a report format that can be exported to JSON."
  }
});
