
# Abubakar Shaikh — Developer Portfolio

**Live Website:** [abubakar-shaikh-portfolio.vercel.app](https://abubakar-shaikh-portfolio.vercel.app/)


A personal developer portfolio built to showcase my professional experience, education, technical skills, and projects. The portfolio focuses on a clean, modern dark interface with simple navigation and interactive components.

## Overview

This portfolio highlights my journey as a Full Stack Developer with a frontend specialization and approximately 3.5 years of experience.

It provides visitors with an overview of my background, the technologies I work with, and the projects I have built.

## Tech Stack

- **Next.js** — React framework and application routing.
- **React** — Component-based UI development.
- **TypeScript** — Type-safe JavaScript.
- **Tailwind CSS** — Utility-first styling.
- **Lucide React** — Icons.
- **clsx** — Conditional class name management.
- **tailwind-merge** — Resolving conflicting Tailwind CSS classes.

## Features

- **Introduction:** Personal introduction, profile avatar, and availability status.
- **Experience:** Professional experience displayed in a timeline format.
- **Education:** Academic background, professional learning experiences, and courses.
- **Projects:** Showcase of selected projects with descriptions, technologies, screenshots, and relevant links.
- **Skills:** Overview of technical skills and technologies.
- **Navigation:** Navigation between portfolio sections with active section highlighting.
- **Interactive Components:** Reusable tabs, project carousel, cards, and navigation links.
- **SEO:** Metadata, sitemap, robots configuration, and custom 404 page.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Project Structure

```text
portfolio/
│
├── app/
│   ├── globals.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── components/
│   ├── Education/
│   │   └── Education.tsx
│   │
│   ├── Experience/
│   │   └── Experience.tsx
│   │
│   ├── Footer/
│   │   └── Footer.tsx
│   │
│   ├── Introduction/
│   │   ├── Avatar/
│   │   └── Introduction.tsx
│   │
│   ├── Navbar/
│   │   └── Navbar.tsx
│   │
│   ├── Projects/
│   │   ├── Card/
│   │   │   └── Card.tsx
│   │   └── Projects.tsx
│   │
│   ├── Skills/
│   │   └── Skills.tsx
│   │
│   ├── SocialLinks/
│   │   └── SocialLinks.tsx
│   │
│   ├── TabSection/
│   │   └── TabSection.tsx
│   │
│   ├── Timeline/
│   │   └── Timeline.tsx
│   │
│   └── UI/
│       ├── Card/
│       │   └── Card.tsx
│       ├── LinkButton/
│       │   └── LinkButton.tsx
│       └── Tabs/
│           └── Tabs.tsx
│
├── constant/
│   ├── education.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── skills.ts
│
├── lib/
│   └── utils.ts
│
├── public/
│   └── images and other static assets
│
├── package.json
└── README.md
```

## Folder Responsibilities

### `app/`

Contains the Next.js App Router entry points and SEO-related files.

- `page.tsx` — Main portfolio homepage.
- `globals.tsx` — Global styles and application-wide styling.
- `not-found.tsx` — Custom 404 page.
- `robots.ts` — Search engine crawling instructions.
- `sitemap.ts` — Sitemap configuration for search engines.

### `components/`

Contains reusable UI components and individual portfolio sections.

- `Education/` — Academic background, professional learning, and courses.
- `Experience/` — Professional experience section.
- `Footer/` — Footer section.
- `Introduction/` — Personal introduction and avatar.
- `Navbar/` — Main navigation.
- `Projects/` — Project showcase and project cards.
- `Skills/` — Technical skills section.
- `SocialLinks/` — Social media and professional links.
- `TabSection/` — Experience and education tab section.
- `Timeline/` — Reusable timeline components.
- `UI/` — Reusable UI elements such as cards, buttons, and tabs.

### `constant/`

Stores static portfolio content separately from the UI components.

- `education.ts` — Education and learning details.
- `experience.ts` — Professional experience details.
- `projects.ts` — Project information.
- `skills.ts` — Technical skills and associated icons.

### `lib/`

Contains shared utilities and helper functions used throughout the application.

### `public/`

Stores static assets such as project screenshots, avatar images, and technology icons.

## Design

The portfolio uses a dark visual theme with a minimal layout, subtle borders, and accent colors. The interface is designed to keep the content readable while giving projects and professional experience the attention they deserve.

## License

This project is intended for personal portfolio use. Feel free to explore the implementation and use it as inspiration for your own portfolio.
