import { Module, CodeTemplate } from "../types";

export const MODULES: Module[] = [
  {
    id: "m1",
    title: "The Grand Tour: How Websites Work",
    shortTitle: "1. Foundations",
    description: "Learn the core concepts of clients, servers, and the magic three: HTML, CSS, and JavaScript.",
    iconName: "Compass",
    lessons: [
      {
        id: "l1_1",
        title: "What is a Website, Really?",
        description: "Understand the client, the server, and how files travel across the globe to your browser.",
        content: `### The Magic Behind the Screen

When you type a website address like \`google.com\` and press Enter, a complex sequence of events happens in less than a second:

1. **The Request**: Your browser (the **Client**) acts like a customer in a restaurant. It sends a message across the internet asking for a specific page.
2. **The Server**: A powerful computer somewhere else in the world (the **Server**) receives your request, acts like the kitchen, and packages the files you asked for.
3. **The Response**: The server sends back files written in **HTML**, **CSS**, and **JavaScript**.
4. **The Render**: Your browser takes these raw files and paints them into the interactive website you see on your screen!

#### Key Terms for Beginners
* **Domain Name (URL)**: The easy-to-remember address of a website (e.g., \`google.com\`). It is like a house address.
* **IP Address**: The real, numerical address of a server (e.g., \`142.250.190.46\`). It's like the GPS coordinates of that house.
* **Hosting**: Renting space on a server to keep your website's files so anyone can visit them 24/7.`,
        analogy: {
          title: "The Restaurant Analogy",
          concept: "Client-Server Architecture",
          comparison: "The browser is the **customer** ordering food. The Internet is the **waiter** carrying the order. The Server is the **chef in the kitchen** preparing the recipe. The HTML, CSS, and JS files are the **delicious plate** served to you."
        }
      },
      {
        id: "l1_2",
        title: "The Holy Trinity of Web Tech",
        description: "Discover the distinct roles of HTML, CSS, and JavaScript in shaping the web.",
        content: `### HTML, CSS, and JavaScript: Working Together

Every modern website is built using three core technologies. Each has a highly specific job:

1. **HTML (HyperText Markup Language)**
   * **The Skeleton**: Defines the structure, text, images, and layout of the page.
   * *Example*: "Put a heading here, a paragraph here, and a button at the bottom."

2. **CSS (Cascading Style Sheets)**
   * **The Wardrobe / Design**: Controls the visual presentation. It decides colors, fonts, margins, backgrounds, and layout alignment.
   * *Example*: "Make the heading font size 24px, the background color deep blue, and center the button."

3. **JavaScript (JS)**
   * **The Brains / Interaction**: Adds dynamic behavior. It responds to user actions, handles math, fetches data, and updates pages on the fly.
   * *Example*: "When the user clicks this button, play a sound and turn the screen dark."`,
        analogy: {
          title: "The House Analogy",
          concept: "Web Technologies",
          comparison: "**HTML** is the concrete beams, the brick walls, and the room dividers. **CSS** is the paint colors, wallpaper, curtains, and lighting. **JavaScript** is the smart switches, the working plumbing, and the automatic garage door."
        }
      }
    ],
    quiz: [
      {
        id: "q1_1",
        question: "What is the primary role of HTML in building a website?",
        options: [
          "To store user passwords on a secure database",
          "To design the visual layout, fonts, and colors of the page",
          "To define the raw structure and content of the page",
          "To add complex animations and interactive click events"
        ],
        correctAnswer: 2,
        explanation: "HTML stands for HyperText Markup Language. It acts as the skeleton of the website, defining what text, headings, images, and links go where."
      },
      {
        id: "q1_2",
        question: "Which of the following acts as the 'Client' in web architecture?",
        options: [
          "The database hosting your files",
          "Your web browser (like Google Chrome or Safari)",
          "A server computer located in a cloud facility",
          "The physical fiber-optic cables under the ocean"
        ],
        correctAnswer: 1,
        explanation: "The client is the software or device that requests and renders web pages. Your browser is the primary client!"
      },
      {
        id: "q1_3",
        question: "If HTML is a building's bricks, what is JavaScript?",
        options: [
          "The house's electrical wiring, light switches, and plumbing",
          "The paint color on the walls",
          "The land the house is built on",
          "The blueprint paper the design is drawn on"
        ],
        correctAnswer: 0,
        explanation: "JavaScript is the functional layer of the web, controlling dynamic actions like what happens when you flip a switch (click a button)."
      }
    ],
    challenge: {
      id: "c1",
      title: "Write Your First Web Header",
      instruction: "Welcome to the code playground! Let's start by personalizing your website. In the HTML editor tab, locate the heading tag and change its text to say 'Welcome to My First Website!'. When you are done, press 'Validate Code' to see if you succeeded.",
      starterCode: {
        html: `<!-- Modify the text inside the h1 tag below -->
<h1>Hello, World!</h1>
<p>I am learning how to code websites from scratch!</p>`,
        css: `/* This adds elegant styling to your text! */
body {
  font-family: 'Inter', system-ui, sans-serif;
  padding: 40px;
  background-color: #f8fafc;
  color: #1e293b;
  text-align: center;
}

h1 {
  color: #6366f1;
  font-size: 2.5rem;
  margin-bottom: 10px;
}

p {
  color: #64748b;
  font-size: 1.1rem;
}`,
        js: `// No JavaScript needed for this first step!`
      },
      validation: {
        description: "Your heading (h1) tag contains the exact text: 'Welcome to My First Website!'",
        checkFn: (html, css, js) => {
          const cleanHtml = html.replace(/\s+/g, ' ').trim();
          if (cleanHtml.toLowerCase().includes("welcome to my first website!")) {
            return true;
          }
          return "We couldn't find 'Welcome to My First Website!' inside your HTML. Make sure you edited the text between <h1> and </h1> exactly, including capitalization!";
        }
      },
      solutionHint: "Locate the line `<h1>Hello, World!</h1>` in the HTML tab, and replace `Hello, World!` with `Welcome to My First Website!`."
    }
  },
  {
    id: "m2",
    title: "HTML: Building the Skeleton",
    shortTitle: "2. HTML Skeleton",
    description: "Learn how to use tags, attributes, and image sources to structure a beautiful personal content card.",
    iconName: "FileText",
    lessons: [
      {
        id: "l2_1",
        title: "Anatomy of an HTML Tag",
        description: "Master the structure of elements, content, tags, and attributes.",
        content: `### Elements and Attributes Explained

HTML uses tags enclosed in angle brackets (\`< >\`) to mark up text. An HTML **element** is usually composed of:

1. **An Opening Tag**: e.g., \`<h1>\`
2. **Content**: e.g., \`Welcome to my world\`
3. **A Closing Tag**: e.g., \`</h1>\` (notice the forward slash!)

Combined together, it looks like: \`<h1>Welcome to my world</h1>\`

#### Attributes: Giving Tags Superpowers
Attributes provide extra information about an element. They always live inside the *opening tag* and look like \`name=\"value\"\`:

* **Source (\`src\`)**: Used on images to tell the browser where the image file lives.
  * \`<img src=\"https://example.com/photo.jpg\" />\` (Note: image tags don't need content, so they are self-closing!)
* **Hyperlink Reference (\`href\`)**: Used on anchor links (\`<a>\`) to point to another URL.
  * \`<a href=\"https://google.com\">Go to Google</a>\``,
        analogy: {
          title: "The Cargo Container Analogy",
          concept: "HTML Elements",
          comparison: "The tag \`<div>\` is like an empty **cardboard shipping container**. The attributes are the **shipping labels** pasted on the outside telling you what it is, and the contents inside are the **items** you packed."
        }
      },
      {
        id: "l2_2",
        title: "Core HTML Tags to Remember",
        description: "Meet the daily workhorses: paragraphs, links, list items, and divisions.",
        content: `### Your HTML Toolbelt

Here are the elements you will use on 99% of your web development journey:

| Tag | Purpose | Example |
|---|---|---|
| \`<h1>\` to \`<h6>\` | Headings (1 is biggest, 6 is smallest) | \`<h1>My Title</h1>\` |
| \`<p>\` | Standard text paragraphs | \`<p>Hello there!</p>\` |
| \`<a>\` | Anchor links to other pages | \`<a href=\"url\">Link</a>\` |
| \`<img>\` | Image displays (needs \`src\` & \`alt\`) | \`<img src=\"logo.png\" alt=\"Logo\" />\` |
| \`<ul>\` / \`<ol>\` | Unordered (bulleted) or Ordered (numbered) lists | \`<ul><li>Item</li></ul>\` |
| \`<li>\` | List items (inside \`<ul>\` or \`<ol>\`) | \`<li>Apples</li>\` |
| \`<div>\` | A division/container used to group elements together | \`<div><p>Text</p></div>\` |
| \`<button>\` | An interactive click button | \`<button>Click me</button>\` |`,
        analogy: {
          title: "The Book Analogy",
          concept: "HTML Layout",
          comparison: "\`<h1>\` is the title on the cover. \`<h2>\` are chapter titles. \`<p>\` are the body sentences. \`<div>\` is like grouping chapters into 'Volume 1' and 'Volume 2'."
        }
      }
    ],
    quiz: [
      {
        id: "q2_1",
        question: "How do you properly write an anchor link in HTML?",
        options: [
          "<link to='https://google.com'>Google</link>",
          "<a href='https://google.com'>Google</a>",
          "<a>https://google.com</a>",
          "<a src='https://google.com'>Google</a>"
        ],
        correctAnswer: 1,
        explanation: "Anchor tags use the 'href' (hypertext reference) attribute to point to the URL, and are closed with </a>."
      },
      {
        id: "q2_2",
        question: "Which HTML element is used for a self-contained image and does not require a closing tag?",
        options: [
          "<img>",
          "<picture></picture>",
          "<image>",
          "<photo></photo>"
        ],
        correctAnswer: 0,
        explanation: "<img> is a self-closing tag. It only needs attributes like 'src' and 'alt' and does not enclose text content, so it doesn't need a separate closing tag."
      },
      {
        id: "q2_3",
        question: "Why do we use the 'alt' attribute on an <img> tag?",
        options: [
          "To change the size of the image on the screen",
          "To load a high-definition alternative video",
          "To provide descriptive backup text for screen readers or if the image fails to load",
          "To apply dark mode styling automatically to the image"
        ],
        correctAnswer: 2,
        explanation: "The 'alt' (alternative) attribute is vital for accessibility! Visually impaired users rely on screen readers to read the alt text, describing what's in the image."
      }
    ],
    challenge: {
      id: "c2",
      title: "Add a Profile Picture",
      instruction: "Let's build a personal card! Your objective is to add an image element \`<img>\` representing a user. Inside the HTML editor tab, create an \`<img>\` tag with an \`src\` attribute set to 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' and an \`alt\` set to 'Profile photo'. Place it above the header. Press 'Validate Code' to check.",
      starterCode: {
        html: `<div class="card">
  <!-- TODO: Create your <img> element here! -->
  
  <h2>Jane Doe</h2>
  <p class="role">Front-end Developer</p>
  <p>Building beautiful interactive websites with HTML, CSS, and modern web magic!</p>
</div>`,
        css: `body {
  font-family: 'Inter', sans-serif;
  background-color: #e2e8f0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.card {
  background-color: white;
  border-radius: 16px;
  padding: 30px;
  width: 300px;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
}

img {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #818cf8;
  margin-bottom: 15px;
}

h2 {
  margin: 10px 0 5px 0;
  color: #1e293b;
}

.role {
  color: #6366f1;
  font-weight: 600;
  margin-bottom: 15px;
  font-size: 0.9rem;
}

p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
}`,
        js: `// No JS needed for this skeleton!`
      },
      validation: {
        description: "An <img> tag exists with the src matching 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'",
        checkFn: (html, css, js) => {
          if (!html.toLowerCase().includes("<img")) {
            return "We couldn't find an <img> tag in your HTML. Remember to create one using <img src=\"...\" />!";
          }
          if (!html.includes("photo-1534528741775-53994a69daeb")) {
            return "Your <img> tag exists, but the 'src' attribute doesn't point to the requested Unsplash URL! Make sure you copy and paste it perfectly.";
          }
          return true;
        }
      },
      solutionHint: "Insert `<img src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150\" alt=\"Profile photo\" />` right below `<div class=\"card\">` inside the HTML tab."
    }
  },
  {
    id: "m3",
    title: "CSS: Styling with Colors and Boxes",
    shortTitle: "3. CSS Style",
    description: "Learn selectors, the box model (margins, padding), and flexbox to make beautiful components.",
    iconName: "Palette",
    lessons: [
      {
        id: "l3_1",
        title: "Selectors and Properties",
        description: "How CSS target HTML elements and applies specific design styles.",
        content: `### Writing CSS: Selectors and Declarations

CSS works by **targeting** HTML elements (Selectors) and declaring how they should look (Properties & Values).

\`\`\`css
selector {
  property: value;
}
\`\`\`

#### Selecting Elements
You can target elements in three primary ways:

1. **By Tag Name**: Targets every tag of that type.
   * \`h1 { color: blue; }\`
2. **By Class Name**: Targets elements with a matching \`class=\"...\"\` attribute (starts with a **dot** in CSS).
   * HTML: \`<p class=\"lead-text\">...</p>\`
   * CSS: \`.lead-text { font-weight: bold; }\`
3. **By ID Name**: Targets a single element with a matching \`id=\"...\"\` attribute (starts with a **hashtag** in CSS).
   * HTML: \`<div id=\"special-box\">...</div>\`
   * CSS: \`#special-box { background: red; }\`

> **Note**: For clean design, developers prefer using **Classes** (\`.classname\`) because they are reusable!`,
        analogy: {
          title: "The Address Book Analogy",
          concept: "CSS Selectors",
          comparison: "Tag selectors are like sending mail to **'All Schools'**. Class selectors are like mailing **'All English Teachers'**. ID selectors are like mailing **'The Principal Personally'**."
        }
      },
      {
        id: "l3_2",
        title: "The Box Model (The Space Between)",
        description: "Demystify margins, borders, padding, and content boxes.",
        content: `### Every Element is a Box

When rendering a webpage, your browser treats every HTML element as a rectangular box. The **Box Model** dictates how spacing works:

1. **Content**: The actual text, images, or child elements inside.
2. **Padding**: Transparent space *inside* the element, pushing content away from the border. (Creates breathing room).
3. **Border**: The frame line wrapping the padding and content.
4. **Margin**: Transparent space *outside* the border, pushing other elements away. (Creates gap spacing between different boxes).

#### Visual Comparison:
* Want more space between text and the card's edge? **Increase Padding**.
* Want more distance between Card A and Card B? **Increase Margin**.
* Want a thicker outline? **Increase Border Width**.`,
        analogy: {
          title: "The Picture Frame Analogy",
          concept: "The Box Model",
          comparison: "The **Content** is the photograph. The **Padding** is the decorative white matting board surrounding the photo. The **Border** is the physical wooden frame. The **Margin** is the empty wall space you leave around the frame."
        }
      }
    ],
    quiz: [
      {
        id: "q3_1",
        question: "How do you target elements with a class named 'button' in CSS?",
        options: [
          "#button { }",
          "button { }",
          ".button { }",
          "@button { }"
        ],
        correctAnswer: 2,
        explanation: "Class selectors in CSS are prefixed with a dot (.) like `.button`. Tag selectors have no prefix, and ID selectors are prefixed with a hashtag (#)."
      },
      {
        id: "q3_2",
        question: "What is the difference between Margin and Padding?",
        options: [
          "Margin is spacing inside the border; Padding is spacing outside the border",
          "Margin is spacing outside the border; Padding is spacing inside the border",
          "Margin controls font sizing; Padding controls background colors",
          "There is no difference, they can be used interchangeably"
        ],
        correctAnswer: 1,
        explanation: "Margin pushes other elements away (outside). Padding creates internal space between the border and the elements inside (inside)."
      },
      {
        id: "q3_3",
        question: "Which property is used to create smooth, rounded corners in CSS?",
        options: [
          "border-style: round;",
          "border-radius: 8px;",
          "corner-smoothing: active;",
          "padding-rounded: 10px;"
        ],
        correctAnswer: 1,
        explanation: "The `border-radius` property is used to round the corners of an element. E.g., `border-radius: 50%` makes a square element perfectly circular!"
      }
    ],
    challenge: {
      id: "c3",
      title: "Style the Action Button",
      instruction: "Our profile card button looks flat and generic! Navigate to the CSS editor tab. Modify the styling rule for \`.btn\` to add: a background-color of '#4f46e5' (Indigo), a custom padding of '12px 24px', white text, and a border-radius of '8px'. Press 'Validate Code' to see if your button was upgraded.",
      starterCode: {
        html: `<div class="card">
  <h2>Aesthetic UI Button</h2>
  <p>Style this action button to look like a modern, premium web interface component.</p>
  <button class="btn">Click to Subscribe</button>
</div>`,
        css: `body {
  font-family: 'Inter', sans-serif;
  background-color: #f1f5f9;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  text-align: center;
  max-width: 350px;
}

h2 {
  margin-top: 0;
  color: #0f172a;
}

p {
  color: #475569;
  font-size: 0.95rem;
  margin-bottom: 25px;
}

.btn {
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  /* TODO: Add styles below! */
  
}`,
        js: `// No JS needed!`
      },
      validation: {
        description: ".btn class has background-color containing #4f46e5, border-radius of 8px, and color of white/fff",
        checkFn: (html, css, js) => {
          const cleanCss = css.replace(/\s+/g, '').toLowerCase();
          if (!cleanCss.includes("background-color:#4f46e5") && !cleanCss.includes("background:#4f46e5")) {
            return "Your button is missing the background-color of '#4f46e5'. Check your spelling and hex code!";
          }
          if (!cleanCss.includes("border-radius:8px")) {
            return "Don't forget to round the corners of your button with 'border-radius: 8px;'!";
          }
          if (!cleanCss.includes("padding:12px24px")) {
            return "Make sure you applied 'padding: 12px 24px;' to make your button look spacious!";
          }
          return true;
        }
      },
      solutionHint: "Inside the `.btn` rule in the CSS tab, add:\n`background-color: #4f46e5;` \n`color: white;` \n`padding: 12px 24px;` \n`border-radius: 8px;`"
    }
  },
  {
    id: "m4",
    title: "JavaScript: Making Things Move",
    shortTitle: "4. JS Interactivity",
    description: "Write simple variables, functions, and click events to turn a static card into an interactive app.",
    iconName: "Zap",
    lessons: [
      {
        id: "l4_1",
        title: "The DOM & Event Listeners",
        description: "How JavaScript connects to HTML buttons and listens for user actions.",
        content: `### Connecting JavaScript to HTML

JavaScript doesn't just run in a vacuum; it communicates with your HTML elements through a bridge called the **DOM (Document Object Model)**.

To make a button responsive to clicks, we do three things:

1. **Select the element** using \`document.querySelector()\`:
   * \`const myButton = document.querySelector('.btn');\`
2. **Listen for clicks** using \`addEventListener('click', ...)\`:
   * \`myButton.addEventListener('click', myFunction);\`
3. **Execute code** when clicked:
   * Write a function that changes something on the page, like text or colors!

#### Example: Changing Text
\`\`\`js
const myText = document.querySelector('p');
myText.textContent = "New exciting content!";
\`\`\``,
        analogy: {
          title: "The Smart Speaker Analogy",
          concept: "Event Listeners",
          comparison: "The smart speaker is **listening** constantly (the \`addEventListener\`). When you say the wake-word 'Alexa' (the **click event**), it triggers a pre-programmed **function** (playing your favorite song)."
        }
      },
      {
        id: "l4_2",
        title: "Variables and State",
        description: "How programs remember information like clicks, score points, or mode state.",
        content: `### Storing Data in Variables

To build interactive elements (like a click counter or shopping cart), your code needs to **remember** values. We store these in variables:

* **\`let\`**: Used for variables that can change later.
  * \`let count = 0;\`
* **\`const\`**: Used for variables that stay constant (never change).
  * \`const maxAttempts = 5;\`

#### Building a Simple Counter
Every time the user clicks a button, we can increment our \`count\` variable and display it back on the screen:

\`\`\`js
let clicks = 0;
const button = document.querySelector('button');
const statusText = document.querySelector('.counter-display');

button.addEventListener('click', () => {
  clicks = clicks + 1; // Or clicks++
  statusText.textContent = "Total clicks: " + clicks;
});
\`\`\``,
        analogy: {
          title: "The Scoreboard Analogy",
          concept: "Variables & State",
          comparison: "The score tracker at a basketball match is a **Variable**. Whenever a team scores, the referee clicks a button to add points (increment), changing the visual state shown to the audience."
        }
      }
    ],
    quiz: [
      {
        id: "q4_1",
        question: "Which command would you use to select an HTML element with the class 'title' in JavaScript?",
        options: [
          "document.select('.title')",
          "document.querySelector('.title')",
          "document.getElement('#title')",
          "document.findClass('title')"
        ],
        correctAnswer: 1,
        explanation: "`document.querySelector()` is the modern, powerful standard for selecting elements using standard CSS selector syntax!"
      },
      {
        id: "q4_2",
        question: "How do you listen for clicks on an element in modern JavaScript?",
        options: [
          "element.onClick(doSomething)",
          "element.listen('click')",
          "element.addEventListener('click', doSomething)",
          "element.triggerEvent('click')"
        ],
        correctAnswer: 2,
        explanation: "`addEventListener` takes two main arguments: the event type (in this case, 'click') and the function to run when the event occurs."
      },
      {
        id: "q4_3",
        question: "Which keyword should you use to declare a variable whose value will change (e.g., a counter)?",
        options: [
          "const",
          "let",
          "fixed",
          "static"
        ],
        correctAnswer: 1,
        explanation: "Use `let` for variables that will be reassigned (like score, count, or text). Use `const` for values that should remain constant throughout your program's execution."
      }
    ],
    challenge: {
      id: "c4",
      title: "Unleash the Clicker Spark",
      instruction: "Let's bring this page to life! Go to the JavaScript (JS) tab. We've set up a variable \`count\` and selected the counter label and button. Your task is to complete the function. Inside the click listener, write code to: 1) Increase the variable \`count\` by 1, and 2) Update \`counterLabel.textContent\` to say the new count. Press 'Validate Code' to test it.",
      starterCode: {
        html: `<div class="card">
  <h2>Super Clicker!</h2>
  <p>Tap the button below to trigger dynamic JavaScript execution.</p>
  
  <div class="counter-bubble" id="counter-val">0</div>
  <button id="click-btn">Tap to Increment</button>
</div>`,
        css: `body {
  font-family: 'Inter', sans-serif;
  background-color: #faf5ff;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.card {
  background: white;
  padding: 35px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.1);
  text-align: center;
  max-width: 320px;
}

h2 { color: #5b21b6; margin-top: 0; }

p { color: #6b7280; font-size: 0.9rem; margin-bottom: 25px; }

.counter-bubble {
  font-size: 3.5rem;
  font-weight: 800;
  color: #7c3aed;
  margin-bottom: 20px;
  transition: transform 0.1s ease;
}

button {
  background-color: #7c3aed;
  color: white;
  border: none;
  padding: 14px 28px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.4);
}

button:active {
  transform: scale(0.96);
}`,
        js: `let count = 0;
const counterLabel = document.querySelector('#counter-val');
const clickBtn = document.querySelector('#click-btn');

clickBtn.addEventListener('click', () => {
  // TODO: 1) Increment count by 1
  // TODO: 2) Update the counterLabel text to display the count
  
});`
      },
      validation: {
        description: "The JS listener increments count (e.g. count++ or count = count + 1) and updates counterLabel.textContent to 'count' or matching expression",
        checkFn: (html, css, js) => {
          const cleanJs = js.replace(/\s+/g, '').toLowerCase();
          if (!cleanJs.includes("count++") && !cleanJs.includes("count=count+1") && !cleanJs.includes("count+=1")) {
            return "We couldn't find code incrementing the 'count' variable. Use `count++` or `count = count + 1;`!";
          }
          if (!cleanJs.includes("counterlabel.textcontent=")) {
            return "Make sure you update the label text by assigning a new value to `counterLabel.textContent` inside your click listener!";
          }
          return true;
        }
      },
      solutionHint: "Inside the event listener, add:\n`count++;` \n`counterLabel.textContent = count;`"
    }
  },
  {
    id: "m5",
    title: "Going Live: Deploying to the World",
    shortTitle: "5. Publish Site",
    description: "Learn how to take your files and publish them online for free, sharing your link with friends.",
    iconName: "Globe",
    lessons: [
      {
        id: "l5_1",
        title: "Creating Your Files Locally",
        description: "How to set up VS Code and save your index.html, style.css, and app.js files.",
        content: `### From Playground to Your Computer

Now that you've coded inside this guide, you might wonder: **How do I do this on my own laptop?**

1. **Install an Editor**: Download **VS Code** (Visual Studio Code). It's the free, gold-standard editor used by professional engineers.
2. **Create a Folder**: Make a new folder on your computer named \`my-website\`.
3. **Save Three Files**: Open VS Code, and create three distinct files inside that folder:
   * \`index.html\` (Paste your HTML here)
   * \`style.css\` (Paste your CSS here)
   * \`app.js\` (Paste your JavaScript here)
4. **Link Them Together**: To tell \`index.html\` to use your CSS and JS, add these lines:
   * **Link CSS**: Paste inside the \`<head>\` tag:
     \`<link rel=\"stylesheet\" href=\"style.css\">\`
   * **Link JS**: Paste right before the closing \`</body>\` tag:
     \`<script src=\"app.js\"></script>\`
5. **Open It**: Simply double-click \`index.html\` to view your work running locally inside your browser!`,
        analogy: {
          title: "The Construction Site Analogy",
          concept: "Local Environment",
          comparison: "Coding in a playground is like building on a **Lego board**. Coding locally on your laptop is like having your **own empty plot of land** where you get to assemble full-sized bricks and plumbing yourself."
        }
      },
      {
        id: "l5_2",
        title: "Hosting for Free (No Credit Card Required!)",
        description: "Publish your page live on the internet using Netlify or GitHub Pages in 2 minutes.",
        content: `### Launching Your Site Live

Once your local files are saved, they only exist on your hard drive. To let anyone visit, you need to put them on a host server. Thanks to modern hosting services, this is **100% free** and takes seconds!

#### Method 1: Netlify Drop (Easiest - Drag and Drop)
1. Visit [Netlify Drop](https://app.netlify.com/drop).
2. Take your \`my-website\` folder containing your index.html, CSS, and JS files.
3. Drag and drop the folder into the big upload box on Netlify.
4. *Boom!* Netlify immediately uploads your folder, hosts it, and gives you a live public URL (e.g., \`https://sparkly-donut-1234.netlify.app\`) that you can send to anyone!

#### Method 2: GitHub Pages (Professional - Direct from Git)
1. Create a free account on [GitHub](https://github.com).
2. Create a new "Repository" (think of it as a cloud folder) and upload your files.
3. Go to **Settings > Pages** on your repo, select the \`main\` branch, and click Save.
4. Within 1 minute, GitHub hosts your site at \`https://username.github.io/repository-name\`!`,
        analogy: {
          title: "The Book Publishing Analogy",
          concept: "Hosting & Deployment",
          comparison: "Saving files on your computer is like writing a book in a personal notebook hidden under your mattress. **Hosting** is like sending your manuscript to a bookstore where it gets placed on public shelves for anyone to read."
        }
      }
    ],
    quiz: [
      {
        id: "q5_1",
        question: "Which of these lines should you put inside your index.html <head> to load a file named 'style.css'?",
        options: [
          "<css src='style.css'>",
          "<link rel='stylesheet' href='style.css'>",
          "<a href='style.css'>Load Design</a>",
          "<style loader='style.css' />"
        ],
        correctAnswer: 1,
        explanation: "The HTML `<link>` tag connects the external stylesheet to your HTML skeleton. It requires the `rel='stylesheet'` attribute and the path to the file in `href`."
      },
      {
        id: "q5_2",
        question: "What is Netlify Drop used for?",
        options: [
          "Buying custom web domains like .com or .org",
          "A service to drag-and-drop your web folder to host it publicly for free",
          "A tool to run database servers for complex financial apps",
          "An email manager for marketing campaigns"
        ],
        correctAnswer: 1,
        explanation: "Netlify Drop is an awesome, free tool! You simply drag and drop your local folder containing index.html, style.css, and app.js, and they deploy it in seconds."
      },
      {
        id: "q5_3",
        question: "Why should you name your primary HTML file exactly 'index.html'?",
        options: [
          "Because computers cannot read capital letters",
          "Because search engines will fine you if you don't",
          "Because web servers automatically look for 'index.html' as the default homepage of a folder",
          "It is just a recommendation, 'home.html' works better on servers"
        ],
        correctAnswer: 2,
        explanation: "By global web standards, web servers look for `index.html` as the default starting page. If you name it anything else, visitors will get a directory listing or a 404 error!"
      }
    ],
    challenge: {
      id: "c5",
      title: "Add a Developer Signature",
      instruction: "Congratulations, you are ready to publish! Let's add a final personal touch to make this card truly yours. Locate the <footer> element in the HTML. Add a copyright text line like 'Copyright © 2026 yourName. Built with pride!' inside the footer element. Press 'Validate Code' to verify your graduation signature!",
      starterCode: {
        html: `<div class="portfolio-card">
  <div class="header">
    <div class="badge">PRO GRADUATE</div>
    <h1>Future Web Wizard</h1>
  </div>
  
  <p class="desc">I have mastered HTML structure, CSS styling, and JavaScript interaction in this interactive beginners guide!</p>
  
  <div class="stats">
    <div class="stat-box"><strong>5 / 5</strong><span>Modules Completed</span></div>
    <div class="stat-box"><strong>15 / 15</strong><span>Quiz Scores</span></div>
  </div>
  
  <!-- TODO: Locate this footer and add your signature! -->
  <footer>
    
  </footer>
</div>`,
        css: `body {
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #1e1b4b, #311042);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  color: #e0e7ff;
}

.portfolio-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 40px;
  border-radius: 24px;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
}

.header {
  margin-bottom: 25px;
}

.badge {
  background: linear-gradient(90deg, #6366f1, #a855f7);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 100px;
  display: inline-block;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

h1 {
  font-size: 2rem;
  margin: 0;
  color: white;
}

.desc {
  color: #c7d2fe;
  line-height: 1.6;
  font-size: 0.95rem;
  margin-bottom: 30px;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 30px;
}

.stat-box {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 15px;
  border-radius: 12px;
}

.stat-box strong {
  display: block;
  font-size: 1.5rem;
  color: #f472b6;
}

.stat-box span {
  font-size: 0.75rem;
  color: #94a3b8;
}

footer {
  font-size: 0.8rem;
  color: #818cf8;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
}`,
        js: `// Congratulations on finishing the curriculum! Feel free to customize!`
      },
      validation: {
        description: "The HTML <footer> contains text with the word 'copyright' or 'built with pride'",
        checkFn: (html, css, js) => {
          const cleanHtml = html.toLowerCase();
          const footerMatch = cleanHtml.match(/<footer>([\s\S]*?)<\/footer>/);
          if (!footerMatch) {
            return "Make sure you didn't delete the <footer> tag! It is needed for your signature.";
          }
          const content = footerMatch[1].trim();
          if (content.length < 5) {
            return "The <footer> is still empty! Add your copyright or graduation signature inside it.";
          }
          if (!content.includes("copyright") && !content.includes("built") && !content.includes("©")) {
            return "Add a professional copyright line inside the footer tag (e.g. including 'Copyright', '©', or 'Built with pride').";
          }
          return true;
        }
      },
      solutionHint: "Inside the HTML tab, look at the bottom for `<footer>` and `</footer>`. Insert `Copyright © 2026. Built with pride!` right in between them."
    }
  }
];

export const TEMPLATES: CodeTemplate[] = [
  {
    id: "t_empty",
    name: "Blank Canvas",
    description: "Start coding your own website completely from scratch.",
    iconName: "File",
    html: `<!-- Type your HTML structure here -->
<div class="content">
  <h1>My Brand New Site</h1>
  <p>Ready to make history.</p>
</div>`,
    css: `/* Style your website here */
body {
  font-family: 'Inter', system-ui, sans-serif;
  margin: 0;
  padding: 40px;
  background-color: #0f172a;
  color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.content {
  text-align: center;
  padding: 30px;
  border: 1px dashed #334155;
  border-radius: 12px;
}`,
    js: `// Write your interactive code here!`
  },
  {
    id: "t_portfolio",
    name: "Professional Portfolio bio",
    description: "A gorgeous bio card with responsive links and click counting highlights.",
    iconName: "User",
    html: `<div class="profile-card">
  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" alt="Avatar" class="avatar" />
  <h1>Alex Rivers</h1>
  <p class="headline">Creative UI Designer & Developer</p>
  
  <p class="bio">Creating digital worlds using lightweight, semantic markup and modern micro-animations.</p>
  
  <div class="skills-grid">
    <span class="skill-tag">HTML5</span>
    <span class="skill-tag">CSS3 Grid</span>
    <span class="skill-tag">Flexbox</span>
    <span class="skill-tag">Vanilla JS</span>
  </div>
  
  <div class="actions">
    <button id="like-btn" class="primary-btn">👍 <span id="like-count">0</span> Likes</button>
    <a href="mailto:alex@example.com" class="secondary-btn">Let's Chat</a>
  </div>
</div>`,
    css: `body {
  font-family: 'Inter', system-ui, sans-serif;
  background-color: #fafafa;
  margin: 0;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: #171717;
}

.profile-card {
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 20px;
  padding: 40px 30px;
  width: 320px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}

.avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f4f4f5;
  margin-bottom: 20px;
}

h1 {
  font-size: 1.5rem;
  margin: 0 0 5px 0;
  font-weight: 700;
}

.headline {
  font-size: 0.88rem;
  color: #4f46e5;
  font-weight: 600;
  margin: 0 0 20px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.bio {
  font-size: 0.9rem;
  color: #52525b;
  line-height: 1.5;
  margin-bottom: 25px;
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-bottom: 30px;
}

.skill-tag {
  background-color: #f4f4f5;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  color: #3f3f46;
  font-weight: 500;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.primary-btn {
  background-color: #18181b;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 0;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: transform 0.1s;
}

.primary-btn:active {
  transform: scale(0.95);
}

.secondary-btn {
  border: 1px solid #e5e5e5;
  background-color: white;
  color: #18181b;
  text-decoration: none;
  border-radius: 10px;
  padding: 10px 0;
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.secondary-btn:hover {
  background-color: #fafafa;
}`,
    js: `// Live Interaction code
let likes = 0;
const likeBtn = document.querySelector('#like-btn');
const likeCount = document.querySelector('#like-count');

likeBtn.addEventListener('click', () => {
  likes++;
  likeCount.textContent = likes;
  
  // Make the card wiggle slightly!
  const card = document.querySelector('.profile-card');
  card.style.transform = 'scale(1.02)';
  setTimeout(() => {
    card.style.transform = 'scale(1)';
  }, 100);
});`
  },
  {
    id: "t_game",
    name: "Interactive Coin Clicker",
    description: "An arcade mini-game showing how JS variables turn static layouts into gaming interfaces.",
    iconName: "Flame",
    html: `<div class="game-container">
  <div class="score-board">
    <h2>COINS: <span id="score-val">0</span></h2>
  </div>
  
  <div class="coin-area">
    <button id="coin-btn" class="coin">🪙</button>
  </div>
  
  <button id="upgrade-btn" class="upgrade-btn" disabled>
    Buy Golden Bucket (Cost: 15)
  </button>
  <p class="status-msg">Click the coin to start earning gold!</p>
</div>`,
    css: `body {
  font-family: 'Courier New', Courier, monospace;
  background-color: #1e1e24;
  color: #fff;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.game-container {
  background-color: #2a2a35;
  border: 4px solid #fcd34d;
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  width: 320px;
}

.score-board h2 {
  color: #fcd34d;
  font-size: 2rem;
  margin: 0 0 20px 0;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.coin-area {
  margin: 30px 0;
}

.coin {
  font-size: 5rem;
  background: none;
  border: none;
  cursor: pointer;
  outline: none;
  transition: transform 0.05s ease;
  padding: 0;
}

.coin:active {
  transform: scale(0.85) rotate(-5deg);
}

.upgrade-btn {
  background-color: #4b5563;
  color: #9ca3af;
  border: none;
  padding: 12px;
  width: 100%;
  font-weight: bold;
  border-radius: 8px;
  cursor: not-allowed;
  font-size: 0.85rem;
  margin-bottom: 15px;
}

.upgrade-btn.active {
  background-color: #fcd34d;
  color: #1e1e24;
  cursor: pointer;
}

.status-msg {
  color: #a1a1aa;
  font-size: 0.8rem;
  margin: 0;
}`,
    js: `let coins = 0;
let multiplier = 1;
const coinBtn = document.querySelector('#coin-btn');
const scoreVal = document.querySelector('#score-val');
const upgradeBtn = document.querySelector('#upgrade-btn');
const statusMsg = document.querySelector('.status-msg');

coinBtn.addEventListener('click', () => {
  coins += multiplier;
  scoreVal.textContent = coins;
  
  // Check if upgrade can be bought
  if (coins >= 15 && multiplier === 1) {
    upgradeBtn.disabled = false;
    upgradeBtn.classList.add('active');
    statusMsg.textContent = "You have enough coins for an upgrade!";
  }
});

upgradeBtn.addEventListener('click', () => {
  if (coins >= 15) {
    coins -= 15;
    multiplier = 3;
    scoreVal.textContent = coins;
    
    upgradeBtn.disabled = true;
    upgradeBtn.classList.remove('active');
    upgradeBtn.textContent = "Golden Bucket Active! (+3)";
    statusMsg.textContent = "Awesome! Each click now yields 3 coins!";
  }
});`
  }
];
