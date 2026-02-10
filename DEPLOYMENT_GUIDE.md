# GitHub Pages Deployment Guide for Wade Enterprise Global

This guide will walk you through deploying your website to GitHub Pages, making it accessible to the world!

## Prerequisites

- A GitHub account (create one at [github.com](https://github.com) if you don't have one)
- Git installed on your computer

### Installing Git (if not already installed)

1. **Download Git**:
   - Visit [git-scm.com/downloads](https://git-scm.com/downloads)
   - Click "Download for Windows"
   - The download will start automatically

2. **Install Git**:
   - Run the downloaded installer
   - Click "Next" through the installation wizard
   - **Important**: Keep the default options selected
   - When asked about "Choosing the default editor", you can choose "Visual Studio Code" or "Notepad++" if you prefer
   - Click "Install" and wait for installation to complete
   - Click "Finish"

3. **Verify Installation**:
   - Open a new PowerShell or Command Prompt window
   - Type: `git --version`
   - You should see something like: `git version 2.x.x`
   - If you see an error, restart your computer and try again

## Step-by-Step Deployment Process

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `wadeenterpriseglobal` (or any name you prefer)
   - **Description**: "Wade Enterprise Global - Official Website"
   - **Visibility**: Choose **Public** (required for free GitHub Pages)
   - **DO NOT** check "Initialize with README" (we already have files)
5. Click **"Create repository"**

### Step 2: Initialize Git in Your Project (if not already done)

Open your terminal/command prompt in your project folder and run:

```bash
cd "c:\Users\deric\OneDrive\Documents\My first website"
git init
```

### Step 3: Add Your Files to Git

```bash
git add .
```

This stages all your files (index.html, styles.css, script.js, etc.)

### Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: Wade Enterprise Global website"
```

### Step 5: Connect to GitHub Repository

After creating the repository on GitHub, you'll see a page with setup instructions. Copy the repository URL (it will look like: `https://github.com/yourusername/wadeenterpriseglobal.git`)

Then run:

```bash
git remote add origin https://github.com/yourusername/wadeenterpriseglobal.git
```

Replace `yourusername` with your actual GitHub username.

### Step 6: Push Your Code to GitHub

```bash
git branch -M main
git push -u origin main
```

You'll be prompted to enter your GitHub username and password (or use a Personal Access Token).

### Step 7: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **"Settings"** (top menu)
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select **"Deploy from a branch"**
5. Choose **"main"** branch and **"/ (root)"** folder
6. Click **"Save"**

### Step 8: Access Your Live Website

GitHub will provide you with a URL like:
```
https://yourusername.github.io/wadeenterpriseglobal/
```

**Note**: It may take a few minutes (up to 10 minutes) for your site to go live after enabling Pages.

## Updating Your Website

Whenever you make changes to your website:

1. Make your changes to the files
2. Run these commands:
   ```bash
   git add .
   git commit -m "Description of your changes"
   git push
   ```
3. Your changes will be live within a few minutes!

## Troubleshooting

### If you get authentication errors:
- GitHub no longer accepts passwords for Git operations
- You need to create a **Personal Access Token**:
  1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  2. Generate new token (classic)
  3. Give it a name and select `repo` scope
  4. Copy the token and use it as your password when pushing

### If your site shows 404:
- Wait 5-10 minutes after enabling Pages
- Check that your `index.html` is in the root folder
- Verify the branch name is correct (should be `main` or `master`)

### If changes don't appear:
- Clear your browser cache
- Wait a few minutes for GitHub to rebuild
- Check the repository's "Actions" tab to see if deployment succeeded

## Custom Domain (Optional)

If you have a custom domain (like `wadeenterpriseglobal.com`):

1. In your repository Settings → Pages
2. Enter your custom domain
3. Update your domain's DNS records as instructed by GitHub

## Need Help?

- GitHub Pages Documentation: [docs.github.com/pages](https://docs.github.com/pages)
- GitHub Community: [github.community](https://github.community)

---

**Congratulations!** Your website will be live at `https://yourusername.github.io/wadeenterpriseglobal/` 🎉
 