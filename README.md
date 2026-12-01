# Deepika PS — Personal Portfolio

A modern, responsive developer portfolio built with **React 19 + Vite 8 + Tailwind CSS v4**.

---

## Getting started

```bash
# Install dependencies (only needed once)
npm install

# Start the dev server at http://localhost:5173
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## How to customise

### 1 — Your info, links and social profiles
Open **`src/data/profile.js`** — this is the single file that controls everything:

| Key | What to change |
|---|---|
| `profile.github` | Your GitHub profile URL |
| `profile.linkedin` | Your LinkedIn profile URL |
| `profile.email` | Your email address |
| `profile.resume` | Path to your resume PDF (see below) |
| `profile.image` | Path to your profile photo |

### 2 — Resume PDF
Drop your CV at **`public/Deepika-PS-Resume.pdf`**.  
The Download Resume button automatically links to it.

### 3 — Profile photo
Replace **`public/profile-placeholder.svg`** with your photo.  
Update `profile.image` in `profile.js` to `"/your-photo.jpg"`.

### 4 — Adding a new project
In `profile.js`, add an object to the `projects` array:

```js
{
  title: "Project Name",
  domain: "Domain / Area",
  role: "Your Role",
  status: "In Progress",   // or "Completed"
  description: "...",
  image: "/your-screenshot.png",
  techStack: ["Python", "React"],
  contributions: ["What you did"],
  github: "https://github.com/...",
  demo: "https://your-demo.com",
}
```

### 5 — Adding a certification
Append to the `certifications` array in `profile.js`:

```js
{ title: "Cert Name", platform: "Coursera", date: "June 2025", link: "https://..." }
```

### 6 — Adding skills
Append items to the existing skill groups or add a new group in the `skills` array.

---

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Certifications.jsx
│   ├── Beyond.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── BrandIcons.jsx
├── data/
│   └── profile.js      ← edit your info here
├── hooks/
│   └── useReveal.js
├── App.jsx
├── main.jsx
└── index.css
public/
├── favicon.svg
├── profile-placeholder.svg
├── project-placeholder.svg
└── Deepika-PS-Resume.pdf  ← add your real CV here
```

---

Built by **Deepika PS** · React + Tailwind CSS
