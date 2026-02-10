# Put This Website on GitHub

Follow these steps to publish your project to GitHub.

## 1. Install Git (if needed)

Git wasn’t found on your system. Install it first:

- **Download:** [https://git-scm.com/download/win](https://git-scm.com/download/win)
- Run the installer (defaults are fine).
- **Restart Cursor/terminal** after installing so `git` is in your PATH.

Check that it works:

```powershell
git --version
```

## 2. Create a Repository on GitHub

1. Go to [https://github.com/new](https://github.com/new).
2. Choose a **Repository name** (e.g. `my-first-website` or `pfthlife`).
3. Set visibility to **Public** (or Private if you prefer).
4. **Do not** check “Add a README” or “Add .gitignore”—you already have files.
5. Click **Create repository**.

## 3. Initialize Git and Push from Your Project

Open PowerShell (or Cursor’s terminal) and run these commands from your project folder. Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name.

```powershell
cd "c:\Users\deric\OneDrive\Documents\My first website"

git init
git add .
git status
git commit -m "Initial commit: website, editor, API, and docs"

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

- **First push:** GitHub may ask you to sign in (browser or credential manager).
- **If you use 2FA:** Use a [Personal Access Token](https://github.com/settings/tokens) instead of your password when prompted.

## 4. What Gets Pushed

- **Included:** All site files, `editor/` app (source only), `api/` PHP (including `config.example.php`), and docs.
- **Excluded (via .gitignore):** `api/config.php` (your real DB password), `.env`, `node_modules/`, `editor/dist/`, and debug logs. **Never commit `api/config.php`**—keep it only on your machine and on the server.

## 5. After the First Push

- **Clone elsewhere:** `git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git`
- **Make changes:** Edit files, then `git add .`, `git commit -m "Description"`, `git push`.
- **Deploy:** Keep using your existing method (e.g. `deploy-ssh.ps1`) to deploy from this folder to your host; GitHub is for version control and backup, not automatic deployment unless you add that later.
