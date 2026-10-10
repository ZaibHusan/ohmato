# OHMATO

OHMATO is an electronics and technology company. Our mission is to build useful, reliable technology and a thoughtful customer experience.

## Company workspace

This single repository brings together non-sensitive company documentation and software development.

| Department | Contents |
| --- | --- |
| `01-Company/` | Vision, mission, strategy, roadmap, goals, and management documentation |
| `02-Brand/` | Brand identity, colors, typography, guidelines, and design asset links |
| `03-Development/` | Engineering projects, architecture, and technical documentation |
| `04-Marketing/` | Advertising strategy, content plans, campaigns, and social media documentation |
| `05-Business/` | Product planning, supplier strategy, sales, operations, budgets, and research |

The main software project lives in `03-Development/ohmato/`, with future storefront, backend API, admin dashboard, and shared code.

## Repository and storage

- Git is managed only at `F:\OHMATO`, on branch `main`. Do not initialize repositories in subfolders.
- The intended GitHub repository is a private repository named `ohmato`. Its remote is not configured yet.
- Keep Markdown, source code, non-secret configuration, technical documentation, and small assets in Git.
- Use Notion for collaborative planning, Figma for design originals, and Google Drive for large assets. Keep useful links in the relevant department.
- Store sensitive company and business records in access-restricted Notion or Google Drive locations, or a secure local folder outside this repository. Store secrets in a password manager or secret store.
- The `.gitignore` excludes local secrets, generated files, and designated large or sensitive folders. It does not detect sensitive content; review files before committing.

This shared structure keeps company direction and engineering work organized as OHMATO grows.
