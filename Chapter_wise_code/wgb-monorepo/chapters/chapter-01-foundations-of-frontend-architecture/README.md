# Chapter 1 — Foundations of Frontend Architecture

> Book section: *"Foundation of Frontend Architecture"* (Chapter 1).

## What this chapter covers

Chapter 1 is deliberately framework-agnostic — it builds the *vocabulary and judgment* used
for every architectural decision in the rest of the book, before any code is written. It walks
through:

- Architecture in software design generally (and how frameworks like TOGAF, COBIT, and
  Zachman connect technical decisions to business governance).
- How browsers actually work: the rendering pipeline, the DOM, the event loop, and why
  understanding batching/diffing matters architecturally, not just as trivia.
- Architecture patterns for scalability, application experience/delivery models, and
  performance & observability as first-class architectural concerns.
- UI architecture building blocks, split into **functional** and **non-functional**
  requirements, and how to weigh them when making a technology decision.
- **Core development principles**: SOLID, DRY, KISS, YAGNI, Convention over Configuration,
  Composition over Inheritance, and the Law of Demeter.
- **Frontend development trends**: SPAs, PWAs, micro frontends, low-code/no-code,
  Jamstack, WebAssembly, serverless frontends, and voice UIs.
- **Languages and standards**: HTML, JavaScript/ECMAScript, TypeScript, CSS &
  preprocessors, and the package-manager landscape (npm and its competitors).

## Why there's no application code in this folder

This chapter is intentionally conceptual — there are no line-numbered code listings to port
in the source manuscript, and the book itself frames Chapter 1 as the *mindset* chapter:
"Rather than diving into technology for its own sake, we focus on how to apply concepts like
modularity, separation of concerns, and maintainability in real-world settings."

What *does* belong here is the artifact every subsequent chapter's code depends on: the
record of **why WGB is built the way it is**. That's what this folder contains.

## What's in this folder

```text
chapter-01-foundations-of-frontend-architecture/
├── README.md                          # this file
└── adr/
    ├── template.md                    # ADR template used for every architectural decision in this repo
    └── 0001-wgb-foundational-stack.md # WGB's first ADR: why Nx + React + Angular + Next.js
```

## How this maps to Chapter 2 onward

Chapter 1's principles (functional vs. non-functional requirements, "criteria for making an
informed decision," SOLID/DRY/KISS/YAGNI) are the *reasoning* behind the concrete choices
Chapter 2 makes when it lays out the WGB Nx workspace (`apps/customer-portal`,
`apps/employee-dashboard`, `apps/marketing-site`, `libs/design-system`, `libs/utilities`,
`libs/auth`). [`adr/0001-wgb-foundational-stack.md`](adr/0001-wgb-foundational-stack.md) is
where that reasoning is written down for WGB specifically, using the same
functional/non-functional framing this chapter introduces — read it before jumping into
`chapters/chapter-02-frontend-architecture-and-organization/`.

## Suggested exercise

Before moving to Chapter 2, try writing your own one-page ADR (using
[`adr/template.md`](adr/template.md)) for a frontend decision you're currently facing at
work. Chapter 1's "criteria for making an informed decision" section is the checklist to use.
