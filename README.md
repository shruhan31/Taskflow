# TaskFlow

Manage your tasks and stay organized.

## About the Project

TaskFlow is an interactive Kanban task management board created using HTML, CSS and JavaScript. It helps users organize and manage tasks in three sections: To Do, In Progress and Done.

This project was developed as part of my four-week Web Development Internship at SkillMe.

## Live Website

[Open TaskFlow](https://shruhan31.github.io/Taskflow/)

The application is deployed using GitHub Pages.

## Features

- Three sections to organize tasks.
- Add new tasks with priority levels.
- Move tasks between different sections using arrow buttons.
- Drag and drop tasks between columns.
- Highlight the target column while dragging.
- Delete tasks with confirmation.
- Automatically update task counts.
- High, Medium and Low priority labels.
- Display due date information.
- Input validation to prevent empty tasks.
- Save tasks using LocalStorage.
- Restore saved tasks after refreshing the page.
- Import sample tasks from a public API.
- Display loading, success and error messages.
- Search tasks by title in real time.
- Case-insensitive search functionality.
- Keyboard-friendly task movement.
- Visible focus styles for keyboard navigation.
- Responsive layout for desktop and mobile screens.

## Screenshots

### Desktop View

![TaskFlow Desktop View](screenshots/taskflow.png)

### Drag-and-Drop Functionality

![Drag and Drop](screenshots/drag-and-drop.png)

### Mobile View

<img src="screenshots/mobile-view.png" alt="TaskFlow Mobile View" width="300">

## Technologies Used

- HTML5
- CSS3
- JavaScript
- LocalStorage
- JSON
- Fetch API
- JSONPlaceholder API
- HTML Drag and Drop API
- Git and GitHub
- GitHub Pages

## Project Structure

```
Taskflow/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── taskflow.png
    ├── drag-and-drop.png
    └── mobile-view.png
```

## How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Add tasks manually or import sample tasks.
5. Move tasks using drag-and-drop or arrow buttons.
6. An internet connection is required to import sample tasks.

You can also access the application directly using the live website link.

## Project Progress

### Week 1 - Kanban Board Layout

- Created the basic Kanban board using HTML and CSS.
- Designed task cards with priority labels and due dates.
- Used CSS Grid and Flexbox for responsive design.

### Week 2 - JavaScript Functionality

- Used an array of objects to manage tasks.
- Created task cards dynamically using JavaScript.
- Implemented adding, moving and deleting tasks.
- Updated task counts automatically.
- Added input validation and delete confirmation.
- Tested the application on desktop and mobile screens.

### Week 3 - Saving Tasks and Importing Starter Data

- Implemented LocalStorage to save and retrieve tasks.
- Used JSON.stringify() and JSON.parse() to handle stored data.
- Saved changes automatically after adding, moving or deleting tasks.
- Integrated JSONPlaceholder API using Fetch API.
- Imported five sample tasks and placed them in the appropriate sections.
- Used async and await to handle API requests.
- Added loading indicators, success messages and error handling.
- Implemented live search without modifying the original task data.
- Tested data persistence, API integration and offline error handling.
- Verified responsive design on desktop and mobile screens.

### Week 4 - Drag-and-Drop, Polish and Deploy

- Implemented drag-and-drop using the HTML Drag and Drop API.
- Used dragstart, dragover, dragleave, drop and dragend events.
- Stored task IDs using dataTransfer during dragging.
- Highlighted the destination column while dragging a task.
- Removed highlighting after dropping or cancelling a drag.
- Updated task status and saved changes using LocalStorage.
- Retained arrow buttons for keyboard and mobile users.
- Added visible focus styles and improved keyboard navigation.
- Tested the responsive layout at 375px screen width.
- Deployed the application using GitHub Pages.
- Tested the live application on an actual mobile device.
- Added project screenshots and updated the documentation.

## Testing

The following features were tested:

- Adding, moving and deleting tasks.
- Input validation and delete confirmation.
- Automatic task count updates.
- LocalStorage persistence after refreshing.
- API integration and error handling.
- Live search functionality.
- Drag-and-drop between columns.
- Destination column highlighting.
- Cancelling drag-and-drop.
- Keyboard navigation and task movement.
- Mobile responsiveness at 375px.
- Live website access on desktop and mobile devices.

## Current Limitations

- Tasks are stored locally in the browser and are not synchronized across devices.
- Importing sample tasks requires an internet connection.
- Repeated imports can create duplicate sample tasks.
- Native drag-and-drop may not work on mobile devices, so arrow buttons are provided.
- The application does not use a backend database or user authentication.
- Due dates are displayed but cannot currently be set by users.

## Future Improvements

- Add user authentication.
- Integrate a backend database.
- Synchronize tasks across multiple devices.
- Allow users to set and edit task due dates.
- Highlight overdue tasks.
- Add a task completion progress bar.
- Prevent duplicate sample task imports.

## Learning Outcome

Through this project, I practised HTML page structure, CSS styling, Flexbox, CSS Grid, CSS variables and responsive design.

I also learned JavaScript concepts such as arrays, objects, DOM manipulation, event listeners, event delegation, array methods and dynamic rendering of HTML elements.

During Week 3, I learned how to store and retrieve data using LocalStorage, convert data using JSON, fetch data from external APIs, handle asynchronous operations using async and await, manage errors using try, catch and finally, and implement live search functionality.

During Week 4, I learned how to implement drag-and-drop using native browser events, improve keyboard accessibility, create visual feedback while dragging tasks and deploy a static web application using GitHub Pages.

This internship project helped me understand how to develop a web application step by step, from designing the initial layout to implementing functionality, testing and deploying the final application.

## Developed By

Adepu Shruhan Sai

Web Development Intern at SkillMe