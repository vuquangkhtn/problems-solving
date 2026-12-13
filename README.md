# 🧩 Problem Solving Algorithms & Data Structures Repository

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![VitePress](https://img.shields.io/badge/VitePress-646CFF?style=for-the-badge&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](https://prettier.io/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://choosealicense.com/licenses/mit/)

> **🎯 Master Coding Interviews** | **📚 Learn Data Structures & Algorithms** | **📖 Read it all as a website**

A personal knowledge base for **software engineering interview preparation**, in **TypeScript/JavaScript**: a [VitePress site](https://vuquangkhtn.github.io/problems-solving/) with a web development knowledge base and topic-by-topic interview questions, plus **HackerRank and LeetCode solutions** organised by technique.

**🔍 Keywords**: `algorithms` `data-structures` `coding-interview` `hackerrank` `leetcode` `typescript` `javascript` `interview-preparation` `frontend` `dynamic-programming` `graph-algorithms`

## 📁 Project Structure

```
.
├── knowledges/                # Web development knowledge base (interview guides)
├── interview-questions/       # Interview Q&A by topic, behavioural questions, frontend scenarios
├── codespaces/
│   ├── algorithms/            # Technique guides (index.md, TECHNIQUE.md, templates) and solutions
│   │   ├── Backtracking/      #   one folder per technique
│   │   ├── Binary Search/
│   │   ├── DynamicProgram/
│   │   ├── Sortings/ …
│   │   └── utils/             #   shared helpers (TreeNode)
│   └── data-structure/        # Data structure implementations and a usage guide
├── .vitepress/                # Site config: navigation is generated from the folders above
├── scripts/                   # Generators for the SVG diagrams used in the guides
├── prototypes/                # Standalone HTML prototypes
├── package.json
└── tsconfig.json
```

Every Markdown file in `knowledges/`, `interview-questions/` and `codespaces/` becomes a page, and every solution file becomes a readable source page, so a new file shows up on the site as soon as it is saved.

## 🚀 Getting Started

Requires **Node.js 22 or newer** (solutions run through Node's built-in TypeScript support).

```bash
git clone https://github.com/vuquangkhtn/problems-solving.git
cd problems-solving
npm install
npm run docs:dev        # http://localhost:5173/problems-solving/
```

### Commands

```bash
npm run docs:dev         # Start the documentation site
npm run docs:build       # Build the static site to .vitepress/dist (fails on dead links)
npm run docs:preview     # Serve the built site locally
npm run lint             # ESLint over codespaces/**/*.{js,cjs,ts}
npm run lint:fix         # Fix lint issues
npm run format           # Prettier over codespaces/**/*.{js,cjs,ts,md}
npm run format:check     # Check formatting without writing
npm run type-check       # tsc --noEmit
npm run test             # node --test over codespaces/**/*.test.ts
npm run generate:visuals # Regenerate the SVG diagrams in the guides
npm run clean            # Remove build output and the VitePress cache
```

## 🧪 Running Solutions

HackerRank problems read from stdin and write to stdout, so they run the same way locally:

```bash
printf '4 1\n3943\n' | node "codespaces/algorithms/Multi Pointers/Highest Value Palindrome.ts"
```

On HackerRank the output goes to the file named by `OUTPUT_PATH`; when that variable is unset the solution prints to the terminal.

- Solutions that use CommonJS (`require`) use a `.cjs` extension, because the root package is an ES module.
- LeetCode-style files export their solution function, so they can be imported from a test or a scratch script.
- Tests use Node's built-in runner: `node --test "codespaces/**/*.test.ts"`.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for conventions, and [DEPLOYMENT.md](DEPLOYMENT.md) for how the site is published.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ **Star this repository if you find it helpful!**
