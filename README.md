# Study Desk

[Open Study Desk](https://25a31a43i8.github.io/study-desk/)

A coding library and study planner with 107 lessons across C, C++, Java, Python, HTML, CSS, JavaScript, and SQL, plus one final project per track. Each lesson is tagged by unit and level and includes learning objectives, an explanation, a code example, a step-by-step walkthrough, expected output or visible result, a common mistake, and a practice question with a revealable answer. This is a bounded curriculum; it is not a complete language specification or an AI tutor.

## Read and practice

Open `index.html` in a browser with the other source files alongside it. Or serve this folder locally with `python -m http.server 8000` and visit `http://localhost:8000/`. No account, API key, package install, or internet connection is needed for the app itself. The separate standalone HTML is a portable review copy of this source.

1. Open a book, scroll through its chapters, or jump straight to a lesson from the table of contents. Each lesson has a direct link, and your reading position is saved in your browser.
2. Read the example, try the exercise in the appropriate language tool, and mark the lesson done.
3. Add the lesson to **My plan** or create your own task. Edit, complete, remove, or filter tasks.
4. Open **View final project** for the capstone and its checklist.
5. Reload to check local progress. Data is stored only in this browser and on this origin; private mode, file-URL rules, or cleared browser data may affect persistence. Switching from the standalone HTML to a hosted URL does not carry progress automatically.

## Check and change it

- `node --test test.cjs` checks the curriculum shape and the task/progress model.
- `node build-preview.cjs "Study Desk.html"` regenerates the single-file preview.
- Change a lesson in `tracks/` to practice a safe first edit. Add a practice question and verify it appears under **Your turn**.
- The app displays examples, but does not execute learner code. The C, C++, Java, Python, JavaScript, and SQL lesson outputs were checked with relevant runtimes or test fixtures. HTML/CSS lessons describe browser results.
