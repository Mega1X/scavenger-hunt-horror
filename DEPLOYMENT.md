# How to Deploy Scavenger Hunt Horror to GitHub Pages

## Step 1: Create a GitHub Repository
1.  Go to [GitHub.com](https://github.com) and sign in.
2.  Click the **+** icon in the top right and select **New repository**.
3.  Name it (e.g., `scavenger-hunt-public`).
4.  Make it **Public**.
5.  **Do NOT** initialize with README/gitignore (we already have those).
6.  Click **Create repository**.

## Step 2: Push Your Code
Run these commands in your VS Code terminal:

```bash
# Link your local code to the new GitHub repo
# REPLACE <YOUR_USERNAME> with your actual GitHub username!
git remote add origin https://github.com/<YOUR_USERNAME>/scavenger-hunt-public.git

# Rename main branch to 'main' if needed
git branch -M main

# Push the code
git push -u origin main
```

## Step 3: Deploy the Game
Run this command to publish the game to the internet:

```bash
npm run deploy
```

## Step 4: Play!
*   Wait about 2 minutes.
*   Your game will be online at: `https://<YOUR_USERNAME>.github.io/scavenger-hunt-public/`
