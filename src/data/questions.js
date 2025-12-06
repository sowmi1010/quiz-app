const questions = [
    { id: 1, type: "mcq", question: "HTML stands for:", options: ["Hyper Text Markup Language", "High Text Making Language", "Hyper Text Machine Language", "None"], answer: "Hyper Text Markup Language" },

    { id: 2, type: "mcq", question: "Largest heading tag is:", options: ["<h1>", "<h3>", "<h6>", "<head>"], answer: "<h1>" },

    { id: 3, type: "mcq", question: "Tag used to insert an image:", options: ["<img>", "<image>", "<pic>", "<src>"], answer: "<img>" },

    { id: 4, type: "mcq", question: "Attribute for an image path is:", options: ["src", "url", "link", "ref"], answer: "src" },

    { id: 5, type: "mcq", question: "Anchor tag (<a>) is used for:", options: ["Hyperlink", "Table", "Form", "Button"], answer: "Hyperlink" },

    { id: 6, type: "mcq", question: "HTML element to create a form is:", options: ["<form>", "<input>", "<label>", "<button>"], answer: "<form>" },

    { id: 7, type: "mcq", question: "<input type='email'> helps to:", options: ["Validate email format", "Take only numbers", "Upload files", "Submit form automatically"], answer: "Validate email format" },

    { id: 8, type: "mcq", question: "CSS stands for:", options: ["Cascading Style Sheets", "Creative Style Sheets", "Coding Style Selector", "Color Style System"], answer: "Cascading Style Sheets" },

    { id: 9, type: "mcq", question: "CSS property to change text color:", options: ["color", "text-color", "font-color", "color-text"], answer: "color" },

    { id: 10, type: "mcq", question: "Property to set background color:", options: ["background-color", "bg-color", "color-bg", "background"], answer: "background-color" },

    { id: 11, type: "mcq", question: "Margin controls:", options: ["Outside spacing", "Inside spacing", "Font size", "Shadow"], answer: "Outside spacing" },

    { id: 12, type: "mcq", question: "Padding controls:", options: ["Inside spacing", "Outside spacing", "Width", "Opacity"], answer: "Inside spacing" },

    { id: 13, type: "mcq", question: "In CSS, a flex container is created with which property?", options: ["display: flex;", "display: grid;", "position: flex;", "box-flex: 1;"], answer: "display: flex;" },

    { id: 14, type: "mcq", question: "Which Tailwind class makes an element a flex container?", options: ["flex", "grid", "inline-flex", "box"], answer: "flex" },

    { id: 15, type: "mcq", question: "Tailwind class to make items align vertically center inside a flex container:", options: ["items-center", "justify-center", "content-center", "self-center"], answer: "items-center" },

    { id: 16, type: "mcq", question: "Tailwind class to center children horizontally in flex:", options: ["justify-center", "items-center", "place-items-center", "text-center"], answer: "justify-center" },

    { id: 17, type: "mcq", question: "Tailwind class to stack flex items vertically (column):", options: ["flex-col", "flex-row", "flex-wrap", "flex-1"], answer: "flex-col" },

    { id: 18, type: "mcq", question: "To create a CSS grid with three equal columns in Tailwind use:", options: ["grid grid-cols-3", "flex grid-3", "grid-cols:3", "columns-3"], answer: "grid grid-cols-3" },

    { id: 19, type: "mcq", question: "Tailwind utility to set gap between grid/flex items:", options: ["gap-4", "space-4", "g-4", "margin-gap-4"], answer: "gap-4" },

    { id: 20, type: "mcq", question: "Responsive prefix in Tailwind for medium screens is:", options: ["md:", "sm:", "lg:", "xl:"], answer: "md:" },

    { id: 21, type: "mcq", question: "Which Tailwind class applies `display: grid` only on large screens?", options: ["lg:grid", "grid-lg", "display-lg-grid", "grid lg"], answer: "lg:grid" },

    {
        id: 22,
        type: "mcq",
        question: "Which CSS media query is used to apply styles on screens larger than or equal to 768px?",
        options: [
            "@media (min-width: 768px)",
            "@media (max-width: 768px)",
            "@media (min-height: 768px)",
            "@media (resolution: 768dpi)"
        ],
        answer: "@media (min-width: 768px)"
    },

    { id: 23, type: "mcq", question: "Tailwind 'sm:' prefix targets screens at least what width (default)?:", options: ["640px", "480px", "768px", "1024px"], answer: "640px" },

    { id: 24, type: "mcq", question: "Tailwind supports dark mode by which strategies in config.yaml (default common ones)?", options: ["'media' (prefers-color-scheme) or 'class' (toggle via .dark)", "'auto' only", "'toggle' only", "None"], answer: "'media' (prefers-color-scheme) or 'class' (toggle via .dark)" },

    { id: 25, type: "mcq", question: "To style an element differently in dark mode using Tailwind class strategy you write:", options: ["dark:bg-gray-800", "bg-dark:bg-gray-800", "dark:class:bg-gray-800", "mode-dark:bg-gray-800"], answer: "dark:bg-gray-800" },

    { id: 26, type: "mcq", question: "Which CSS feature allows web pages to respect system dark/light preference?", options: ["prefers-color-scheme", "color-scheme-detect", "system-theme", "prefers-theme"], answer: "prefers-color-scheme" },

    { id: 27, type: "mcq", question: "Tailwind utility to make text bold:", options: ["font-bold", "text-bold", "fw-bold", "bold"], answer: "font-bold" },

    { id: 28, type: "mcq", question: "To center a block element horizontally with a max width in Tailwind you typically use:", options: ["mx-auto max-w-md", "center max-w-md", "m-auto width-md", "auto-margin max-w"], answer: "mx-auto max-w-md" },

    { id: 29, type: "mcq", question: "Which Tailwind class makes an element full width:", options: ["w-full", "full-width", "width-100", "w-100"], answer: "w-full" },

    {
        id: 30,
        type: "mcq",
        question: "Which Tailwind class adds an underline only when the user hovers over the element?",
        options: [
            "hover:underline",
            "underline:hover",
            "text-underline-hover",
            "hover:text-underline"
        ],
        answer: "hover:underline"
    }
];

export default questions;
