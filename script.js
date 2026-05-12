document.addEventListener('DOMContentLoaded', () => {
    const markdownInput = document.getElementById('markdown-input');
    const markdownPreview = document.getElementById('markdown-preview');
    const themeToggle = document.getElementById('theme-toggle');
    const downloadBtn = document.getElementById('download-btn');
    const fileUpload = document.getElementById('file-upload');
    const wordCount = document.getElementById('word-count');
    const charCount = document.getElementById('char-count');

    // Configure Marked.js options
    marked.setOptions({
        breaks: true,
        gfm: true,
        headerIds: true
    });

    // Initial Content
    const initialMarkdown = `# Welcome to MDFlow

This is a clean, aesthetic markdown editor. 

## Features
- **Live Preview**: See your changes instantly.
- **Dark Mode**: Switch between light and dark themes.
- **File Support**: Upload existing .md files or download your work.
- **Responsive**: Works on desktop and mobile.

### Code Example
\`\`\`javascript
function helloWorld() {
  console.log("Hello, Markdown!");
}
\`\`\` 

> "The best way to predict the future is to invent it." - Alan Kay

Try editing this text to see the magic!`;

    markdownInput.value = initialMarkdown;

    // Update Preview Function
    const updatePreview = () => {
        const content = markdownInput.value;
        markdownPreview.innerHTML = marked.parse(content);
        updateStats(content);
    };

    // Update Stats (Word/Char Count)
    const updateStats = (text) => {
        const chars = text.length;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        charCount.textContent = `Characters: ${chars}`;
        wordCount.textContent = `Words: ${words}`;
    };

    // Event Listeners
    markdownInput.addEventListener('input', updatePreview);

    // Theme Toggle Logic
    themeToggle.addEventListener('click', () => {
        const body = document.body;
        const icon = themeToggle.querySelector('i');
        
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });

    // File Upload Logic
    fileUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            markdownInput.value = e.target.result;
            updatePreview();
        };
        reader.readAsText(file);
    });

    // Download Logic
    downloadBtn.addEventListener('click', () => {
        const content = markdownInput.value;
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'document.md';
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.replace('light-theme', 'dark-theme');
        themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }

    // Initial Render
    updatePreview();
});