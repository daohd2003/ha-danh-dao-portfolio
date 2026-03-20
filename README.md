# Portfolio - Hà Danh Đạo

A minimalist, modern Single Page Application (SPA) portfolio built with React, Vite, and Tailwind CSS.

## Features

- Dark/Light theme toggle
- English/Vietnamese language support (i18n)
- Responsive design (Mobile-first)
- Smooth image carousel for projects
- Context API for state management

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Context API

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── contexts/
│   │   └── AppContext.jsx       # Theme & Language state management
│   ├── data/
│   │   └── content.js           # Bilingual content data
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx      # With image carousel
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

To customize the content, edit the `src/data/content.js` file with your own information in both English and Vietnamese.

## License

MIT
