# Interactive To-Do List

A task manager built with HTML, CSS and vanilla JavaScript. Tasks can be added, completed, deleted and filtered, and they are still there after you reload the page.

Built for InternCircle, Fullstack Web Development, Project 2.

**Live app:** [add your GitHub Pages link here]

## Features

- Add tasks with the Add button or the Enter key
- Empty tasks are rejected
- Mark tasks as done, or undo them
- Delete tasks
- Filter by All, Active or Done
- See how many tasks are left
- Clear all completed tasks at once
- Tasks persist in the browser using localStorage
- Responsive layout with visible keyboard focus

## Tech stack

- HTML5
- CSS3
- JavaScript (ES6)
- localStorage

## Project structure

```
todo-app/
├── index.html   # page structure
├── style.css    # styling
└── app.js       # state, rendering, events and storage
```

## Run locally

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/<your-repo>.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**, or just open `index.html` in your browser.

## How it works

**State.** All tasks live in one array called `tasks`. Each task looks like this:

```js
{ id: 1700000000000, text: "Buy milk", done: false }
```

**Rendering.** The `render()` function rebuilds the whole list from the array every time something changes, so the page always matches the data.

**Events.** The form's `submit` event handles both the Add button and the Enter key. One click listener on the list handles every Done, Undo and Delete button using event delegation.

**Saving and loading.** After every change, `save()` stores the array in localStorage with `JSON.stringify`. On start-up, `load()` reads it back with `JSON.parse` inside a try/catch. If the stored data is missing or corrupted, the app starts with an empty list instead of breaking.

**Security.** Task text is added to the page with `textContent`, never `innerHTML`, so typed HTML or scripts cannot be injected.

## What I learned

- Selecting and changing elements with the DOM
- Handling click and keyboard events
- Saving and loading data with localStorage
- Keeping app state in one place

## Author

**Vinay Purud**
BCA student and full-stack developer, Solapur, India
