# Deploying

**Normal way:** commit and push to `main`. GitHub Actions builds the site and deploys it.
See the result under the repository's Actions tab.

**One-time setup:** in cPanel open *Manage API Tokens* and create a token. In GitHub open
*Settings, Secrets and variables, Actions* and add it as `CPANEL_API_TOKEN`.
The token controls the whole cPanel account: never put it in a file or a chat.

**By hand (if GitHub is unavailable):** `npm run build`, then `python deploy/deploy.py`.

**Versions:** tag each release (`git tag -a v1.1.0 -m "..."`, then `git push origin v1.1.0`).

**Undo a release:** `git revert <commit>` and push. The server also keeps the last 5 versions
as `~/portfolio_backup_*`.
