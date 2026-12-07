window.STUDY_TRACKS.push({
  "id": "html",
  "title": "HTML",
  "kind": "html",
  "description": "Give a web page a meaningful structure with headings, links, accessible media, tables and forms.",
  "lessons": [
    {
      "id": "document",
      "title": "Your first HTML document",
      "level": "Beginner",
      "explanation": "HTML describes what the content is. Start with the HTML5 doctype so the browser uses standards mode. The head holds page information; the body holds the visible content. The lang attribute helps assistive technology pronounce text.",
      "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Study Notes</title>\n  </head>\n  <body>\n    <h1>Study Notes</h1>\n    <p>One idea per page.</p>\n  </body>\n</html>",
      "output": "The browser tab says Study Notes. The page shows a heading and one paragraph, with no head metadata in the visible content.",
      "practice": "Save this as index.html and open it in a browser. Change the title only. Explain why the tab changes but the page heading does not.",
      "unit": "01 · Page foundations",
      "tags": [
        "document",
        "metadata"
      ],
      "objectives": [
        "Separate browser metadata from visible content.",
        "Explain the role of doctype, language, character encoding, and viewport."
      ],
      "steps": [
        "Start the file with <!doctype html>, then wrap the document in <html lang=\"en\">.",
        "Put charset, viewport, and title inside <head>.",
        "Put the heading and paragraph inside <body>; save the file as index.html and refresh."
      ],
      "pitfall": "Do not use <title> as a visible title. Keep <title> in the head and <h1> in the body.",
      "solution": "<head><meta charset=\"utf-8\"><title>Week 1 Review</title></head>\n<body><h1>Study Notes</h1><p>One idea per page.</p></body>\n<!-- Only the tab title changes to Week 1 Review. -->"
    },
    {
      "id": "text",
      "title": "Headings, paragraphs and lists",
      "level": "Beginner",
      "explanation": "Pick heading levels by document hierarchy, not size. An ordered list communicates sequence; an unordered list does not. Use strong for importance and em for emphasis. CSS can change appearance without losing those meanings.",
      "code": "<h1>Revision Plan</h1>\n<h2>Before the test</h2>\n<ol>\n  <li>Review <strong>arrays</strong>.</li>\n  <li>Write one example <em>without notes</em>.</li>\n</ol>\n<h2>Bring</h2>\n<ul>\n  <li>Notebook</li>\n  <li>Pen</li>\n</ul>",
      "output": "Two numbered steps and two bulleted items appear under separate headings. The browser usually emphasizes strong in bold and em in italics.",
      "practice": "Add a third step. Replace the Bring bullets with an ordered list and decide which version communicates the intended meaning.",
      "unit": "01 · Page foundations",
      "tags": [
        "headings",
        "lists"
      ],
      "objectives": [
        "Create a clear hierarchy using headings.",
        "Choose ordered and unordered lists based on meaning."
      ],
      "steps": [
        "Write <h1> once for the main page topic, then use <h2> for major subsections.",
        "Wrap sequence-dependent instructions in <ol> and put each instruction in an <li>.",
        "Wrap a list of items without ranked order in <ul>; use <strong> only for importance."
      ],
      "pitfall": "Do not skip heading levels to get a smaller font. Keep the structure and adjust size in CSS.",
      "solution": "<ol>\n  <li>Review <strong>arrays</strong>.</li>\n  <li>Write one example <em>without notes</em>.</li>\n  <li>Compare your answer with the notes.</li>\n</ol>\n<ul><li>Notebook</li><li>Pen</li></ul>"
    },
    {
      "id": "entities",
      "title": "Show literal characters and code",
      "level": "Beginner",
      "unit": "01 · Page foundations",
      "tags": [
        "syntax",
        "code"
      ],
      "explanation": "Browsers interpret < and & as possible markup. Escape angle brackets when teaching HTML inside an HTML page, and write &amp; for a literal ampersand. Inline code identifies source code; wrapping it in pre preserves line breaks and spaces.",
      "code": "<p>Use <code>&lt;h1&gt;</code> for your main heading.</p>\n<pre><code>&lt;h1&gt;Notes &amp; Practice&lt;/h1&gt;\n&lt;p&gt;Read the first chapter.&lt;/p&gt;</code></pre>",
      "output": "A sentence shows the literal text <h1>. Below it, two lines of source appear instead of turning into an actual heading and paragraph.",
      "practice": "Show the literal code <a href=\"#lesson\">Lesson & practice</a> inside a pre and code block.",
      "objectives": [
        "Tell literal source text apart from active markup.",
        "Escape reserved characters and preserve indentation."
      ],
      "steps": [
        "Create a <pre><code> block for the example.",
        "Replace the example source's angle brackets with &lt; and &gt;, and its ampersand with &amp;.",
        "Save and confirm the browser prints an anchor tag without creating a link."
      ],
      "pitfall": "Use exactly one level of escaping. Writing &amp;lt; displays the text &lt;, not the less-than sign.",
      "solution": "<pre><code>&lt;a href=\"#lesson\"&gt;Lesson &amp; practice&lt;/a&gt;</code></pre>"
    },
    {
      "id": "links",
      "title": "Links and page navigation",
      "level": "Beginner",
      "explanation": "An anchor with href navigates. A hash link jumps to an element with the matching id, which should be unique. A relative link is resolved from the current page's URL. Use descriptive link text so the destination is understandable on its own.",
      "code": "<nav aria-label=\"Page sections\">\n  <a href=\"#resources\">Study resources</a>\n</nav>\n<h1>Course Home</h1>\n<section id=\"resources\">\n  <h2>Resources</h2>\n  <a href=\"./notes.html\">Open revision notes</a>\n</section>",
      "output": "Study resources changes the URL fragment to #resources and targets that section. Open revision notes navigates to a sibling page if notes.html exists.",
      "practice": "Create notes.html in the same folder and add a link back to index.html. Temporarily change the target id and observe what breaks.",
      "unit": "01 · Page foundations",
      "tags": [
        "links",
        "navigation"
      ],
      "objectives": [
        "Distinguish same-page fragments from relative document links.",
        "Write link text that tells a reader where it goes."
      ],
      "steps": [
        "Use <a href=\"#resources\"> for the in-page link.",
        "Give the destination id=\"resources\" exactly once.",
        "Create notes.html beside index.html and point a second anchor at ./notes.html."
      ],
      "pitfall": "A fragment jumps only when its text matches an existing id exactly. Check capitalization and avoid duplicate ids.",
      "solution": "<!-- index.html -->\n<a href=\"#resources\">Study resources</a>\n<section id=\"resources\"><a href=\"./notes.html\">Open revision notes</a></section>\n<!-- notes.html -->\n<h1>Revision Notes</h1><a href=\"./index.html\">Return to course home</a>"
    },
    {
      "id": "media",
      "title": "Images and useful alternative text",
      "level": "Beginner",
      "explanation": "Write alt text that replaces the information an image conveys, not a filename or 'image of'. Use alt=\"\" on decorative images. Set width and height to reserve space while an image loads. A figure groups self-contained content with a visible caption.",
      "code": "<figure>\n  <img\n    src=\"./schedule.png\"\n    width=\"640\" height=\"360\"\n    alt=\"Monday: HTML at 9, CSS at 11.\">\n  <figcaption>Monday's revision schedule</figcaption>\n</figure>",
      "output": "With a schedule.png file in place, the browser displays the graphic and caption. If the file is missing, the alternative text still conveys the schedule.",
      "practice": "Use your own local image. Rename the file temporarily to check whether the alt text alone gives readers the essential information.",
      "unit": "02 · Meaning and media",
      "tags": [
        "images",
        "accessibility"
      ],
      "objectives": [
        "Distinguish replacement text from a visible caption.",
        "Reserve image space with intrinsic dimensions."
      ],
      "steps": [
        "Place <img> inside <figure>, followed by <figcaption>.",
        "Point src at an image in the same folder and set its actual width and height.",
        "Write alt text that makes sense when the image cannot be seen, then test it by temporarily breaking src."
      ],
      "pitfall": "Do not use the filename as alt text. Describe essential information or use empty alt only for decorative media.",
      "solution": "<figure>\n  <img src=\"./campus-map.png\" width=\"640\" height=\"360\"\n       alt=\"The library is next to the north gate.\">\n  <figcaption>Finding the campus library</figcaption>\n</figure>"
    },
    {
      "id": "responsive-images",
      "title": "Responsive source selection",
      "level": "Intermediate",
      "unit": "02 · Meaning and media",
      "tags": [
        "images",
        "responsive"
      ],
      "explanation": "Picture lets the browser pick a different image based on a media condition while keeping one img fallback and one alternative text. Use this for art direction: a wide composition on large screens and a tighter crop on small screens. Use sizes and srcset for different resolutions of the same composition.",
      "code": "<picture>\n  <source media=\"(min-width: 48rem)\" srcset=\"./desk-wide.jpg\">\n  <img src=\"./desk-close.jpg\" width=\"640\" height=\"360\"\n       alt=\"A marked-up notebook beside a laptop.\">\n</picture>",
      "output": "With both local files present, the wide crop is selected from 48rem up and the close crop below it. If a file is missing, the image retains one descriptive alt text.",
      "practice": "Use a wide and a close crop of your own image. Check the element's currentSrc at 390px and 1024px, then make it scale with its container.",
      "objectives": [
        "Choose art direction with picture and a media query.",
        "Verify which source the browser actually selected."
      ],
      "steps": [
        "Save two image crops beside index.html with matching aspect ratios.",
        "Put the wide source before the fallback img inside picture. Add a single alt to img.",
        "Resize the page, inspect currentSrc and add CSS to cap the display width."
      ],
      "pitfall": "Do not omit the img fallback or put alt on source. The img supplies the accessibility label and fallback.",
      "solution": "<picture>\n  <source media=\"(min-width: 48rem)\" srcset=\"./project-wide.jpg\">\n  <img class=\"responsive-photo\" src=\"./project-close.jpg\" width=\"640\"\n       height=\"360\" alt=\"Three tasks marked complete.\">\n</picture>\n<style>.responsive-photo { max-width: 100%; height: auto; }</style>"
    },
    {
      "id": "semantics",
      "title": "Landmarks and meaningful structure",
      "level": "Intermediate",
      "explanation": "Use header for introductory content, nav for primary navigation, main for the unique content of the page, and footer for closing information. An article can stand on its own; a section groups related content, usually under a heading. Landmarks let assistive technology jump between areas.",
      "code": "<header><a href=\"./index.html\">Study Club</a></header>\n<nav aria-label=\"Primary\"><a href=\"#lessons\">Lessons</a></nav>\n<main id=\"lessons\">\n  <h1>Latest lessons</h1>\n  <article>\n    <h2>Understanding selectors</h2>\n    <p>Learn how CSS targets elements.</p>\n  </article>\n</main>\n<footer><small>Study Club</small></footer>",
      "output": "The page shows a header link, navigation, one lesson, and a footer in source order. Browser accessibility tools expose landmarks even without styling.",
      "practice": "Inspect the accessibility tree. Replace main with div and compare the landmarks, then restore the semantic element.",
      "unit": "02 · Meaning and media",
      "tags": [
        "landmarks",
        "semantics"
      ],
      "objectives": [
        "Identify the main navigation and content landmarks.",
        "Decide when content should be an article or a section."
      ],
      "steps": [
        "Add a header with the club identity and a <nav> for major links.",
        "Add exactly one visible <main> for the unique content, with one primary heading.",
        "Wrap a stand-alone lesson in <article> and put closing information in <footer>."
      ],
      "pitfall": "Do not create a second visible main for a sidebar. Keep it inside main as an aside, or as a separate complementary region.",
      "solution": "<main id=\"lessons\">\n  <h1>Latest lessons</h1>\n  <article><h2>Understanding selectors</h2><p>Learn CSS.</p></article>\n</main>\n<!-- A div with the same id is still a jump target but loses the main landmark. -->"
    },
    {
      "id": "tables",
      "title": "Accessible data tables",
      "level": "Intermediate",
      "explanation": "Use a table for related row-and-column values, not for layout. A caption introduces the dataset. Header cells with scope=\"col\" or scope=\"row\" tell assistive technology which labels describe each data cell.",
      "code": "<table>\n  <caption>Practice minutes this week</caption>\n  <thead>\n    <tr><th scope=\"col\">Topic</th><th scope=\"col\">Minutes</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">HTML</th><td>45</td></tr>\n    <tr><th scope=\"row\">CSS</th><td>60</td></tr>\n  </tbody>\n</table>",
      "output": "The browser displays a two-column table with a caption and two rows. Each number is associated with its topic and the Minutes heading.",
      "practice": "Add JavaScript with 30 minutes. Check that the new topic is a row header rather than a plain data cell.",
      "unit": "02 · Meaning and media",
      "tags": [
        "tables",
        "accessibility"
      ],
      "objectives": [
        "Associate data with row and column headers.",
        "Give a data table a concise caption."
      ],
      "steps": [
        "State what the values represent with <caption>.",
        "Place the heading row in <thead> and use <th scope=\"col\"> for each column label.",
        "Put each record in <tbody>; use <th scope=\"row\"> for the topic and <td> for its minutes."
      ],
      "pitfall": "Do not use blank cells or a table to line up cards. Keep this table for related values and use CSS for layout.",
      "solution": "<tbody>\n  <tr><th scope=\"row\">HTML</th><td>45</td></tr>\n  <tr><th scope=\"row\">CSS</th><td>60</td></tr>\n  <tr><th scope=\"row\">JavaScript</th><td>30</td></tr>\n</tbody>"
    },
    {
      "id": "structured-text",
      "title": "Dates and meaningful inline text",
      "level": "Intermediate",
      "unit": "02 · Meaning and media",
      "tags": [
        "semantics",
        "dates"
      ],
      "explanation": "The time element pairs readable dates or times with a machine-readable datetime. A list of schedule entries can be read as ordinary prose while preserving date data. Use an ISO date with YYYY-MM-DD for a date without a time.",
      "code": "<h2>Study schedule</h2>\n<ul>\n  <li>HTML review: <time datetime=\"2026-12-14\">Monday, 14 December</time></li>\n  <li>Practice sprint: <time datetime=\"2026-12-16T14:30+05:30\">Wednesday at 2:30 pm IST</time></li>\n</ul>",
      "output": "The visible schedule uses human-friendly wording. Inspecting the time elements reveals exact values, including the offset on the timed entry.",
      "practice": "Add a CSS review on 17 December 2026 and a practice session at 9:15 am IST on 18 December. Supply valid datetime values for both.",
      "objectives": [
        "Shape readable dates with a machine-readable datetime.",
        "Distinguish a calendar date from a time with an offset."
      ],
      "steps": [
        "Add an unordered list with one list item for each event.",
        "Wrap the display date inside time and supply YYYY-MM-DD for date-only entries.",
        "For a timed event, add T, the 24-hour time, and the +05:30 offset inside datetime."
      ],
      "pitfall": "Do not place a localized string such as '17/12/26' in datetime. Use an unambiguous machine-readable value.",
      "solution": "<li>CSS review: <time datetime=\"2026-12-17\">Thursday, 17 December</time></li>\n<li>Practice session: <time datetime=\"2026-12-18T09:15+05:30\">Friday, 9:15 am IST</time></li>"
    },
    {
      "id": "forms",
      "title": "Forms and native validation",
      "level": "Intermediate",
      "explanation": "Match each label's for value to its input's id. The name becomes the field key when the form submits. The browser checks required fields and basic input types before submitting. Native validation improves feedback but does not replace validation on a server.",
      "code": "<form method=\"get\">\n  <label for=\"contact\">Sample email</label>\n  <input id=\"contact\" name=\"contact\" type=\"email\"\n         placeholder=\"demo@example.com\" required>\n  <button type=\"submit\">Try validation</button>\n</form>",
      "output": "Clicking the label focuses the input. Empty or malformed values are blocked. With a valid dummy address, GET submits to the same page and places contact in its query string.",
      "practice": "Test an empty field, 'hello', and demo@example.com. Use dummy data only. Add an optional topic field with a separate, visible label.",
      "unit": "03 · Forms and input",
      "tags": [
        "forms",
        "validation"
      ],
      "objectives": [
        "Connect a form control with its visible label.",
        "Distinguish browser validation from server-side checking."
      ],
      "steps": [
        "Create a form and add a label whose for value matches the input id.",
        "Give the email input a name, type=\"email\", and required.",
        "Submit an empty value, a malformed value, and a valid dummy value to compare the browser feedback."
      ],
      "pitfall": "An id does not send the value; a name does. Do not put passwords or sensitive data in a GET query.",
      "solution": "<form method=\"get\">\n  <label for=\"contact\">Sample email</label>\n  <input id=\"contact\" name=\"contact\" type=\"email\" required>\n  <label for=\"topic\">Topic (optional)</label>\n  <input id=\"topic\" name=\"topic\">\n  <button type=\"submit\">Try validation</button>\n</form>"
    },
    {
      "id": "form-groups",
      "title": "Groups, instructions and button types",
      "level": "Advanced",
      "explanation": "Fieldset and legend give a group of inputs a common question. Radio buttons with the same name represent one choice; each still needs its own label. aria-describedby associates additional instructions with a control. Be explicit about button type, since an omitted type inside a form typically submits it.",
      "code": "<form>\n  <fieldset aria-describedby=\"session-help\">\n    <legend>Preferred study session</legend>\n    <p id=\"session-help\">Choose one slot.</p>\n    <label><input type=\"radio\" name=\"slot\" value=\"am\" required> Morning</label>\n    <label><input type=\"radio\" name=\"slot\" value=\"pm\"> Afternoon</label>\n  </fieldset>\n  <button type=\"submit\">Save selection</button>\n  <button type=\"reset\">Clear form</button>\n</form>",
      "output": "You can select only one slot. Submitting without a slot is blocked. Clear form returns the radio group to its unchecked initial state.",
      "practice": "Add an Evening option with a distinct value. Use Tab and arrow keys to select it, then check that Reset restores the initial state.",
      "unit": "03 · Forms and input",
      "tags": [
        "forms",
        "keyboard"
      ],
      "objectives": [
        "Group related radio inputs under a named question.",
        "Make button behavior and supplemental instructions explicit."
      ],
      "steps": [
        "Wrap the radio controls in fieldset and write the shared question in legend.",
        "Give every radio the same name, a distinct value, and a visible label.",
        "Connect the optional helper text using aria-describedby and test choosing and resetting with the keyboard."
      ],
      "pitfall": "Different names create independent radio groups. Keep the same name for all choices to allow one selection.",
      "solution": "<fieldset aria-describedby=\"session-help\">\n  <legend>Preferred study session</legend>\n  <p id=\"session-help\">Choose one slot.</p>\n  <label><input type=\"radio\" name=\"slot\" value=\"am\" required> Morning</label>\n  <label><input type=\"radio\" name=\"slot\" value=\"pm\"> Afternoon</label>\n  <label><input type=\"radio\" name=\"slot\" value=\"eve\"> Evening</label>\n</fieldset>"
    },
    {
      "id": "select-textarea",
      "title": "Choose a topic and collect a message",
      "level": "Intermediate",
      "unit": "03 · Forms and input",
      "tags": [
        "forms",
        "select",
        "textarea"
      ],
      "explanation": "Select works well for a short controlled list of choices, and textarea captures multiple lines. A select's name is submitted with the selected option's value. A required select can start with an empty prompt option so the user must make a real choice.",
      "code": "<form>\n  <label for=\"topic\">Topic</label>\n  <select id=\"topic\" name=\"topic\" required>\n    <option value=\"\">Choose a topic</option>\n    <option value=\"html\">HTML</option>\n    <option value=\"css\">CSS</option>\n  </select>\n  <label for=\"question\">Question</label>\n  <textarea id=\"question\" name=\"question\" rows=\"4\" maxlength=\"240\" required></textarea>\n  <button type=\"submit\">Try sample form</button>\n</form>",
      "output": "The dropdown starts at a prompt and offers two topics. The question accepts multiple lines, and the browser requires both a real selection and a nonempty question.",
      "practice": "Add a JavaScript choice. Make the question optional, but keep the 240-character limit and label it accordingly.",
      "objectives": [
        "Choose suitable controls for fixed choices and multiline text.",
        "Set names, option values, and purposeful validation constraints."
      ],
      "steps": [
        "Create the labels and match each for attribute to a distinct control id.",
        "Add the empty prompt followed by explicit option values. Mark the select required.",
        "Add a textarea with name, rows, and maxlength. Test submitting with dummy content only."
      ],
      "pitfall": "A placeholder or an option prompt is not a label. Keep real labels visible and do not put a value attribute on textarea for its default text.",
      "solution": "<label for=\"topic\">Topic</label>\n<select id=\"topic\" name=\"topic\" required>\n  <option value=\"\">Choose a topic</option><option value=\"html\">HTML</option>\n  <option value=\"css\">CSS</option><option value=\"js\">JavaScript</option>\n</select>\n<label for=\"question\">Question (optional)</label>\n<textarea id=\"question\" name=\"question\" rows=\"4\" maxlength=\"240\"></textarea>"
    },
    {
      "id": "disclosure",
      "title": "Interactive HTML without JavaScript",
      "level": "Advanced",
      "explanation": "Details is a native disclosure widget. Its first summary is the label and keyboard control; content inside the details element is available when expanded. The open attribute is boolean: its presence, even open=\"false\", starts the item expanded.",
      "code": "<h1>Frequently asked questions</h1>\n<details>\n  <summary>Do I need to install anything?</summary>\n  <p>No. Open index.html in any modern browser.</p>\n</details>\n<details open>\n  <summary>Where do I write changes?</summary>\n  <p>Edit the example in a text editor.</p>\n</details>",
      "output": "The first answer starts collapsed and the second starts expanded. Clicking a summary or focusing it and pressing Enter toggles it.",
      "practice": "Add a third FAQ. Try open=\"false\" then remove the attribute. Use only the keyboard to open and close the answers.",
      "unit": "04 · Native interaction",
      "tags": [
        "native-controls",
        "keyboard"
      ],
      "objectives": [
        "Create a toggled disclosure without scripts.",
        "Explain why presence, not the word false, controls a boolean attribute."
      ],
      "steps": [
        "Wrap each FAQ entry in <details>.",
        "Use <summary> as the first child, followed by the answer.",
        "Add open to start expanded; remove open entirely to start collapsed."
      ],
      "pitfall": "Do not put an interactive button inside summary as a second toggle. Use the native summary as the control.",
      "solution": "<details>\n  <summary>How long is one lesson?</summary>\n  <p>Work at your pace and attempt the practice before the solution.</p>\n</details>\n<!-- No open attribute: starts collapsed. -->"
    }
  ],
  "project": {
    "title": "Build an Accessible Study Club Page",
    "brief": "Create a one-page study-club site and a separate notes.html page using only semantic HTML. Make it usable before adding any CSS.",
    "checklist": [
      "Add an informative page title, correct language, and viewport metadata.",
      "Use landmarks, one clear page heading, and logical subsection headings.",
      "Link to a page section and the separate notes page.",
      "Include an annotated schedule image and a small schedule table with labeled headers.",
      "Add a dummy signup form with labels, required fields, and grouped preferences. Test using keyboard and sample data."
    ],
    "stretch": "Add a native details/summary FAQ and an in-page skip link. Check that link text still makes sense when read on its own."
  }
});

window.STUDY_TRACKS.push({
  "id": "css",
  "title": "CSS",
  "kind": "css",
  "description": "Style accessible pages, debug cascade and layout, and build components that adapt to screen and user preferences.",
  "lessons": [
    {
      "id": "selectors",
      "title": "Selectors and declaration blocks",
      "level": "Beginner",
      "explanation": "Connect a stylesheet with <link rel=\"stylesheet\" href=\"styles.css\">. A selector matches elements; its declarations set properties on those matches. Classes are reusable, and descendant selectors narrow the target to a region.",
      "code": "/* HTML fixture: <article class=\"card\"><h2>Math</h2><p>Review algebra.</p></article> */\n.card {\n  background: #eef6ff;\n  color: #102238;\n  padding: 1rem;\n}\n.card h2 { color: #164e82; }",
      "output": "The card shows a pale-blue background and dark text. Its heading is blue; a heading outside .card keeps its original styling.",
      "practice": "Add a second .card and a standalone h2. Change .card h2 to h2 and compare which headings change.",
      "unit": "01 · Styling foundations",
      "tags": [
        "selectors",
        "rules"
      ],
      "objectives": [
        "Link a CSS file to a document.",
        "Apply a class rule and a narrower descendant rule."
      ],
      "steps": [
        "Create an HTML fixture with two elements having class=\"card\" and one h2 outside them.",
        "Add <link rel=\"stylesheet\" href=\"styles.css\"> to the HTML head.",
        "Write a .card rule for the box and .card h2 for its headings; compare with h2 by itself."
      ],
      "pitfall": "Write .card for a class. Writing card without the dot targets a tag named card.",
      "solution": ".card { background: #eef6ff; padding: 1rem; }\n.card h2 { color: #164e82; } /* Only headings inside cards */\nh2 { margin-block-start: 0; } /* Every h2 */"
    },
    {
      "id": "cascade",
      "title": "Cascade and specificity",
      "level": "Beginner",
      "explanation": "When ordinary declarations share an origin and cascade layer, the more specific matching selector wins. If specificity ties, the later declaration wins. In this example a class outweighs a type selector, then the two class rules tie. Prefer simple selectors instead of reaching for !important.",
      "code": "/* HTML fixture: <p class=\"status\">In progress</p> */\np { color: navy; }\n.status { color: teal; }\n.status { color: darkgreen; }",
      "output": "The paragraph text is dark green. The class rules beat the type rule, and the last class rule wins their tie.",
      "practice": "Reverse the two .status rules. Predict the new color before refreshing, then use DevTools to see which rules are crossed out.",
      "unit": "01 · Styling foundations",
      "tags": [
        "cascade",
        "specificity"
      ],
      "objectives": [
        "Predict which matching rule wins in the same origin and layer.",
        "Use the Styles panel to uncover a losing declaration."
      ],
      "steps": [
        "Create a paragraph with class=\"status\" so p and .status both match.",
        "Set one color on p and two different colors on .status.",
        "Reverse the two class rules and verify the new winner in DevTools."
      ],
      "pitfall": "A later type selector will not beat an earlier class rule. Refine the needed selector rather than adding !important.",
      "solution": "p { color: navy; }\n.status { color: darkgreen; }\n.status { color: teal; }\n/* Teal wins among these ordinary author rules in the same layer. */"
    },
    {
      "id": "state-selectors",
      "title": "Style state without extra classes",
      "level": "Intermediate",
      "unit": "01 · Styling foundations",
      "tags": [
        "selectors",
        "states"
      ],
      "explanation": "Pseudo-classes target element state. A checkbox matches :checked when selected, and the adjacent sibling combinator + selects the next matching sibling with the same parent. Keep a real, keyboard-operable checkbox, even when the style changes.",
      "code": "/* HTML: <label class=\"task\"><input type=\"checkbox\"><span>Review selectors</span></label> */\n.task { display: flex; gap: .5rem; align-items: center; }\n.task input:checked + span { text-decoration: line-through; }",
      "output": "The text is initially undecorated. Checking the box with a click or Space crosses out the task; unchecking restores it.",
      "practice": "Add an unchecked style using :not(:checked), and add an obvious keyboard focus style to the visible text without hiding the checkbox.",
      "objectives": [
        "Use :checked and :not() to describe state.",
        "Select the next element without changing its class in JavaScript."
      ],
      "steps": [
        "Wrap the input and a following span inside one label.",
        "Add a checkbox state selector and use + span to target the text.",
        "Tab to the checkbox, press Space, and test a custom visible focus style."
      ],
      "pitfall": "The + combinator requires the span to immediately follow the input as an element sibling. Nesting the span in another element breaks this selector.",
      "solution": ".task input:not(:checked) + span { font-weight: 600; }\n.task input:checked + span { text-decoration: line-through; }\n.task input:focus-visible + span { outline: 2px solid #2458cf; outline-offset: 3px; }"
    },
    {
      "id": "box-model",
      "title": "The box model and sizing",
      "level": "Beginner",
      "explanation": "Each box has content, padding, border, and margin. With the default content-box sizing, width excludes padding and border. With border-box, a declared width includes padding and border; margin is still outside.",
      "code": "/* HTML fixture: <div class=\"box\">Contents</div> */\n.box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 16px;\n  border: 2px solid #274c77;\n  margin: 12px;\n}",
      "output": "The border box is 200px wide and the content area is 164px wide. The 12px margin adds space outside the border.",
      "practice": "Change to content-box and calculate the border-box width before checking DevTools. Then add max-width: 100% and narrow the viewport.",
      "unit": "01 · Styling foundations",
      "tags": [
        "sizing",
        "box-model"
      ],
      "objectives": [
        "Compute content- and border-box widths.",
        "Prevent a fixed-width box from exceeding its container."
      ],
      "steps": [
        "Set width: 200px with 16px padding and 2px border on both sides.",
        "Use DevTools to compare content and border width under border-box.",
        "Switch to content-box to compare, then restore border-box and cap width for narrow screens."
      ],
      "pitfall": "With content-box, max-width: 100% does not include padding and border. Use border-box when you want the whole box capped.",
      "solution": ".box {\n  box-sizing: border-box;\n  width: 200px;\n  max-width: 100%;\n  padding: 16px;\n  border: 2px solid #274c77;\n  margin-block: 12px;\n}\n/* With content-box, the same uncapped width produces 200 + 32 + 4 = 236px. */"
    },
    {
      "id": "typography",
      "title": "Readable type and spacing",
      "level": "Beginner",
      "explanation": "Set a type scale and comfortable line height rather than styling each paragraph differently. rem is relative to the root font size. ch approximates the width of a zero in the current font and is useful for a readable text measure.",
      "code": "/* HTML fixture: <article class=\"notes\"><h1>Arrays</h1><p>Practice an example by hand first.</p></article> */\n.notes {\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n  max-inline-size: 62ch;\n  margin-inline: auto;\n  padding: 1rem;\n}\n.notes h1 { font-size: 2rem; line-height: 1.15; }",
      "output": "At wide sizes, the text stays in a centered, limited-width column. At narrow widths, the content uses the available space with padding.",
      "practice": "Add a long paragraph. Remove and restore max-inline-size, and compare reading comfort on a wide window and a phone-sized window.",
      "unit": "01 · Styling foundations",
      "tags": [
        "typography",
        "readability"
      ],
      "objectives": [
        "Set readable text width and line height.",
        "Use rem scales without tying text to one device width."
      ],
      "steps": [
        "Set a sans-serif family and unitless line-height on .notes.",
        "Cap the inline size with 62ch and center the block with margin-inline: auto.",
        "Add a paragraph long enough to wrap; compare with the cap temporarily disabled."
      ],
      "pitfall": "A fixed width can force horizontal scroll on phones. Prefer max-inline-size and leave the box free to shrink.",
      "solution": ".notes {\n  box-sizing: border-box;\n  margin-inline: auto;\n  max-inline-size: 62ch;\n  padding: 1rem;\n  font: 1rem/1.6 system-ui, sans-serif;\n}\n.notes h1 { font-size: 2rem; line-height: 1.15; }"
    },
    {
      "id": "flexbox",
      "title": "Flexbox for one-dimensional layout",
      "level": "Intermediate",
      "explanation": "Flexbox lays items along one main axis. For the default row, justify-content distributes items horizontally and align-items controls the cross axis. gap sets consistent spacing, and flex-wrap lets items flow onto a new line.",
      "code": "/* HTML: <div class=\"actions\"><button>Read</button><button>Save</button><button>Share</button></div> */\n.actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 0.75rem;\n}\n.actions button { padding: 0.5rem 1rem; }",
      "output": "The buttons align in a row with even gaps. When the container is too narrow, buttons wrap instead of overlapping.",
      "practice": "Change flex-direction to column and switch align-items to flex-start. Identify which property now controls vertical spacing or alignment.",
      "unit": "02 · Flexible layouts",
      "tags": [
        "flexbox",
        "alignment"
      ],
      "objectives": [
        "Identify main and cross axes of a flex container.",
        "Build a wrapping row that can become a left-aligned column."
      ],
      "steps": [
        "Set display: flex on the .actions parent, not each button.",
        "Set gap, align-items, and flex-wrap on .actions.",
        "Switch flex-direction to column; notice that justify-content now works vertically."
      ],
      "pitfall": "justify-content has little visible effect without extra main-axis space. Check the container's size before assuming a rule failed.",
      "solution": ".actions {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: flex-start;\n  gap: .75rem;\n}"
    },
    {
      "id": "grid",
      "title": "Grid for responsive card layouts",
      "level": "Intermediate",
      "explanation": "Grid defines rows and columns. repeat(auto-fit, …) creates as many columns as will fit and collapses empty tracks. minmax sets a minimum and a flexible maximum; wrapping the minimum in min(100%, 14rem) prevents the requested minimum from exceeding a narrow container.",
      "code": "/* HTML: <div class=\"cards\"><article>HTML</article><article>CSS</article><article>JS</article></div> */\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}\n.cards article { padding: 1rem; border: 1px solid #789; }",
      "output": "On a wide screen, cards sit in equally sized columns. At phone width they stack, without a horizontal scrollbar.",
      "practice": "Add a fourth card and drag the viewport narrower. Note when the column count changes and compare auto-fit with auto-fill when there are only two cards.",
      "unit": "02 · Flexible layouts",
      "tags": [
        "grid",
        "cards"
      ],
      "objectives": [
        "Create responsive tracks without a breakpoint per column.",
        "Explain what happens to empty tracks with auto-fit and auto-fill."
      ],
      "steps": [
        "Wrap cards in .cards and enable display: grid.",
        "Set grid-template-columns with repeat(auto-fit, minmax(...)) and add a gap.",
        "Add a fourth item, change viewport width, then compare auto-fit and auto-fill with only two items."
      ],
      "pitfall": "Using minmax(14rem, 1fr) can overflow a container narrower than 14rem. Clamp the minimum to the available width.",
      "solution": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}\n/* Switching auto-fit to auto-fill can keep empty tracks on wide screens. */"
    },
    {
      "id": "positioning",
      "title": "Anchor a badge to its card",
      "level": "Intermediate",
      "unit": "02 · Flexible layouts",
      "tags": [
        "position",
        "flow"
      ],
      "explanation": "Absolute positioning takes an element out of normal layout. Give the parent position: relative so the child can be placed against that card instead of a distant containing block. Logical inset properties use inline and block directions rather than hard-coded sides.",
      "code": "/* HTML: <article class=\"card\"><h2>CSS Grid</h2><span class=\"badge\">New</span></article> */\n.card { position: relative; padding: 1rem; padding-inline-end: 4rem; border: 1px solid #789; }\n.badge { position: absolute; inset-block-start: .75rem; inset-inline-end: .75rem; }",
      "output": "The badge sits near the card's top inline-end corner rather than taking space below the heading. The extra padding reduces collisions with text.",
      "practice": "Move the badge to the bottom inline-start corner. Reserve enough room so it cannot overlap a wrapped title.",
      "objectives": [
        "Use a positioned parent to define a child's containing block.",
        "Explain why an absolute child does not add height to the parent."
      ],
      "steps": [
        "Add a card heading and a small badge as separate children.",
        "Give the card position: relative and the badge position: absolute.",
        "Set two logical inset properties and adjust the parent's padding so the text stays clear."
      ],
      "pitfall": "Do not fix overlap by increasing z-index. An absolute element does not reserve space, so use padding or switch to normal flow.",
      "solution": ".card { position: relative; padding: 1rem 1rem 2.8rem; border: 1px solid #789; }\n.badge { position: absolute; inset-block-end: .75rem; inset-inline-start: .75rem; }"
    },
    {
      "id": "media-query",
      "title": "Mobile-first responsive design",
      "level": "Intermediate",
      "explanation": "Start with a layout that works on a narrow screen and enhance it with a min-width media query. Choose the breakpoint by where content needs space, not by brand or device name. The viewport meta tag lets phone browsers use their real layout width.",
      "code": "/* HTML: <div class=\"layout\"><main>Lesson</main><aside>Related notes</aside></div> */\n.layout { display: grid; gap: 1rem; }\n@media (min-width: 48rem) {\n  .layout { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }\n}\n.layout > * { padding: 1rem; border: 1px solid #789; }",
      "output": "Below 48rem the lesson appears above the notes. At 48rem or wider, they share a row at roughly a 2:1 width ratio.",
      "practice": "Check at 390px and 1024px. Add a long label and see whether it wraps; use overflow-wrap: anywhere if a single unbroken string causes overflow.",
      "unit": "03 · Responsive systems",
      "tags": [
        "media-queries",
        "mobile-first"
      ],
      "objectives": [
        "Layer wider-screen layouts over a single-column base.",
        "Prevent a long word breaking a narrow grid."
      ],
      "steps": [
        "Define .layout as a one-column grid with a gap.",
        "Use @media (min-width: 48rem) to add two tracks when space permits.",
        "Add a long identifier, compare widths at 390px and 1024px, and wrap unbroken text if needed."
      ],
      "pitfall": "An item can overflow even when the grid tracks shrink. Check which child contains long content and apply overflow-wrap where useful.",
      "solution": ".layout { display: grid; gap: 1rem; }\n.layout > * { min-width: 0; overflow-wrap: anywhere; }\n@media (min-width: 48rem) {\n  .layout { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }\n}"
    },
    {
      "id": "fluid-sizing",
      "title": "Fluid sizing with clamp()",
      "level": "Intermediate",
      "unit": "03 · Responsive systems",
      "tags": [
        "fluid-type",
        "functions"
      ],
      "explanation": "Clamp sets a minimum value, a preferred value, and a maximum. A preferred size combining rem with vw can grow gradually while the limits prevent the extremes. Use readable min and max values and test with zoom as well as changing the window width.",
      "code": "/* HTML: <h1 class=\"hero-title\">Small steps, real code.</h1> */\n.hero-title {\n  font-size: clamp(1.75rem, 1rem + 3vw, 3rem);\n  line-height: 1.12;\n  max-inline-size: 18ch;\n}",
      "output": "The headline grows gradually with width, never below 1.75rem and never above 3rem. The measure encourages it to wrap rather than stretch across a large screen.",
      "practice": "Build a fluid space token that uses at least .75rem, at most 2rem, and a middle expression of .5rem + 2vw. Apply it to the practice panel's padding.",
      "objectives": [
        "Explain each of the three clamp arguments.",
        "Apply bounded sizing to spacing or typography."
      ],
      "steps": [
        "Set a rem minimum and maximum for a heading or design token.",
        "Add a preferred expression combining a rem term and viewport width.",
        "Resize to phone and desktop widths, then zoom to check the element still fits."
      ],
      "pitfall": "Do not use viewport units alone for text size. Add rem-based bounds and check that browser zoom still improves readability.",
      "solution": ":root { --panel-space: clamp(.75rem, .5rem + 2vw, 2rem); }\n.practice-panel { padding: var(--panel-space); }"
    },
    {
      "id": "variables",
      "title": "Custom properties and themes",
      "level": "Advanced",
      "explanation": "Custom properties cascade and usually inherit. Declare reusable tokens in a scope such as :root and read them with var(). Override tokens in a more specific scope or under a user preference, and keep color pairs readable.",
      "code": "/* HTML: <article class=\"card\">Reading list</article> */\n:root { --surface: #f5f7fb; --ink: #19314b; }\n@media (prefers-color-scheme: dark) {\n  :root { --surface: #182536; --ink: #edf5ff; }\n}\n.card {\n  background: var(--surface);\n  color: var(--ink, black);\n  padding: 1rem;\n}",
      "output": "The card uses a light palette by default and a dark palette if the user's system or browser emulation prefers dark mode.",
      "practice": "Add --space and use it for padding. Emulate light and dark modes in DevTools and check text contrast in both.",
      "unit": "03 · Responsive systems",
      "tags": [
        "tokens",
        "themes"
      ],
      "objectives": [
        "Reuse custom properties across rules.",
        "Override theme values while preserving contrast."
      ],
      "steps": [
        "Declare --surface, --ink, and --space on :root.",
        "Apply the tokens with var(...) on .card instead of repeating literal values.",
        "Override the two color tokens in a dark-mode media query and test both palettes."
      ],
      "pitfall": "If a token is missing without a fallback, a dependent declaration can become invalid. Define it at an appropriate inherited scope or provide a fallback.",
      "solution": ":root { --surface: #f5f7fb; --ink: #19314b; --space: 1rem; }\n@media (prefers-color-scheme: dark) {\n  :root { --surface: #182536; --ink: #edf5ff; }\n}\n.card { background: var(--surface); color: var(--ink); padding: var(--space, 1rem); }"
    },
    {
      "id": "focus-motion",
      "title": "Focus and reduced-motion preferences",
      "level": "Advanced",
      "explanation": "Hover is not a keyboard indicator. Preserve a clearly visible focus state and use :focus-visible to show a custom ring when the browser decides an indicator is needed. Prefer enabling nonessential motion only when the user has not requested reduced motion.",
      "code": "/* HTML: <button class=\"button\">Start practice</button> */\n.button { padding: 0.6rem 1rem; }\n.button:focus-visible { outline: 3px solid #2458cf; outline-offset: 3px; }\n@media (prefers-reduced-motion: no-preference) {\n  .button { transition: transform 150ms ease; }\n  .button:hover { transform: translateY(-2px); }\n}",
      "output": "Tabbing to the button shows a focus ring. With motion allowed, hovering lifts the button slightly. Under reduced motion, the lift and transition are absent.",
      "practice": "Use Tab and Shift+Tab to verify focus. Emulate reduced motion and verify the button still works without the hover movement.",
      "unit": "04 · Resilient components",
      "tags": [
        "focus",
        "accessibility",
        "motion"
      ],
      "objectives": [
        "Provide feedback for keyboard focus without relying on mouse hover.",
        "Keep nonessential animation optional."
      ],
      "steps": [
        "Start with a native button, then style its :focus-visible outline.",
        "Keep the base state usable without motion.",
        "Add transform and transition only inside a no-preference media query; test Tab and reduced motion."
      ],
      "pitfall": "Do not hide the focus ring globally with outline: none. An alternative must be visibly distinct and have adequate contrast.",
      "solution": ".button:focus-visible {\n  outline: 3px solid #2458cf;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: no-preference) {\n  .button { transition: transform 150ms ease; }\n  .button:hover { transform: translateY(-2px); }\n}"
    },
    {
      "id": "container-queries",
      "title": "Components that respond to their container",
      "level": "Advanced",
      "explanation": "A viewport query measures the window. A container query measures the nearest eligible ancestor (or the named container you choose), so the same component can change independently in a sidebar and in a wide content area. Set container-type on the wrapper, not the element whose layout you are changing.",
      "code": "/* HTML: <section class=\"card-shell\"><article class=\"profile\"><span>JS</span><div>JavaScript notes</div></article></section> */\n.card-shell { container: card / inline-size; }\n.profile { display: grid; gap: 0.6rem; }\n@container card (min-width: 28rem) {\n  .profile { grid-template-columns: 4rem minmax(0, 1fr); align-items: center; }\n}",
      "output": "The profile starts stacked. It switches to two columns when its own card-shell reaches 28rem, even if the browser window did not resize.",
      "practice": "Place two card-shell containers side by side, one under 28rem and one over. Keep the viewport fixed and confirm the profiles display differently.",
      "unit": "04 · Resilient components",
      "tags": [
        "containers",
        "components"
      ],
      "objectives": [
        "Distinguish a viewport query from a component query.",
        "Set up a named query container with a stacked fallback."
      ],
      "steps": [
        "Wrap each .profile in its own .card-shell and set container: card / inline-size.",
        "Leave .profile as a one-column grid by default.",
        "Use @container card (min-width: 28rem) for the two-column layout and test two wrapper sizes side by side."
      ],
      "pitfall": "A size query cannot restyle its own measuring element based on its size. Apply the changed rule to a descendant.",
      "solution": "/* Duplicate card-shell, giving one narrow and the other wide. */\n.card-shell { container: card / inline-size; max-width: 100%; }\n.narrow { width: 20rem; }\n.wide { width: 36rem; }\n.profile { display: grid; gap: .6rem; }\n@container card (min-width: 28rem) {\n  .profile { grid-template-columns: 4rem minmax(0, 1fr); }\n}"
    },
    {
      "id": "cascade-layers",
      "title": "Organize defaults and overrides with layers",
      "level": "Advanced",
      "unit": "04 · Resilient components",
      "tags": [
        "cascade",
        "layers"
      ],
      "explanation": "Cascade layers give cooperating stylesheet sections an explicit precedence order before specificity is compared. Among normal rules inside declared author layers, later layers have higher priority than earlier layers. Ordinary author rules outside layers take priority over normal layered author rules, so an accidental unlayered rule can surprise you.",
      "code": "/* HTML: <button class=\"button quiet\">Save draft</button> */\n@layer base, components, utilities;\n@layer components {\n  .button.quiet { padding: .6rem 1rem; background: #eef4ff; color: #122; }\n}\n@layer utilities {\n  .quiet { background: #f0f1f3; }\n}",
      "output": "The button keeps the component's padding and foreground color, and gets the utility's gray background. The utility wins even though its selector is less specific.",
      "practice": "Add an unlayered .button background rule and observe that it wins. Move it to the base layer to restore the utility result.",
      "objectives": [
        "Declare a layering order separately from the styles.",
        "Use layer precedence to explain a result specificity alone cannot explain."
      ],
      "steps": [
        "Declare base, components, and utilities with @layer before the matching rules.",
        "Write a component rule with a two-class selector and a layer utility with one class.",
        "Compare with a matching unlayered rule, then move that rule into base."
      ],
      "pitfall": "Do not assume the result applies unchanged to !important. Important layered declarations reverse the layer priority; avoid introducing them just to win.",
      "solution": "@layer base, components, utilities;\n@layer base { .button { background: white; } }\n@layer components { .button.quiet { background: #eef4ff; } }\n@layer utilities { .quiet { background: #f0f1f3; } }"
    }
  ],
  "project": {
    "title": "Style a Responsive Study Dashboard",
    "brief": "Use semantic HTML and a separate stylesheet to make a small study dashboard with navigation, lesson cards, and a keyboard-friendly practice action.",
    "checklist": [
      "Use CSS custom properties for consistent color and spacing.",
      "Use Flexbox for navigation and Grid for lesson cards.",
      "Keep the layout usable at 390px and 1024px with no unintended horizontal scroll.",
      "Keep text readable and keyboard focus obvious.",
      "Test reduced-motion preference and light/dark color modes."
    ],
    "stretch": "Place the same lesson card in a narrow sidebar and a wide main panel. Use a container query so each adapts independently."
  }
});
