# Contributing to BOSF Website

Thanks for your interest in contributing to the BergenCC OpenSource Foundation (BOSF) website. This project is student-led and maintained by students. We welcome contributions from the campus community and open source contributors.

## Code of Conduct
By participating, you agree to follow `CODE_OF_CONDUCT.md`.

## Ways to contribute
- Report bugs or request enhancements
- Improve documentation and content
- Fix issues and implement features
- Add yourself to the contributors list

## Development setup
1. Fork the repo and clone your fork.
2. Install dependencies:
   ```bash
   bun install
   ```
   Or:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   bun run dev
   ```
4. Run lint checks:
   ```bash
   bun run lint
   ```
5. Build for production:
   ```bash
   bun run build
   ```

## Adding yourself as a contributor
Add an entry to `src/data/contributor-data.ts` in the `contributors` array. Keep fields consistent with existing entries. If you are unsure about a field, open a PR and ask for guidance.

## Pull request process
1. Create a branch from `main` (for example, `feature/short-description`).
2. Keep changes focused and avoid unrelated formatting changes.
3. If you change UI, include before-and-after screenshots in the PR.
4. Ensure `bun run lint` and `bun run build` pass.
5. Open a PR with a clear description and link related issues.

## Review and governance
- Student maintainers review changes and may request updates.
- Response times can vary around academic schedules.

## Reporting issues
Use GitHub issues for bugs and feature requests. For conduct-related concerns, follow `CODE_OF_CONDUCT.md`.
