const questions = [
    { id: 1, type: "mcq", question: "HTML stands for:", options: ["Hyper Text Markup Language", "High Text Making Language", "Hyper Text Machine Language", "None"], answer: "Hyper Text Markup Language" },
    { id: 2, type: "mcq", question: "Largest heading tag is:", options: ["<h1>", "<h3>", "<h6>", "<head>"], answer: "<h1>" },
    { id: 3, type: "mcq", question: "Tag used to insert an image:", options: ["<img>", "<image>", "<pic>", "<src>"], answer: "<img>" },
    { id: 4, type: "mcq", question: "Attribute for image path:", options: ["src", "url", "link", "ref"], answer: "src" },
    { id: 5, type: "mcq", question: "Anchor tag is used for:", options: ["Hyperlink", "Table", "Form", "Button"], answer: "Hyperlink" },

    { id: 6, type: "mcq", question: "HTML tag to create a form:", options: ["<form>", "<input>", "<label>", "<submit>"], answer: "<form>" },
    { id: 7, type: "mcq", question: "<input type='email'> is used to:", options: ["Validate email", "Take only numbers", "Upload file", "Submit form"], answer: "Validate email" },

    { id: 8, type: "mcq", question: "CSS stands for:", options: ["Cascading Style Sheets", "Creative Style Sheets", "Coding Style Selector", "Color Style System"], answer: "Cascading Style Sheets" },
    { id: 9, type: "mcq", question: "CSS property to change text color:", options: ["color", "text-color", "font-color", "color-text"], answer: "color" },
    { id: 10, type: "mcq", question: "Background color property:", options: ["background-color", "bg-color", "color-bg", "background"], answer: "background-color" },
    { id: 11, type: "mcq", question: "Margin controls:", options: ["Outside spacing", "Inside spacing", "Font size", "Shadow"], answer: "Outside spacing" },
    { id: 12, type: "mcq", question: "Padding controls:", options: ["Inside spacing", "Outside spacing", "Width", "Opacity"], answer: "Inside spacing" },
    { id: 13, type: "mcq", question: "Flexbox aligns items:", options: ["Both horizontal & vertical", "Only horizontal", "Only vertical", "None"], answer: "Both horizontal & vertical" },
    { id: 14, type: "mcq", question: "Tailwind CSS works using:", options: ["Utility classes", "Inline JS", "SQL", "Animations only"], answer: "Utility classes" },

    { id: 15, type: "mcq", question: "JavaScript is used for:", options: ["Logic & interaction", "Styling", "Database creation", "Operating system"], answer: "Logic & interaction" },
    { id: 16, type: "mcq", question: "Keyword to declare variables:", options: ["var", "let", "const", "All of the above"], answer: "All of the above" },
    { id: 17, type: "mcq", question: "document.getElementById() is used to:", options: ["Select an element", "Delete an element", "Create an element", "Style the entire page"], answer: "Select an element" },
    { id: 18, type: "mcq", question: "Equality checking operator:", options: ["==", "===", "=", "Both A & B"], answer: "Both A & B" },
    { id: 19, type: "mcq", question: "Click event is:", options: ["onclick", "onpress", "onhover", "onclicked"], answer: "onclick" },
    { id: 20, type: "mcq", question: "Arrow function syntax:", options: ["() => {}", "function => {}", "{} <= ()", "() -> {}"], answer: "() => {}" },

    { id: 21, type: "mcq", question: "JSON stands for:", options: ["JavaScript Object Notation", "Java Simple Object Network", "Just Simple Object Node", "Jump Style Object Name"], answer: "JavaScript Object Notation" },
    { id: 22, type: "mcq", question: "DOM stands for:", options: ["Document Object Model", "Data Object Machine", "Digital Output Model", "Document Operating Module"], answer: "Document Object Model" },
    { id: 23, type: "mcq", question: "innerText is used to:", options: ["Change text", "Change color", "Resize image", "Execute script"], answer: "Change text" },

    { id: 24, type: "mcq", question: "Node.js is:", options: ["JavaScript runtime", "A database", "A CSS framework", "A markup language"], answer: "JavaScript runtime" },
    { id: 25, type: "mcq", question: "Express.js is used to:", options: ["Build APIs", "Create UI", "Design database", "Create images"], answer: "Build APIs" },
    { id: 26, type: "mcq", question: "Command to install Express:", options: ["npm install express", "install express", "node express", "express get"], answer: "npm install express" },
    { id: 27, type: "mcq", question: "app.get() is used for:", options: ["Read data", "Create data", "Delete data", "Update data"], answer: "Read data" },
    { id: 28, type: "mcq", question: "app.post() is used for:", options: ["Create data", "Read data", "Delete data", "Search data"], answer: "Create data" },
    { id: 29, type: "mcq", question: "app.put() means:", options: ["Update data", "Delete data", "Get data", "Render UI"], answer: "Update data" },
    { id: 30, type: "mcq", question: "app.delete() removes data:", options: ["True", "False", "Sometimes", "Only on Windows"], answer: "True" },
    { id: 31, type: "mcq", question: "JSON body is read by:", options: ["express.json()", "json.read()", "body.json()", "express.body()"], answer: "express.json()" },
    { id: 32, type: "mcq", question: "Default port used in Express:", options: ["3000", "80", "5000", "8080"], answer: "3000" },

    { id: 33, type: "mcq", question: "MongoDB is:", options: ["NoSQL database", "SQL database", "CSS library", "Frontend library"], answer: "NoSQL database" },
    { id: 34, type: "mcq", question: "MongoDB stores data as:", options: ["Documents", "Tables", "Rows", "Columns"], answer: "Documents" },
    { id: 35, type: "mcq", question: "Mongoose Schema defines:", options: ["Document structure", "Routes", "CSS classes", "API security"], answer: "Document structure" },

    // Converted MCQ versions of 36–50 ↓↓↓
    { id: 36, type: "mcq", question: "Purpose of HTML is:", options: ["Structure content", "Style webpage", "Add database", "Create server"], answer: "Structure content" },
    { id: 37, type: "mcq", question: "Tailwind margin class example:", options: ["m-4", "margin:4", "pad-4", "ml-all"], answer: "m-4" },
    { id: 38, type: "mcq", question: "Flexbox is used for:", options: ["Layout alignment", "Styling colors", "Database handling", "Image compression"], answer: "Layout alignment" },
    { id: 39, type: "mcq", question: "JS function printing Hello:", options: ["function hi(){console.log('Hello')}", "Hello.print()", "show('Hello')", "function Hello(){}"], answer: "function hi(){console.log('Hello')}" },
    { id: 40, type: "mcq", question: "req.body contains:", options: ["Data from client", "Server code", "Database result", "HTML content"], answer: "Data from client" },
    { id: 41, type: "mcq", question: "Simple GET route is:", options: ["app.get('/',()=>{})", "get.app()", "route.get()", "app.route.get"], answer: "app.get('/',()=>{})" },
    { id: 42, type: "mcq", question: "A JSON object is:", options: ["Key-value data", "A database", "An image file", "CSS property"], answer: "Key-value data" },
    { id: 43, type: "mcq", question: "Insert one doc in MongoDB:", options: ["db.collection.insertOne()", "insert.doc()", "mongo.add()", "db.pushOne()"], answer: "db.collection.insertOne()" },
    { id: 44, type: "mcq", question: "mongoose.connect() does:", options: ["Connects to MongoDB", "Start server", "Build schema", "Reset database"], answer: "Connects to MongoDB" },
    { id: 45, type: "mcq", question: "Simple Mongoose Schema:", options: ["new Schema({name:String,age:Number})", "schema.create()", "mongo.schema()", "Schema.table()"], answer: "new Schema({name:String,age:Number})" },
    { id: 46, type: "mcq", question: "CRUD stands for:", options: ["Create Read Update Delete", "Copy Read Use Delete", "Create Render Upload Download", "None"], answer: "Create Read Update Delete" },
    { id: 47, type: "mcq", question: "Postman is used for:", options: ["API testing", "Writing CSS", "Hosting app", "Compiling code"], answer: "API testing" },
    { id: 48, type: "mcq", question: "app.listen(3000) means:", options: ["Server running on port 3000", "Database started", "App crashed", "HTML loaded"], answer: "Server running on port 3000" },
    { id: 49, type: "mcq", question: "Collection in MongoDB is:", options: ["Group of documents", "Table", "JSON file", "Folder"], answer: "Group of documents" },
    { id: 50, type: "mcq", question: "PUT vs DELETE:", options: ["Update vs Remove", "Create vs Read", "Insert vs Drop", "Select vs Join"], answer: "Update vs Remove" }
];

export default questions;
