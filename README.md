# SaiRam Punugupati — Portfolio

## 🚀 How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your resume PDF
Place your resume file inside the `public/` folder:
```
public/
  sairam_resume_2025__.pdf
```

### 3. Start development server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📁 Folder Structure

```
sairam-portfolio/
├── public/
│   └── sairam_resume_2025__.pdf      ← Your resume PDF here
├── src/
│   ├── data/
│   │   └── data.js                   ← All your info (skills, projects, etc.)
│   ├── components/
│   │   ├── Navbar.jsx                ← Top navigation bar
│   │   ├── Footer.jsx                ← Footer
│   │   └── SectionHeader.jsx         ← Reusable section title component
│   ├── pages/
│   │   ├── About.jsx                 ← Hero / About section
│   │   ├── Skills.jsx                ← Technical skills section
│   │   ├── Projects.jsx              ← Project work section
│   │   ├── Education.jsx             ← Education timeline section
│   │   └── Contact.jsx               ← Contact + resume download section
│   ├── App.jsx                       ← Main app (combines all pages)
│   ├── main.jsx                      ← React entry point
│   └── index.css                     ← Global styles & fonts
├── index.html
├── package.json
└── vite.config.js
```

## ✏️ How to Update Your Info
- Edit **`src/data/data.js`** to update skills, projects, education, or contact links.
- No need to touch any other file for content changes!
