# Task Manager Application — DOM Assignment

A responsive task manager built with **HTML, CSS, and vanilla JavaScript only**. No frameworks or third-party libraries are used.

## Features

- Add, edit, complete/reopen, delete, and clear tasks
- Task search and category/status filters
- Total, pending, and completed counters
- Local storage for tasks and the light/dark theme
- Custom task attributes: `data-id`, `data-status`, and `data-category`
- Event delegation: one click listener on the task container handles task actions
- Attributes vs. properties interactive demo
- Event bubbling and capturing demonstrations (open the browser console)
- Visual browser-rendering pipeline section
- Responsive layout and accessible labels/status messages

## Run locally

1. Keep `index.html`, `style.css`, and `script.js` in the same folder.
2. Open `index.html` in a browser, or run a local server such as VS Code Live Server.
3. Add tasks and refresh the page to confirm that local storage preserves them.
4. Open DevTools → Console and click the bubbling/capturing demo buttons.

## Concepts explained

### Parsing
Parsing means processing source text according to a language's grammar to produce a structured representation. During HTML parsing, the browser processes markup and builds document nodes. CSS is parsed into rules used to style those nodes.

### Tokenization
The HTML tokenizer converts character input into tokens such as start tags, end tags, attribute values, comments, and text. The parser consumes these tokens and constructs the document structure.

### DOM tree
The Document Object Model (DOM) represents the HTML document as a tree of objects/nodes. JavaScript can inspect and change the DOM using APIs such as `querySelector()`, `createElement()`, `append()`, and `remove()`.

### CSSOM tree
The CSS Object Model (CSSOM) represents parsed CSS rules and style information. The browser uses CSSOM information to determine the styles that apply to elements.

### Render tree
The render tree combines DOM content with applicable styling to determine what participates in visual rendering. It generally excludes non-rendered nodes such as elements hidden with `display: none`. The browser then performs layout, painting, and compositing. Real browser work can be interleaved rather than following one perfectly linear sequence.

### Event bubbling
Bubbling means an event is first handled at the target and then propagates upward through ancestors. In the demo, the expected log order is `Child`, `Parent`, `Grandparent`.

### Event capturing
Capturing means an event travels from outer ancestors toward the target before target/bubbling listeners run. In the demo, the capture log order is `Grandparent`, `Parent`, `Child`. A listener uses the third `addEventListener()` argument (`true`) to listen during capture.

### Event delegation
Event delegation puts a listener on a common ancestor rather than attaching separate listeners to every child. The task container listens for clicks and uses `event.target.closest("button[data-action]")` to identify the action. It also works for task cards created later.

### Attributes vs. properties
An HTML attribute is declared in markup and can be read with methods such as `getAttribute()`. A DOM property is a JavaScript-facing value on the element. For an input, `input.value` represents the current value, while `input.getAttribute("value")` returns the markup attribute/default value. Typing in the input generally changes the property without changing the attribute.

### Custom data attributes
Task cards store metadata using `data-id`, `data-status`, and `data-category`. JavaScript can read these through `getAttribute()` or `element.dataset`, and can update them with `setAttribute()` or `dataset`.

## Required DOM APIs

The source demonstrates:
- `createElement()` and `createTextNode()` when building task cards
- `append()` for card contents and buttons
- `prepend()`, `before()`, and `after()` in a temporary insertion-method demonstration
- `replaceWith()` to replace a demonstration note
- `remove()` when deleting a task and cleaning up temporary notes
- `getAttribute()`, `setAttribute()`, `hasAttribute()`, and `removeAttribute()`
- `dataset`, `classList`, and `DocumentFragment`

`removeAttribute()` is included as a small explicit API demonstration below in this README's related source note; it is not required for ordinary task interaction. To see a live example in the app, you can run this in DevTools Console:
```js
const input = document.querySelector("#attribute-input");
input.setAttribute("data-demo", "temporary");
console.log(input.hasAttribute("data-demo"), input.getAttribute("data-demo"));
input.removeAttribute("data-demo");
```

## Deployment

### GitHub Pages
1. Push the project files to a GitHub repository.
2. Open repository **Settings → Pages**.
3. Select the branch (usually `main`) and root folder, then save.
4. Wait for the deployment URL to appear in the Pages section.

### Netlify
1. Sign in to Netlify and choose **Add new site**.
2. Import the GitHub repository, or deploy the folder manually.
3. No build command is needed; publish the project root folder.

### Vercel
1. Import the GitHub repository into Vercel.
2. Choose the static site/no framework option if prompted.
3. Deploy the project root; no build step is required.

## Notes
- Task data is stored in this browser's local storage and is not synced across devices.
- The Clear All action asks for confirmation before deleting tasks.
- This is an educational project, not a production multi-user task service.
