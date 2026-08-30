# CodeCraft Solutions

## Individual Assignment

A professional two-page responsive web application developed using React JS, JavaScript, HTML and CSS.

## Project Description

CodeCraft Solutions is a modern digital technology website designed to provide professional web development, UI/UX design and digital solutions.

The application consists of two main pages:

- Home Page
- Contact Page

The website is designed to be responsive and accessible on desktop, tablet and mobile devices.

## Features

### Home Page

The Home page includes:

- Responsive header and navigation menu
- Hero section with an introduction
- About section
- Company statistics
- Three professional services
- Call-to-action section
- Footer

### Contact Page

The Contact page includes:

- Contact information
- Full Name field
- Email Address field
- Phone Number field
- Subject field
- Message field
- Submit button
- Form validation
- Error messages
- Successful submission confirmation

## React Requirements Demonstrated

This project demonstrates the following React concepts:

- Functional Components
- JSX
- Props
- useState
- useEffect
- Form Handling
- Component Composition
- React Router

## Reusable Components

The application uses reusable components including:

- Header
- Footer
- ServiceCard
- Home
- Contact

The ServiceCard component uses props to display different services without repeating the same code.

## Form Validation

JavaScript and React event handling are used to validate the contact form.

The form checks:

- Full Name
- Email Address
- Phone Number
- Subject
- Message

Appropriate error messages are displayed when invalid information is entered.

The form uses `event.preventDefault()` so that successful submission does not refresh the page.

## Responsive Design

CSS media queries are used to make the website responsive across:

- Desktop
- Tablet
- Mobile

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React JS
- React Router
- Vite
- Git
- GitHub

## Project Structure

```text
vite-project
│
├── public
│   └── images
│
├── src
│   ├── components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ServiceCard.jsx
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js