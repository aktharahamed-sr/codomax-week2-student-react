# Student Registration & Management App (React) — Codomax Week 2

A responsive React.js application for registering, searching, editing, and deleting student records with client-side validation and `localStorage` persistence.

## Features
- Modular React components (`StudentForm`, `StudentList`, `SearchBar`, `StatsSummary`) using props and state.
- Full client-side validation (name length, unique roll number & email, 10-digit mobile number, department, year, CGPA range 0–10).
- Live search by name, roll number, email, or department + department filter.
- Edit existing student records and delete records with instant UI updates.

## Setup & Run
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
