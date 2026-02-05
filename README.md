# React Router SPA Routing Lab – Unit 3

Repository for **hands-on experiments** demonstrating client-side routing in Single Page Applications (SPAs) using **React Router DOM**.

This lab covers basic to intermediate routing concepts as per the Unit-3 Lab Manual:  
**Implementing Routing in Single Page Applications (SPA)**.

All experiments are organized in separate folders: `exp-1` to `exp-3` .

## Experiments Overview

| Exp | Folder   | Title                                      | Main Focus / Components Used                          | Key Learning Outcome                              |
|-----|----------|--------------------------------------------|-------------------------------------------------------|---------------------------------------------------|
| 1   | exp-1    | Basic Client-Side Routing Using React Router | `BrowserRouter`, `Routes`, `Route`                   | Set up routing; switch views without page reload |
| 2   | exp-2    | Navigation Using Link Component            | `Link` component for declarative navigation           | Create navigation menus/links without `<a>` tags |
| 3   | exp-3    | Multi-Page SPA Using Routing               | Multiple components mapped to routes                  | Build a multi-view SPA structure                  |


## Technologies Used
- React (Create React App or Vite)
- React Router DOM v6+
- Node.js & npm
- Modern Web Browser

## Repository Structure (Root)

```
EXPERIMENT_3/
├── exp-1/               ← Basic routing setup
├── exp-2/               ← Navigation with Link
├── exp-3/               ← Multi-page SPA
├── .gitignore
└── README.md
```

## How to Get Started (General)
Each experiment is a standalone React project.

```bash
# For any experiment folder
cd exp-X
npm install
npm start
```
→ Opens at http://localhost:3000 (or Vite port)

Navigate by changing the URL or clicking links (depending on the experiment).

---------------------------------------------------------------------------------------------------

## Experiment 1 – Basic Client-Side Routing Using React Router

**Folder:** `exp-1`

### Aim
To implement basic client-side routing in a Single Page Application using **React Router**, allowing navigation between different views without full page reloads.

### Software Requirements
- Node.js
- React (Create React App or Vite)
- React Router DOM (`npm install react-router-dom`)
- Modern web browser

### Theory
In a Single Page Application (SPA), routing happens on the client side — the browser handles view changes without requesting new HTML pages from the server.  
**React Router** is the standard library for this in React. It uses components like:

- `BrowserRouter` – provides routing context using HTML5 history API
- `Routes` – container for all route definitions
- `Route` – maps a URL path to a React component
- `Link` – creates navigation links (replaces `<a>` tags to avoid reloads)

### Objectives Achieved
- Created a clean SPA structure with multiple pages
- Wrapped the app in `BrowserRouter`
- Defined multiple routes using `Routes` and `Route`
- Added a modern, styled navigation bar using `Link`
- Implemented a consistent layout (navbar + main content + footer)
- Added basic 404 fallback route
- Ensured no page reload occurs during navigation

### Key Components & Features
- **Routing**: `BrowserRouter`, `Routes`, `Route`, `Link`
- **Layout**: Persistent navbar + footer
- **Pages**: Home, About, Contact
- **Styling**: Modern gradient navbar, card-like content, hover effects, responsive-ready
- **404 Handling**: Catches unknown routes

### Features of the Implemented UI
- Beautiful gradient navigation bar with logo and hover effects
- Three main pages: Home, About, Contact
- Smooth transitions between pages (no reload)
- College-themed content (suitable for educational lab)
- Responsive container with shadow cards
- Footer with copyright notice

### How to Run
```bash
cd exp-1
npm install
npm start
```
→ Opens at http://localhost:3000

Try changing URLs manually or clicking the nav links — observe that the page never fully reloads.

### Screenshots 

![alt text](/screenshots/image.png)

![alt text](/screenshots/image-1.png)

![alt text](/screenshots/image-2.png)

### Folder Structure (exp-1)
```
exp-1/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js               ← Main app with router & layout
│   ├── App.css              ← All custom styles (navbar, cards, etc.)
│   ├── index.js             ← Entry point
│   ├── index.css            ← Global body styles
│   ├── Home.js
│   ├── About.js
│   ├── Contact.js
│   └── ...
├── package.json
└── README.md                (optional per-experiment readme)
```

----------------------------------------------------------------------------------------

## Experiment 2 – Navigation Using Link Component

**Folder:** `exp-2`

### Aim
To implement navigation links in a Single Page Application (SPA) using the **React Router** `Link` component, enabling smooth, client-side page transitions without full browser reloads.

### Software Requirements
- Node.js
- React
- React Router DOM (`npm install react-router-dom`)
- Modern web browser

### Theory
The `<a>` tag in HTML causes a full page reload when clicked, which defeats the purpose of a Single Page Application.  
React Router's **`Link`** component replaces `<a>` tags for navigation. It updates the URL and renders the matching component using the browser's History API — all without refreshing the page.  
This creates a fast, native-app-like experience.

### Objectives Achieved
- Imported and used `Link` from `react-router-dom`
- Created a clean, styled navigation bar with multiple links
- Mapped each link to a specific route
- Demonstrated declarative navigation (no manual event handlers needed)
- Built a portfolio-style SPA with themed pages (Home, Profile, Dashboard)
- Added modern styling: green-themed navbar, card layout, hover effects
- Included a profile page with photo, objective, projects, and skills

### Key Components & Features
- **Routing**: `BrowserRouter` (in index.js), `Routes`, `Route`
- **Navigation**: `Link` component for SPA-friendly links
- **Pages**: Home (welcome), Profile (personal portfolio), Dashboard (skills & certifications)
- **Styling**: Centered container, dark green navbar, rounded cards, profile photo layout
- **Responsive-ready** design with flexbox for profile header

### Features of the Implemented UI
- Fixed-width centered layout with soft green theme
- Elegant navigation bar with hover background change
- Three main sections:
  - **Home**: Simple welcome message
  - **Profile**: Photo + name + contact + objective + projects + experience
  - **Dashboard**: Skills, languages, certifications list
- Smooth navigation between pages (no reload)
- Professional portfolio feel suitable for student/lab showcase

### How to Run
```bash
cd exp-2
npm install
npm start
```
→ Opens at http://localhost:3000

Click the navigation links (Home / Profile / Dashboard) — observe instant page changes without browser refresh.

### Screenshots 

![alt text](/screenshots/image-3.png)

![alt text](/screenshots/image-4.png)

![alt text](/screenshots/image-5.png)

### Folder Structure (exp-2)
```
exp-2/
├── node_modules/
├── public/
│   ├── index.html
│   └── assets/
│       └── Untitled design.png     ← profile photo
├── src/
│   ├── App.js                      ← main layout + navigation
│   ├── App.css                     ← all custom styles
│   ├── index.js                    ← BrowserRouter wrapper
│   ├── index.css                   ← global body styles
│   ├── Home.js
│   ├── Profile.js
│   ├── Dashboard.js
│   └── ...
├── package.json
└── README.md
```

---------------------------------------------------------------------------

## Experiment 3 – Multi-Page SPA Using Routing

**Folder:** `exp-3`

### Aim
To create a multi-page Single Page Application (SPA) using client-side routing with **React Router**, mapping multiple components to different routes to build a structured, multi-view application.

### Software Requirements
- Node.js
- React
- React Router DOM (`npm install react-router-dom`)
- Modern web browser

### Theory
A multi-page SPA simulates traditional multi-page websites while maintaining the performance and smoothness of a single-page application.  
**React Router** enables this by:
- Defining multiple `Route` components inside `Routes`
- Mapping each path to a separate React component
- Allowing seamless navigation between "pages" without server requests or full reloads

This experiment builds on previous ones by creating a more structured portfolio-style application with a consistent header/navigation and distinct content views.

### Objectives Achieved
- Created multiple independent page components (Home, Profile, Dashboard)
- Mapped each component to a specific route using `Routes` and `Route`
- Used `NavLink` instead of `Link` to automatically apply active styles to the current page
- Implemented a clean, reusable layout with header + navigation + main content
- Demonstrated a real-world portfolio structure (welcome page, personal profile, skills dashboard)
- Added visual feedback for active navigation using `NavLink` className

### Key Components & Features
- **Routing**: `BrowserRouter` (in index.js), `Routes`, `Route`
- **Navigation**: `NavLink` (with automatic `.active` class support)
- **Pages**:
  - Home: Simple welcome message
  - Profile: Photo + projects + internships
  - Dashboard: Skills, languages, certifications
- **Styling**: Blue header, button-style navigation, card-like content, rounded photo
- **Active link highlighting**: Current page button changes color

### Features of the Implemented UI
- Consistent header with portfolio title and navigation buttons
- Active navigation button highlighted (dark background + white text)
- Centered, clean layout with shadow cards
- Profile page includes photo and concise project/experience list
- Dashboard page shows detailed skills, languages, and certifications
- Responsive-ready container (max-width 900px)

### How to Run
```bash
cd exp-3
npm install
npm start
```
→ Opens at http://localhost:3000

Click the navigation buttons (Home / Profile / Dashboard) or change the URL manually — content updates instantly without page reload. Notice the active button styling.

### Screenshots 

![alt text](/screenshots/image-6.png)

![alt text](/screenshots/image-7.png)

![alt text](/screenshots/image-8.png)

### Folder Structure (exp-3)
```
exp-3/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── Untitled design.jpg       ← profile photo
│   ├── App.js                        ← main layout + routing + NavLink
│   ├── App.css                       ← custom styles (header, buttons, cards)
│   ├── index.js                      ← BrowserRouter wrapper
│   ├── index.css                     ← global body styles
│   ├── Home.js
│   ├── profile.js                    ← Profile page with photo & content
│   ├── Dashboard.js
│   ├── App.test.js
│   └── ...
├── package.json
└── README.md
```
