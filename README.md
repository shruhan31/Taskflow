# TaskFlow
Manage your tasks and stay organized.

## About the Project
TaskFlow is an interactive task management board created using HTML, CSS and JavaScript. It helps users organize and manage tasks in three sections: To Do, In Progress and Done.

This project was developed as part of my Web Development Internship at SkillMe.

## Features
- Three sections to organize tasks.
- Add new tasks with priority levels.
- Move tasks between different sections.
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
- Responsive layout for desktop and mobile screens.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- LocalStorage
- JSON
- Fetch API
- JSONPlaceholder API

## Project Structure
```
Taskflow/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run
1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Add tasks manually or import sample tasks.
5. An internet connection is required to import sample tasks.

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

## Current Limitations
- Tasks are stored locally in the browser and are not synchronized across devices.
- Importing sample tasks requires an internet connection.
- Repeated imports can create duplicate sample tasks.
- Tasks are moved using arrow buttons. Drag-and-drop functionality will be implemented in Week 4.

## Learning Outcome
Through this project, I practised HTML page structure, CSS styling, Flexbox, CSS Grid, CSS variables and responsive design.

I also learned JavaScript concepts such as arrays, objects, DOM manipulation, event listeners, event delegation, array methods and dynamic rendering of HTML elements.

During Week 3, I learned how to store and retrieve data using LocalStorage, convert data using JSON, fetch data from external APIs, handle asynchronous operations using async and await, manage errors using try, catch and finally, and implement live search functionality.