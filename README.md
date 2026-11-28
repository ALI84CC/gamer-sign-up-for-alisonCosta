# Frontend Mentor - Gamer sign-up form solution

This is a solution to the [Gamer sign-up form challenge on Frontend Mentor](https://frontendmentor.io). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Fill in the form with a callsign, email, password, and password confirmation, and accept the terms
- Receive real-time validation messages on blur and keystroke for invalid inputs, empty fields, password length/mismatch, and unchecked terms
- Show and hide each password using the eye toggle button
- See a dynamic password strength meter update as they type (Weak, Fair, Good, Strong)
- See a loading ("Transmitting...") state on the button while the form submits, followed by a success message
- Complete the entire form using only their keyboard with full screen reader accessibility
- View the optimal layout depending on their device's screen size

### Links

- Solution URL: [https://github.com/ALI84CC/gamer-sign-up-for-alisonCosta](https://github.com/ALI84CC/gamer-sign-up-for-alisonCosta)

## My process

### Built with

- Semantic HTML5 & Accessible Form Attributes (`aria-live`, `aria-invalid`, labels)
- [React](https://reactjs.org) - UI Library
- [TypeScript](https://typescriptlang.org) - Static Typing
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [Vite](https://vitejs.dev) - Frontend Tooling
- Mobile-first workflow

### What I learned

Building the NEONCORE sign-up form was a great opportunity to practice complex form state management and validation rules in React with TypeScript. Key takeaways include:

- **Validation Timing:** Implementing validation that triggers on blur (`onBlur`) only after a field has been touched, and then re-validates on every keystroke (`onChange`) once an error appears, creating a smooth user experience.
- **Password Strength Logic:** Building a scoring algorithm to evaluate password complexity (length, uppercase, lowercase, numbers, and symbols) and dynamically updating the visual meter.
- **Accessibility:** Ensuring all inputs, validation hints, error alerts, and the transmitting/success states are properly announced to screen readers and navigable via keyboard.

### Continued development

I plan to continue refining my TypeScript skills for custom hooks (`useSignUpForm`), exploring form libraries like React Hook Form with Zod for schema validation, and deepening my knowledge of accessible UI patterns.

### AI Collaboration

For this project, I collaborated with Google's Gemini as a code review and architecture partner, discussing component separation, TypeScript typing for form events, and Tailwind CSS styling strategies.

## Author

- GitHub - [ALI84CC](https://github.com/ALI84CC)
- Frontend Mentor - [@ALI84CC](https://frontendmentor.io)
