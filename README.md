<div align="center">

<img src="./public/screenshots/hero.png" alt="Off the Shelf homepage" width="100%" />

# 📚 Off the Shelf

### A living record of challenged stories—and what you can do.

An interactive civic-data experience about book bans, challenged stories, and the freedom to read across the United States.

![Next.js](https://img.shields.io/badge/Next.js-16-211d1b?style=flat-square)
![React](https://img.shields.io/badge/React-19-8d153a?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-f4cfe0?style=flat-square)

</div>

## 🌷 About

Book-challenge information is often scattered across databases, news articles, school-board records, and advocacy websites.

**Off the Shelf** brings those resources together in one approachable experience—combining data visualization, storytelling, challenged literature, and practical tools for local action.

The goal is not only to show where censorship is happening, but to help visitors understand what they can do next.

## ✨ Explore the project

### See activity across the United States

<img src="./public/screenshots/map.png" alt="Interactive United States book challenge map" width="100%" />

The map separates documented public-school bans from broader reported challenges. Missing information is never presented as zero, and every state links to a dedicated profile.

### Pick up a challenged story

<img src="./public/screenshots/bookshelf.png" alt="Book record opened from the interactive bookshelf" width="100%" />

The visual bookshelf includes dozens of frequently challenged titles. Visitors can search, filter, open detailed book records, find library copies, and build a shareable reading list.

### Turn information into action

<img src="./public/screenshots/action-center.png" alt="Off the Shelf civic action center" width="100%" />

The action center helps visitors find representatives and public meetings, report a local challenge, prepare public comments, and generate an advocacy letter.

## 💌 Features

- 🗺️ Two-lens interactive United States map
- 📖 Multi-shelf challenged-book library
- 🔎 Search and topic filters
- ⭐ Device-local reading lists
- 🔗 Shareable reading-list links
- 📍 Individual state profiles
- 🕰️ American censorship timeline
- 🧾 Transparent sources and methodology
- 🏛️ Representative and meeting resources
- ✍️ Advocacy letter generator
- 📣 Local challenge-reporting tools
- ⌨️ Keyboard-accessible interactions
- 📱 Responsive mobile and desktop layouts

## 📊 Data and methodology

Off the Shelf distinguishes among a **challenge**, **restriction**, and **ban**.

Counts vary by source, reporting period, institution type, and methodology. Many challenges are never reported, so missing data is not treated as evidence that no activity occurred.

Primary information and definitions come from:

- [PEN America Book Ban Index](https://pen.org/book-bans/pen-america-book-ban-index-data/)
- [PEN America 2024–25 Index](https://pen.org/book-bans/pen-america-index-of-school-book-bans-2024-2025/)
- [American Library Association](https://www.ala.org/bbooks)
- [ALA State of America’s Libraries Report](https://www.ala.org/news/state-americas-libraries-report-2025)
- [USAGov Elected Officials Directory](https://www.usa.gov/elected-officials/)
- [Unite Against Book Bans](https://uniteagainstbookbans.org/)

## 🎨 Design direction

The visual system draws from editorial collage, archival library materials, print activism, hand-drawn typography, vintage civic publications, and the project’s original illustrated concept.

The Capitol photograph is based on *Front View of the United States Capitol in 2019*, available under the CC0 public-domain dedication through Wikimedia Commons.

Book summaries, interface copy, layout, and interactions were created specifically for this project.

## 🛠️ Built with

- Next.js
- React
- TypeScript
- CSS
- Dynamic routes
- Browser local storage
- Accessible semantic HTML

## 💻 Run locally

Node.js 22 or newer is recommended.

```bash
git clone YOUR-GITHUB-REPOSITORY-URL
cd off-the-shelf
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🚀 Production build

```bash
npm run build
npm start
```

## 🗂️ Project structure

```text
app/
├── page.tsx                 Main interactive experience
├── globals.css              Visual system and responsive layouts
├── layout.tsx               Metadata and root layout
├── state-data.ts            Curated state snapshots
├── case-lab.tsx             Research and community features
├── tools-hub.tsx            Civic-action tools
└── states/
    └── [state]/
        └── page.tsx         Individual state profiles

public/
├── screenshots/
│   ├── hero.png
│   ├── map.png
│   ├── bookshelf.png
│   └── action-center.png
├── capitol.jpg
├── favicon.svg
└── og.png
```

## ♿ Accessibility

The project includes:

- Keyboard-accessible controls
- Visible focus states
- Semantic page landmarks
- Accessible names for interactive elements
- Screen-reader status announcements
- Responsive mobile layouts
- Text alternatives for project images

Accessibility testing and improvement remain an ongoing part of the project.

## 🌱 Possible next chapters

- Historical map controls
- State-to-state comparison
- ZIP-code-based local results
- Live school-board and library meeting data
- Downloadable CSV and JSON datasets
- Community correction submissions
- Challenge outcome tracking

## ⚠️ Important note

Off the Shelf is an educational and portfolio project—not a complete legal, historical, or journalistic record.

Always verify an individual case using the linked primary source before citing it.

## 👩🏻‍💻 Created by

**Kayla Santiesteban**

Add your portfolio, LinkedIn, and contact links here.

---

<div align="center">

### Stories belong in reach. 💗

</div>
