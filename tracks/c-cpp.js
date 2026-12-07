window.STUDY_TRACKS.push({
  "id": "c",
  "title": "C",
  "kind": "Language",
  "description": "Write portable C programs and learn how arrays, pointers, memory, and files work.",
  "lessons": [
    {
      "id": "c-main",
      "title": "Your first C program",
      "level": "Beginner",
      "explanation": "The preprocessor includes declarations from stdio.h. The operating system starts a hosted C program at main; return 0 reports success. A newline ends the output line.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    puts(\"Hello, C!\");\n    return 0;\n}\n",
      "output": "Hello, C!",
      "practice": "Change the greeting, then add a second puts call. Compile with warnings enabled.",
      "unit": "01 · Foundations",
      "objectives": [
        "Identify the roles of main and stdio.h.",
        "Separate compilation from execution."
      ],
      "steps": [
        "Save the code as hello.c.",
        "Compile with cc -std=c17 -Wall -Wextra hello.c -o hello.",
        "Run ./hello and compare its line with the expected output."
      ],
      "pitfall": "Use puts for a complete line; it appends a newline, so do not include one unless you want a blank line.",
      "solution": "Change the original argument to \"Namaste, C!\" and add puts(\"Ready to learn.\"); on the next line. Expect two lines."
    },
    {
      "id": "c-values",
      "title": "Variables and arithmetic",
      "level": "Beginner",
      "explanation": "An int stores whole numbers. Dividing two ints truncates the result toward zero. Convert one operand to double before dividing for a fractional answer. Match printf format specifiers to their argument types.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int points = 9;\n    int players = 4;\n    printf(\"%d %.2f\\n\", points / players, (double)points / players);\n    return 0;\n}\n",
      "output": "2 2.25",
      "practice": "Try points = 11. Predict both outputs before running.",
      "unit": "01 · Foundations",
      "objectives": [
        "Predict the result of integer division.",
        "Format a fractional result to two decimal places."
      ],
      "steps": [
        "Evaluate 9 / 4 using two ints.",
        "Cast points to double before the second division, forcing floating-point division.",
        "Match %d to the first result and %.2f to the second."
      ],
      "pitfall": "(double)(points / players) converts after truncation; put the cast on one operand instead.",
      "solution": "With points = 11 and players = 4, the line reads 2 2.75. The integer division discards the remainder 3."
    },
    {
      "id": "c-flow",
      "title": "Branches and loops",
      "level": "Beginner",
      "explanation": "A for loop repeats while its test is true. The remainder operator % can tell you whether an integer is even. Use braces to make the scope of a conditional clear.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 8; ++i) {\n        if (i % 2 == 0) {\n            sum += i;\n        }\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n",
      "output": "20",
      "practice": "Find the sum of odd numbers from 1 through 9.",
      "unit": "01 · Foundations",
      "objectives": [
        "Trace a loop boundary.",
        "Use modulo to select even or odd numbers."
      ],
      "steps": [
        "Set sum to 0 before entering the loop.",
        "Trace i from 1 to 8, updating only for 2, 4, 6 and 8.",
        "Check that the accumulated sum matches the output."
      ],
      "pitfall": "If the last endpoint is included, use <= rather than <; test the first and last loop values.",
      "solution": "Use i <= 9 and i % 2 != 0. The selected values are 1, 3, 5, 7 and 9; the sum is 25."
    },
    {
      "id": "c-functions",
      "title": "Function inputs and results",
      "level": "Beginner",
      "explanation": "A function takes typed arguments and returns a result of its declared type. C passes arguments by value; changing a parameter does not change the original variable.",
      "code": "#include <stdio.h>\n\nint square(int n) {\n    return n * n;\n}\n\nint main(void) {\n    int side = 5;\n    printf(\"%d\\n\", square(side));\n    return 0;\n}\n",
      "output": "25",
      "practice": "Write a function that takes length and width and returns their product.",
      "unit": "01 · Foundations",
      "objectives": [
        "Declare a function with parameter and return types.",
        "Distinguish the original variable from its value parameter."
      ],
      "steps": [
        "Put square above main so the compiler sees its declaration.",
        "Pass side to square and evaluate n * n with n initially 5.",
        "Print the returned result and leave side unchanged."
      ],
      "pitfall": "Use a bounded input range for this int implementation so multiplication cannot cause signed overflow.",
      "solution": "Define int area(int length, int width) { return length * width; } and call area(4, 6) to obtain 24."
    },
    {
      "id": "c-arrays",
      "title": "Arrays and strings",
      "level": "Beginner",
      "explanation": "C arrays start at index 0. Access only indices within the array. A C string is a character sequence terminated by a zero byte; strlen excludes that byte.",
      "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int values[] = {3, 4, 8};\n    const char name[] = \"C Lab\";\n    printf(\"%d %zu\\n\", values[2], strlen(name));\n    return 0;\n}\n",
      "output": "8 5",
      "practice": "Count the characters in a string containing spaces; compare strlen to sizeof for a local char array initialized from a string literal.",
      "unit": "02 · Data and memory",
      "objectives": [
        "Find a value by zero-based index.",
        "Distinguish string length from storage size."
      ],
      "steps": [
        "Identify the valid indices of values as 0, 1 and 2.",
        "Look up values[2], then count the five visible characters of C Lab.",
        "Print strlen with %zu because it returns size_t."
      ],
      "pitfall": "strlen needs a NUL-terminated string; do not pass an arbitrary character buffer containing no terminator.",
      "solution": "For char text[] = \"lab notes\", strlen(text) is 9 including the space, while sizeof text is 10 including the NUL byte."
    },
    {
      "id": "c-matrices",
      "title": "Two-dimensional arrays",
      "unit": "02 · Data and memory",
      "level": "Intermediate",
      "explanation": "A C matrix declared as int a[rows][columns] is an array of rows. For a fixed-width matrix, the compiler needs the column count to locate a row when passing it into a function. Nested loops are useful for visiting all cells.",
      "objectives": [
        "Index a rectangular matrix safely.",
        "Use the correct nested loop bound for each dimension."
      ],
      "steps": [
        "Declare two rows of three scores.",
        "Accumulate the scores row by row using r and c as separate indices.",
        "Replace the matrix with a non-square variant when testing your loop boundaries."
      ],
      "code": "#include <stdio.h>\n\nint main(void) {\n    int scores[2][3] = {{5, 2, 4}, {8, 1, 6}};\n    int sum = 0;\n    for (size_t r = 0; r < 2; ++r) {\n        for (size_t c = 0; c < 3; ++c) {\n            sum += scores[r][c];\n        }\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n",
      "output": "26",
      "practice": "Print the sum of each row on a separate line.",
      "pitfall": "Do not swap the limits: scores[0][3] is outside row 0 even though another row comes later.",
      "solution": "Move int sum = 0 inside the outer loop and print sum after each inner loop. The row totals are 11 and 15."
    },
    {
      "id": "c-pointers",
      "title": "Pointers and out parameters",
      "level": "Intermediate",
      "explanation": "The & operator obtains an address. A parameter declared int * receives an address, and * writes through it. The pointer must refer to a valid int for the duration of the call.",
      "code": "#include <stdio.h>\n\nvoid add_bonus(int *score) {\n    *score += 3;\n}\n\nint main(void) {\n    int score = 10;\n    add_bonus(&score);\n    printf(\"%d\\n\", score);\n    return 0;\n}\n",
      "output": "13",
      "practice": "Write a function that swaps two ints provided by address. Test it with two different values.",
      "unit": "02 · Data and memory",
      "objectives": [
        "Obtain the address of an initialized object.",
        "Write through a pointer parameter."
      ],
      "steps": [
        "Create score before taking its address.",
        "Pass &score into add_bonus.",
        "Follow *score inside the function back to the original variable before printing."
      ],
      "pitfall": "Do not dereference a null or uninitialized pointer; both pointer arguments to a swap must refer to real ints.",
      "solution": "Define void swap(int *a, int *b) { int temporary = *a; *a = *b; *b = temporary; }. With x = 2 and y = 7, swap(&x, &y) yields x = 7 and y = 2."
    },
    {
      "id": "c-records",
      "title": "Struct records",
      "level": "Intermediate",
      "explanation": "A struct groups fields into one record. Use . for a struct value and -> for a pointer to one. A const pointer target lets a function read fields without changing them through that pointer.",
      "code": "#include <stdio.h>\n\nstruct Item { const char *name; int quantity; };\n\nvoid show(const struct Item *item) {\n    printf(\"%s: %d\\n\", item->name, item->quantity);\n}\n\nint main(void) {\n    struct Item stock = {\"Notebook\", 3};\n    show(&stock);\n    return 0;\n}\n",
      "output": "Notebook: 3",
      "practice": "Add a price field in whole rupees and compute total stock value.",
      "unit": "02 · Data and memory",
      "objectives": [
        "Group related fields in a struct.",
        "Read fields through an arrow expression."
      ],
      "steps": [
        "Declare the fields for name and quantity.",
        "Initialize both fields in the local stock record.",
        "Pass its address and access both fields using item->field."
      ],
      "pitfall": "The example points to a string literal; keep the field const char * rather than trying to modify the literal.",
      "solution": "Add int price; to the struct and initialize stock as {\"Notebook\", 3, 25}. stock.quantity * stock.price yields 75 rupees."
    },
    {
      "id": "c-search",
      "title": "Linear search with a length parameter",
      "unit": "02 · Data and memory",
      "level": "Intermediate",
      "explanation": "A function parameter written as an array is adjusted to a pointer, so the function must receive the number of elements separately. Linear search compares elements in order and returns as soon as it finds the requested value. It takes O(n) comparisons in the worst case.",
      "objectives": [
        "Pass an array with its length.",
        "Represent an unsuccessful search without reading beyond the array."
      ],
      "steps": [
        "Calculate the element count in main while ids is still an array.",
        "Visit indices from 0 to count - 1 and return on a match.",
        "Return count as the not-found sentinel and handle it at the call site."
      ],
      "code": "#include <stdio.h>\n\nsize_t find_id(const int ids[], size_t count, int wanted) {\n    for (size_t i = 0; i < count; ++i) {\n        if (ids[i] == wanted) return i;\n    }\n    return count;\n}\n\nint main(void) {\n    int ids[] = {12, 8, 19, 25};\n    size_t count = sizeof ids / sizeof ids[0];\n    size_t index = find_id(ids, count, 19);\n    if (index != count) printf(\"Found at index %zu\\n\", index);\n    else puts(\"Not found\");\n    return 0;\n}\n",
      "output": "Found at index 2",
      "practice": "Search for 18, then change the array to contain two copies of 19. Which index is returned?",
      "pitfall": "Do not compute sizeof ids / sizeof ids[0] inside find_id; there ids is a pointer, not an array.",
      "solution": "The search for 18 prints Not found. For {12, 19, 19, 25}, the first match is at index 1."
    },
    {
      "id": "c-heap",
      "title": "Dynamic memory and ownership",
      "level": "Advanced",
      "explanation": "Use malloc when the buffer must be allocated at runtime. Check the returned pointer before using it, and free the allocation once when finished. For untrusted sizes, check that multiplying the element count by the element size cannot overflow.",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t count = 3;\n    int *scores = malloc(count * sizeof *scores);\n    if (scores == NULL) {\n        return 1;\n    }\n    for (size_t i = 0; i < count; ++i) {\n        scores[i] = (int)(i + 1) * 10;\n    }\n    printf(\"%d\\n\", scores[2]);\n    free(scores);\n    return 0;\n}\n",
      "output": "30",
      "practice": "Write a function that allocates a small array and fills it with a given value. Decide which function will free it.",
      "unit": "03 · Dynamic memory and I/O",
      "objectives": [
        "Calculate allocation size from the pointed-to type.",
        "Release memory through its owner."
      ],
      "steps": [
        "Allocate count elements using sizeof *scores.",
        "Return on allocation failure before touching the buffer.",
        "Write only indices 0 through count - 1, use the result, then free once."
      ],
      "pitfall": "Do not use a pointer or one of its aliases after free. For arbitrary count, reject count > SIZE_MAX / sizeof *scores before multiplying.",
      "solution": "An allocation function can allocate three ints with malloc(3 * sizeof *buffer), return NULL on failure, fill the three slots, and return buffer. The caller checks the result and owns the single free."
    },
    {
      "id": "c-files",
      "title": "Read and write a file stream",
      "level": "Advanced",
      "explanation": "FILE* represents a stream. tmpfile creates a temporary stream and removes its file when closed. Check for failure, then seek back before switching from writing to reading.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *file = tmpfile();\n    if (!file) return 1;\n    if (fputs(\"study log\\n\", file) == EOF || fseek(file, 0, SEEK_SET) != 0) {\n        fclose(file);\n        return 1;\n    }\n    char line[32];\n    if (!fgets(line, sizeof line, file)) {\n        fclose(file);\n        return 1;\n    }\n    fputs(line, stdout);\n    if (fclose(file) == EOF) return 1;\n    return 0;\n}\n",
      "output": "study log",
      "practice": "Write two short lines, then use a while loop with fgets to print them both.",
      "unit": "03 · Dynamic memory and I/O",
      "objectives": [
        "Check the return value of stream operations.",
        "Reposition a stream before reading what was written."
      ],
      "steps": [
        "Create the temporary stream and stop if it cannot be opened.",
        "Write a line, seek to offset zero, then check fgets.",
        "Print the line and close the stream even if an operation failed."
      ],
      "pitfall": "A failed fgets is not a line; use feof and ferror if you need to distinguish end of input from a read error.",
      "solution": "Use fputs(\"first\\nsecond\\n\", file), seek back, and then while (fgets(line, sizeof line, file)) { fputs(line, stdout); }. Check ferror(file) after the loop."
    },
    {
      "id": "c-input",
      "title": "Validate text input with strtol",
      "unit": "03 · Dynamic memory and I/O",
      "level": "Advanced",
      "explanation": "strtol reports where parsing stopped and signals numeric overflow with errno. Successful prefix parsing is not sufficient for input validation: ensure digits were consumed, reject unexpected suffixes, and check your application’s range before conversion.",
      "objectives": [
        "Distinguish a failed conversion from a valid zero.",
        "Check both range and trailing input."
      ],
      "steps": [
        "Set errno to zero before each call to strtol.",
        "Inspect the end pointer for no digits or trailing characters.",
        "Accept the result only when the value fits the application range of 0 through 100."
      ],
      "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nvoid check_score(const char *text) {\n    char *end;\n    errno = 0;\n    long score = strtol(text, &end, 10);\n    if (end == text || *end != '\\0' || errno == ERANGE ||\n        score < 0 || score > 100) {\n        puts(\"Invalid score\");\n        return;\n    }\n    printf(\"Score: %ld\\n\", score);\n}\n\nint main(void) {\n    check_score(\"72\");\n    check_score(\"24points\");\n    check_score(\"101\");\n    return 0;\n}\n",
      "output": "Score: 72\nInvalid score\nInvalid score",
      "practice": "Test zero, an empty string, a negative value, and a value too large to fit in long.",
      "pitfall": "strtol permits leading whitespace; if you read with fgets, strip the trailing newline before using this checker, and decide explicitly whether leading spaces are allowed.",
      "solution": "Use check_score(\"0\"), check_score(\"\"), check_score(\"-1\"), and check_score(\"999999999999999999999999999999999999999999\"). They print Score: 0 and then Invalid score three times."
    }
  ],
  "project": {
    "title": "Lab Inventory Tracker",
    "brief": "Build a terminal program that lists lab supplies and records quantities with a small text file as storage.",
    "checklist": [
      "Model each item with a struct and give every item a unique ID.",
      "Add commands to list, add and update items.",
      "Reject invalid IDs and negative quantities; use fgets plus checked numeric parsing.",
      "Save records to a text file and reload them on restart.",
      "Test empty inventory, duplicate IDs, and a malformed file."
    ],
    "stretch": "Grow the item array with realloc when full, using a temporary pointer so allocation failure does not lose the original buffer."
  }
});
window.STUDY_TRACKS.push({
  "id": "cpp",
  "title": "C++",
  "kind": "Language",
  "description": "Move from basic syntax to standard containers, classes, algorithms, and ownership with modern C++.",
  "lessons": [
    {
      "id": "cpp-first",
      "title": "Your first C++ program",
      "level": "Beginner",
      "explanation": "Include iostream to use std::cout. The << operator writes values to a stream. Qualifying names with std:: makes their origin clear.",
      "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, C++!\" << '\\n';\n}\n",
      "output": "Hello, C++!",
      "practice": "Print a second line and append an integer with <<.",
      "unit": "01 · Foundations",
      "objectives": [
        "Write to a standard output stream.",
        "Compile and run a standalone C++ file."
      ],
      "steps": [
        "Save the source as hello.cpp.",
        "Compile with c++ -std=c++17 -Wall -Wextra hello.cpp -o hello.",
        "Run ./hello and locate the line ended by the newline literal."
      ],
      "pitfall": "Use double quotes for strings and single quotes for a character such as the newline escape.",
      "solution": "Add std::cout << \"Lesson \" << 1 << '\\n'; after the first output; the second line reads Lesson 1."
    },
    {
      "id": "cpp-values",
      "title": "Types and decisions",
      "level": "Beginner",
      "explanation": "Use int for whole numbers and double for decimals. A Boolean comparison yields true or false and can drive an if statement. Integer division still truncates unless an operand is converted.",
      "code": "#include <iostream>\n\nint main() {\n    int score = 78;\n    if (score >= 60) {\n        std::cout << \"Passed\\n\";\n    } else {\n        std::cout << \"Try again\\n\";\n    }\n}\n",
      "output": "Passed",
      "practice": "Add a third result for scores at or above 90. Test the scores 59, 60, and 90.",
      "unit": "01 · Foundations",
      "objectives": [
        "Compare integer values with inclusive bounds.",
        "Order conditions from most specific to least specific."
      ],
      "steps": [
        "Initialize score to 78.",
        "Evaluate score >= 60 before picking one branch.",
        "Replace score with 59 and 60 and compare how the boundary behaves."
      ],
      "pitfall": "If the >=60 branch appears before the >=90 branch, a score of 90 never reaches the more specific branch.",
      "solution": "Use if (score >= 90) for \"Excellent\", else if (score >= 60) for \"Passed\", and else for \"Try again\". The three boundary examples are Try again, Passed, Excellent."
    },
    {
      "id": "cpp-streams",
      "title": "Parse a complete line with streams",
      "unit": "01 · Foundations",
      "level": "Beginner",
      "explanation": "getline reads spaces up to the newline. An istringstream then parses fields from that complete line. Check the extraction result before using the fields, and check for unintended trailing tokens when the input format is strict.",
      "objectives": [
        "Keep spaces when reading a line.",
        "Detect extraction failure and trailing tokens."
      ],
      "steps": [
        "Read one sample line into a std::string.",
        "Use the string as an input stream and extract a word plus an integer.",
        "Try to extract a third token to reject an unexpected suffix."
      ],
      "code": "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream source(\"Physics 45\\n\");\n    std::string line, subject, extra;\n    int minutes = 0;\n    std::getline(source, line);\n    std::istringstream fields(line);\n    if (!(fields >> subject >> minutes) || (fields >> extra) || minutes <= 0) {\n        std::cout << \"Invalid session\\n\";\n        return 0;\n    }\n    std::cout << subject << \": \" << minutes << \" min\\n\";\n}\n",
      "output": "Physics: 45 min",
      "practice": "Try a negative duration and the input C++ 30 extra.",
      "pitfall": "If you switch from operator>> on cin to getline, account for the newline the earlier extraction left in the stream.",
      "solution": "Substitute \"Physics -2\\n\" and \"C++ 30 extra\\n\" for the fixture. Both print Invalid session, for different reasons."
    },
    {
      "id": "cpp-collections",
      "title": "Vectors, strings, and range loops",
      "level": "Beginner",
      "explanation": "std::vector is a resizable container; push_back appends a value. std::string manages text storage. A range-for loop walks the elements without an index, and a const reference avoids copying strings.",
      "code": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> subjects{\"C++\", \"Databases\"};\n    subjects.push_back(\"Networks\");\n    for (const std::string& subject : subjects) {\n        std::cout << subject << '\\n';\n    }\n}\n",
      "output": "C++\nDatabases\nNetworks",
      "practice": "Add a fourth subject, then print the vector size.",
      "unit": "02 · Types and containers",
      "objectives": [
        "Append a string to a vector.",
        "Iterate without copying each string."
      ],
      "steps": [
        "Initialize the vector with two elements.",
        "Append Networks with push_back.",
        "Visit all elements with a const reference in source order."
      ],
      "pitfall": "Do not use a reference to a vector element after a push_back that may have reallocated the vector.",
      "solution": "Use subjects.push_back(\"Algorithms\"); before the loop, then std::cout << subjects.size() << '\\n'; after it. The size is 4."
    },
    {
      "id": "cpp-references",
      "title": "Functions and references",
      "level": "Intermediate",
      "explanation": "A reference aliases an existing object. A non-const reference permits changes to the caller’s variable. Prefer passing simple small values by value unless the caller needs to observe a change.",
      "code": "#include <iostream>\n\nvoid award(int& points, int bonus) {\n    points += bonus;\n}\n\nint main() {\n    int points = 5;\n    award(points, 4);\n    std::cout << points << '\\n';\n}\n",
      "output": "9",
      "practice": "Write a function that doubles an int by reference, then return a computed value from a separate function that does not change the caller.",
      "unit": "02 · Types and containers",
      "objectives": [
        "Distinguish reference and value parameters.",
        "Update a caller variable intentionally."
      ],
      "steps": [
        "Create the local points object.",
        "Pass points and a separate bonus to award.",
        "Trace points inside and outside the function to the same integer."
      ],
      "pitfall": "An int& cannot bind to a temporary like 5; choose a value parameter if the caller need not observe an update.",
      "solution": "void twice(int& n) { n *= 2; } changes the original. int doubled(int n) { return n * 2; } produces a value without changing the original."
    },
    {
      "id": "cpp-types",
      "title": "Classes and invariants",
      "level": "Intermediate",
      "explanation": "A class bundles state and behavior. Private members prevent other code from writing the internal count directly. Use a const member function to declare a read-only operation.",
      "code": "#include <iostream>\n\nclass Counter {\n    int total_ = 0;\npublic:\n    void add() { ++total_; }\n    int value() const { return total_; }\n};\n\nint main() {\n    Counter count;\n    count.add();\n    count.add();\n    std::cout << count.value() << '\\n';\n}\n",
      "output": "2",
      "practice": "Add a method that decrements the counter only when it is above zero.",
      "unit": "02 · Types and containers",
      "objectives": [
        "Protect a class invariant with private state.",
        "Expose read-only behavior using a const member function."
      ],
      "steps": [
        "Set the default internal count to zero.",
        "Increment twice using the public add method.",
        "Read the count through value(), which is callable on a const Counter."
      ],
      "pitfall": "Avoid making total_ public: external writes could bypass the rules you enforce in add or remove.",
      "solution": "Add void remove() { if (total_ > 0) --total_; } to the public section. Calling it on a fresh counter leaves the value at zero."
    },
    {
      "id": "cpp-algorithms",
      "title": "Algorithms and lambdas",
      "level": "Intermediate",
      "explanation": "Algorithms work on iterator ranges, where the end iterator refers to a position after the last element. A lambda is an unnamed callable. Here sort uses its comparison to put larger values first.",
      "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> scores{4, 2, 9};\n    std::sort(scores.begin(), scores.end(), [](int a, int b) {\n        return a > b;\n    });\n    std::cout << scores.front() << ',' << scores.back() << '\\n';\n}\n",
      "output": "9,2",
      "practice": "Sort a vector of words by length. Decide how to break ties.",
      "unit": "03 · Algorithms and safety",
      "objectives": [
        "Supply a strict sorting comparison.",
        "Use begin and end to cover a complete container."
      ],
      "steps": [
        "Create a vector of three integers.",
        "Sort using a > b to rank greater values first.",
        "Use front and back only after confirming the example vector is nonempty."
      ],
      "pitfall": "Never use >= as a sort comparison: comparing a value with itself must return false.",
      "solution": "Use [](const auto& a, const auto& b) { return a.size() != b.size() ? a.size() < b.size() : a < b; }. This sorts shortest first and breaks ties alphabetically."
    },
    {
      "id": "cpp-maps",
      "title": "Maps and counted categories",
      "level": "Intermediate",
      "explanation": "A map associates unique keys with values, iterating in key order. For an int value, using [] on a missing key adds it with value 0. Use find instead when looking for a key without changing the map.",
      "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> counts;\n    for (const char* topic : {\"c++\", \"sql\", \"c++\"}) {\n        ++counts[topic];\n    }\n    for (const auto& [topic, count] : counts) {\n        std::cout << topic << \": \" << count << '\\n';\n    }\n}\n",
      "output": "c++: 2\nsql: 1",
      "practice": "Add a few new topics and use find to check whether a topic was counted without inserting it.",
      "unit": "03 · Algorithms and safety",
      "objectives": [
        "Count repeated inputs with a map.",
        "Look up an absent key without inserting it."
      ],
      "steps": [
        "Start with an empty map whose keys are strings.",
        "Increment counts for c++, sql and c++ again.",
        "Iterate key-value pairs in key order using a structured binding."
      ],
      "pitfall": "Use find when reading; operator[] on a non-const map can insert a new entry.",
      "solution": "Add \"os\" twice to the input list; its count becomes 2. Use counts.find(\"math\") == counts.end() to check that math was not counted."
    },
    {
      "id": "cpp-search",
      "title": "Search a sorted vector",
      "unit": "03 · Algorithms and safety",
      "level": "Intermediate",
      "explanation": "std::lower_bound finds the first element that is not less than the search value. With a sorted vector, locating that boundary requires logarithmically many comparisons. The iterator is only an exact match when it is not end and the value equals the target.",
      "objectives": [
        "Distinguish an insertion position from an exact match.",
        "Check an iterator before dereferencing it."
      ],
      "steps": [
        "Start with a vector in ascending order.",
        "Calculate the boundary with lower_bound.",
        "Check the end iterator and compare its value before declaring a match."
      ],
      "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    const std::vector<int> ids{4, 8, 12, 17};\n    for (int needle : {12, 13, 99}) {\n        const auto pos = std::lower_bound(ids.begin(), ids.end(), needle);\n        if (pos != ids.end() && *pos == needle)\n            std::cout << \"Found at index \" << pos - ids.begin() << '\\n';\n        else\n            std::cout << \"Not found\\n\";\n    }\n}\n",
      "output": "Found at index 2\nNot found\nNot found",
      "practice": "Add a duplicate 12, keeping the vector sorted, then test whether the first or last copy is reported.",
      "pitfall": "Do not call lower_bound on an unsorted vector with the default comparator; sort first or choose linear search.",
      "solution": "Changing the vector to {4, 8, 12, 12, 17} still reports index 2 for 12. The boundary starts at the first copy."
    },
    {
      "id": "cpp-raii",
      "title": "Ownership and RAII",
      "level": "Advanced",
      "explanation": "Resource acquisition is initialization (RAII) ties a resource to an object lifetime. A unique_ptr owns one allocation and destroys it automatically. Move transfers ownership and leaves this moved-from unique_ptr empty.",
      "code": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto original = std::make_unique<int>(42);\n    auto owner = std::move(original);\n    std::cout << *owner << ' ' << std::boolalpha << (original == nullptr) << '\\n';\n}\n",
      "output": "42 true",
      "practice": "Change this example to own a struct. Explain when a regular local variable would be simpler.",
      "unit": "04 · Ownership and design",
      "objectives": [
        "Describe RAII in terms of object lifetime.",
        "Transfer ownership without copying an allocation."
      ],
      "steps": [
        "Construct an int in a unique_ptr.",
        "Move that pointer to owner.",
        "Dereference owner, then verify the original pointer is null."
      ],
      "pitfall": "Do not dereference a moved-from unique_ptr. Prefer ordinary local variables until dynamic lifetime is actually needed.",
      "solution": "Define struct Result { int value; }; then use std::make_unique<Result>(Result{42}) and print owner->value after the move. If ownership never escapes a scope, Result result{42}; is simpler."
    },
    {
      "id": "cpp-templates",
      "title": "Function templates",
      "level": "Advanced",
      "explanation": "A function template defines a family of functions. The compiler can deduce T from the arguments, but the operations used by the function must be valid for that type.",
      "code": "#include <iostream>\n\ntemplate <class T>\nT larger(T a, T b) {\n    return a < b ? b : a;\n}\n\nint main() {\n    std::cout << larger(5, 8) << ' ' << larger(3.5, 1.25) << '\\n';\n}\n",
      "output": "8 3.5",
      "practice": "Write a smaller function template. Test an int case, a double case, and a std::string case.",
      "unit": "04 · Ownership and design",
      "objectives": [
        "Recognize which type is deduced for each call.",
        "Identify the comparison a template requires."
      ],
      "steps": [
        "Inspect the template parameter T.",
        "Deduce int for the first call and double for the second.",
        "Evaluate a < b and return the selected value."
      ],
      "pitfall": "larger(2, 3.5) cannot deduce a single T without guidance; use larger<double>(2, 3.5) when conversion is intentional.",
      "solution": "Use template <class T> T smaller(T a, T b) { return b < a ? b : a; }. For 5 and 8 expect 5; for 1.25 and 3.5 expect 1.25; compare std::string values \"cat\" and \"bat\" to get bat."
    },
    {
      "id": "cpp-composition",
      "title": "Prefer composition for a study journal",
      "unit": "04 · Ownership and design",
      "level": "Advanced",
      "explanation": "Composition models a has-a relationship: a Journal owns its Session records. A public method establishes what can enter the collection. Keep aggregation separate from insertion so the total can be calculated and tested independently.",
      "objectives": [
        "Model ownership using a vector member.",
        "Enforce an insertion rule without exposing that vector."
      ],
      "steps": [
        "Represent a session with a title and a duration.",
        "Add a guarded method that accepts only positive durations.",
        "Read the total through a const method and verify that an invalid insertion does not change it."
      ],
      "code": "#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Session {\n    std::string subject;\n    int minutes;\n};\n\nclass Journal {\n    std::vector<Session> sessions_;\npublic:\n    bool add(const Session& entry) {\n        if (entry.minutes <= 0) return false;\n        sessions_.push_back(entry);\n        return true;\n    }\n\n    long long total() const {\n        long long minutes = 0;\n        for (const auto& entry : sessions_) minutes += entry.minutes;\n        return minutes;\n    }\n};\n\nint main() {\n    Journal journal;\n    journal.add({\"C++\", 30});\n    journal.add({\"Databases\", 45});\n    std::cout << std::boolalpha << journal.add({\"C++\", 0}) << '\\n';\n    std::cout << journal.total() << '\\n';\n}\n",
      "output": "false\n75",
      "practice": "Add a const method that totals only one subject and test it with C++.",
      "pitfall": "Do not return a writable reference to sessions_; a caller could bypass the duration validation.",
      "solution": "Add long long total_for(const std::string& subject) const, start result at zero, and sum entry.minutes only when entry.subject == subject. Calling it with \"C++\" for the example journal returns 30."
    }
  ],
  "project": {
    "title": "Study Session Journal",
    "brief": "Build a command-line journal that adds study sessions, tracks total minutes by subject, and stores them between runs.",
    "checklist": [
      "Represent each session with subject, duration and date fields.",
      "Parse and validate dates and positive durations; show actionable errors.",
      "Let the user list sessions and filter by subject.",
      "Use a map for per-subject minute totals and a vector for ordered sessions.",
      "Write the journal through a standard file stream and test loading empty, valid and malformed records."
    ],
    "stretch": "Add optional weekly reports, sorted by time spent, and test the report using deterministic fixture data."
  }
});
