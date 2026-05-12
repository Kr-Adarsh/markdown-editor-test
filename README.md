# markdown-editor-test

## Summary
A clean and aesthetic web-based Markdown editor designed for a seamless writing and previewing experience. It allows users to compose Markdown text with real-time rendering, manage files locally, and customize their viewing experience with a modern interface.

Project Deployed at: https://Kr-Adarsh.github.io/markdown-editor-test/

## Features
*   **Live Preview:** Instant rendering of Markdown into formatted HTML as you type.
*   **File Upload:** Import existing `.md` or `.txt` files directly into the editor.
*   **Download Content:** Export your written content as a Markdown file to your local device.
*   **Theme Toggle:** Switch between light and dark modes for comfortable writing in any environment.
*   **Responsive Design:** A simple, modern UI that works across different screen sizes.

## Setup
Since this is a static web application, no complex installation or backend server is required.
1.  Clone or download the project repository.
2.  Locate the `index.html` file in the root directory.
3.  Open `index.html` in any modern web browser (Chrome, Firefox, Safari, or Edge).

## Usage
1.  **Writing:** Start typing Markdown syntax in the left-hand input panel.
2.  **Previewing:** Observe the formatted output update automatically in the right-hand preview panel.
3.  **Uploading:** Click the "Upload" button to select a file from your computer and load its content into the editor.
4.  **Downloading:** Click the "Download" button to save your current work as a `.md` file.
5.  **Theming:** Use the theme toggle icon in the header to switch between Light and Dark modes.

## Implementation Details
*   **Technical Stack:** Built using HTML5, CSS3, and Vanilla JavaScript.
*   **Markdown Parsing:** Utilizes the **Marked.js** library to efficiently convert Markdown strings into HTML.
*   **Theming Logic:** Implemented using CSS variables and JavaScript to toggle classes on the body element for persistent styling.
*   **File Handling:** Uses the File Reader API for uploads and Blob objects for generating downloadable files.

## Code Structure
*   **index.html:** Defines the application layout, including the toolbar, editor container, and preview area.
*   **style.css:** Contains the aesthetic styling, layout constraints (using Flexbox/Grid), and theme-specific variable definitions.
*   **script.js:** Manages the core logic, including event listeners for input changes, file I/O operations, and theme switching functionality.

## Evaluation Criteria
*   Markdown input is editable
*   Markdown is rendered live in a preview panel
*   There is a file upload option
*   There is a download option for the content
*   There is a light/dark theme toggle
*   The UI is clean and aesthetic

## License
*This project is licensed under the MIT License*

> Note: Generated and automatically deployed using <a href="https://github.com/Kr-Adarsh/Automated-LLM-Code-Deployment/">Kr-Adarsh/Automated-LLM-Code-Deployment</a>.