# 📝 My Personal Notes

A personal note-taking web application built with **React** (class components) as the final submission for Dicoding's Front-End Web Developer learning path.

---

## ✨ Features

- **Add Notes** — Create notes with a title and body via a controlled form
- **Delete Notes** — Remove notes permanently from the list
- **Archive / Unarchive** — Toggle notes between active and archived sections
- **Search Notes** — Filter notes in real-time by title or body (case-insensitive)
- **Character Limit** — Title is limited to 50 characters with a live countdown counter
- **Form Validation** — Body must be at least 10 characters; error message shown otherwise
- **Text Highlighting** — Search keyword is highlighted with `<mark>` in both title and body
- **Date Grouping** — Notes are grouped by month and year
- **Empty State** — Friendly message shown when a list has no notes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library (class components, state, props) |
| Vite | Development server & build tool |
| JavaScript (ES6+) | Core language |
| CSS | Styling (pre-provided) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── App.jsx              # Root component, state management
│   ├── NoteInput.jsx        # Controlled form for adding notes
│   ├── NotesList.jsx        # Renders grouped list of notes
│   ├── NoteItem.jsx         # Single note card with highlight support
│   ├── NoteSearch.jsx       # Search input component
│   └── NoteActionButton.jsx # Reusable action button (delete/archive)
├── utils/
│   └── index.js             # Initial data & date formatter utility
├── styles/
│   └── style.css
└── index.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/my-personal-notes.git

# Navigate into the project folder
cd my-personal-notes

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 📋 Grading Rubric Coverage

| Criteria | Level Achieved |
|----------|---------------|
| Array Functions (`map`, `filter`) | ✅ Advanced |
| Reusable Components | ✅ Advanced |
| State & Event Management | ✅ Advanced |
| Controlled Form | ✅ Advanced |

---

## 📚 Learning Context

This project is the final submission for **"Belajar Membuat Front-End Web untuk Pemula"** on [Dicoding](https://www.dicoding.com). The course covers:

- React fundamentals (composition, declarative code, unidirectional data flow)
- Building UI with React elements and components
- Class components, state management, event handling
- Controlled components and form handling

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
