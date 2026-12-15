# Arman Reyes Maloles — Portfolio

A responsive, cinematic personal portfolio built with React, TypeScript, Vite,
Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Validation

```sh
npm run build
npm run lint
```

## Content and contact

Portfolio information, skills, navigation labels, and project details are in
`src/data/portfolio.ts`. The contact form uses native required-field and email
validation, then prepares a message in the visitor's default email application.
It does not send messages through a backend or email service.
