# Fundamentals of Computer & Programming - Course Archive

**University of Hormozgan | Fall 2025**

This repository serves as a comprehensive archive of all assignments, supplementary attachments, final project specifications, and C reference solutions for the **Fundamentals of Computer & Programming** course, conducted during the Fall 2025 academic semester at the University of Hormozgan.

> 🌐 **Course Archive Website:** [Access & Download Materials](https://YOUR-SITE-LINK.pages.dev)

---

## 👨‍🏫 Academic Staff

- **Instructor:** Dr. Khalili
- **Teaching Assistant:** MohammadMahdi Salimi ([@mohammadmahdiSalimi](https://github.com/mohammadmahdiSalimi))
- **Teaching Assistant:** Amirreza Khanmohammadi

---

## 📂 Repository Structure

The repository is organized to separate static website documentation, downloadable PDF/ZIP resources, and C source code solutions:

```text
.
├── docs/                           # VitePress static website & downloadable assets
│   ├── index.md                    # Website landing page
│   ├── assignments/                # Markdown overviews for each problem set (hw01 - hw04)
│   ├── projects/                   # Final project overview and guidelines
│   └── public/
│       ├── pdfs/                   # Official problem statements (hw01.pdf - hw04.pdf, final-project.pdf)
│       ├── attachments/            # Supplementary ZIP archives (HW04 & Final Project)
│       └── images/                 # Flowcharts and visual guides
│
└── solutions/                      # Reference C implementations
    ├── hw01-binary-ieee754/        # Binary systems & IEEE 754 representation
    ├── hw02-conditionals-loops/    # Control flow, conditionals, and loops
    ├── hw03-arrays-strings/        # Arrays and string manipulation
    ├── hw04/                       # Functions, pointers, and advanced topics
    └── project/                    # Final course project implementation
```

---

## 📝 Content Overview

### 1. Assignments & Final Project (`docs/public/`)

Contains four progressive problem sets and a comprehensive final project designed to build a solid foundation in C programming:

- `pdfs/`: Official assignment descriptions and final project specifications in PDF format.
- `attachments/`: Required starter files and supplementary ZIP archives for Assignment 04 and the Final Project.

### 2. Reference Solutions (`solutions/`)

Clean, modular C implementations corresponding to each assignment and the final project, structured for easy compilation and review.

### 3. Static Documentation Website (`docs/`)

Powered by **VitePress** with full Persian (RTL) support, providing a fast, searchable interface for students to browse topics and directly download course materials.

---

## 🚀 Usage Guidelines

### Running C Solutions

To compile and run any of the reference solutions locally using `gcc`:

```bash
cd solutions/hw01-binary-ieee754
gcc q1.c -o q1 && ./q1
```

### Running the Website Locally

To preview the VitePress documentation site on your local machine:

```bash
npm install
npm run docs:dev
```

---

*Archived to enhance the quality of education, facilitate the learning journey, and serve as a standardized reference for future cohorts.*