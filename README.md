# CV Builder

[LIVE LINK](https://cv-builder-gules-gamma.vercel.app/)

A simple and interactive CV Builder built with React. It allows users to create a resume by filling out a form and instantly previewing the result. Users can add or remove work experience and education entries, edit their personal information, and download the finished resume as a PDF.

This project was developed as part of [The Odin Project](https://www.theodinproject.com/) curriculum.

## Features

- **Live Preview:** See your resume update instantly as you edit the form.
- **Personal Information:** Add your name, email, phone number, age, address, and professional summary.
- **Work Experience:** Add multiple work experience entries, including position, company, employment dates, and responsibilities.
- **Education:** Add multiple education entries, including course and institution details.
- **Dynamic Sections:** Add and remove work experience and education entries whenever needed.
- **PDF Export:** Download your resume as a PDF document in A4 format.
- **Responsive Preview:** The resume preview automatically scales to fit the available space while preserving its proportions.

## Built With

- React
- JavaScript (ES6+)
- CSS
- [@react-pdf/renderer](https://react-pdf.org/) — PDF generation.

## Concepts and Features Practiced

This project was an opportunity to practice and apply several fundamental React and JavaScript concepts:

- **React Components:** Breaking the application into reusable and maintainable components.
- **Props:** Passing data and callback functions between parent and child components.
- **State Management with `useState`:** Managing the resume data and keeping the UI synchronized with user input.
- **Controlled Components:** Handling form inputs through React state.
- **Lifting State Up:** Keeping the resume data in a common parent component so that both the editor and preview share the same source of truth.
- **Immutable State Updates:** Using spread syntax, `map()`, and `filter()` to update nested objects and arrays without mutating the original state.
- **Dynamic Rendering:** Using conditional rendering and array methods to display resume sections and entries based on the current data.
- **Unique IDs:** Using `crypto.randomUUID()` to assign unique identifiers to dynamically created entries.
- **React Hooks:** Using `useEffect` and `useRef` to manage the preview's responsive scaling behavior.
- **CSS Layout and Styling:** Using Flexbox and CSS positioning to build the editor and resume preview layout.
- **Third-Party Libraries:** Integrating `@react-pdf/renderer` to generate downloadable PDF documents.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-folder>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Project Background

This application was built as part of **The Odin Project's React curriculum**, with the goal of strengthening my understanding of React fundamentals and building an interactive application from scratch.

Rather than focusing only on the final result, the project provided practical experience with component architecture, state management, controlled forms, dynamic data rendering, and integrating external libraries.

## Future Improvements

- Improve the UX of adding work experience and education entries.
- Display newly created forms above existing entries.
- Improve form navigation when managing multiple entries.
- Review responsive layout and accessibility.
