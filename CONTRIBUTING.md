# Contributing to Sheno FC

## Participants & Intended Roles

| Participant | Role | Permissions |
|---|---|---|
| **Project Owner** | Admin / Owner | Full repository administration, direct access to all files, final merge approval, deployment authority |
| **Marvel (ChatGPT)** | Authorized Code Contributor | Read full source/assets, open branches & PRs, edit code, fix bugs, review Grok/Claude contributions |
| **Claude** | Authorized Code Contributor | Read full source/assets, open branches & PRs, edit code, review changes |
| **Grok** | Authorized Code Contributor | Read full source/assets, open branches & PRs, edit code, test and maintain |

## Setting Up the Shared Source of Truth (GitHub)

1. Create a **private** GitHub repository (e.g. `sheno-fc`).
2. Push the contents of this project folder to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial Sheno FC complete rebuild with Fir #7 upgrade"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sheno-fc.git
   git push -u origin main
   ```
3. Enable **Branch Protection** on `main`:
   - Require a Pull Request before merging.
   - Require owner approval before merge.
   - Prevent force-pushes and accidental deletions.
4. Connect each authorized AI collaborator via its real supported GitHub integration / OAuth app (with **repository-scoped** access to `sheno-fc` only):
   - **Marvel (ChatGPT):** Connect via ChatGPT GitHub Connector / Codex integration on your GitHub account.
   - **Claude:** Connect via Claude GitHub integration / MCP server with repo-scoped access.
   - **Grok:** Connect via supported GitHub integration or export/import PR patches reviewed by the owner.

## Workflow for Safe Parallel Work

- Never push unreviewed edits directly to `main`.
- Create focused branches per task, e.g.:
  - `feat/fir-round-balancing`
  - `fix/media-vault-filters`
  - `style/mobile-nav-polish`
- Open a Pull Request describing:
  - What changed (which files/routes)
  - How it was tested (desktop + mobile)
  - Any asset or `localStorage` schema impact
- Resolve merge conflicts in the PR branch before merging.
- Do **not** deploy or publish without explicit Project Owner approval.
