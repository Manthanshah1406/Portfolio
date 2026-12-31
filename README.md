# Manthan Shah — Portfolio

A responsive React + Vite portfolio. This guide first explains how to publish the code to GitHub, then how to deploy it for free.

## 1. Check the portfolio locally

Install [Node.js LTS](https://nodejs.org/) and [Git](https://git-scm.com/downloads) if they are not installed. Open Command Prompt in the portfolio folder and run:

```bash
npm install
npm run build
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the dev server with `Ctrl+C` when finished.

## 2. Add the portfolio to GitHub

1. Sign in to [GitHub](https://github.com/) and choose **New repository**.
2. Name it `manthan-portfolio` (or choose another name), select **Public**, and leave **Add a README**, **.gitignore**, and **license** unchecked. This folder already has those project files.
3. Create the repository and keep its HTTPS URL handy. For the suggested name, it is `https://github.com/Manthanshah1406/manthan-portfolio.git`.
4. In Command Prompt, move to the project directory and run these commands:

```bash
cd /d E:\Manthan_Portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/Manthanshah1406/manthan-portfolio.git
git push -u origin main
```

If you chose a different repository name, replace the URL in `git remote add origin` with the URL GitHub shows for that repository. GitHub may ask you to authenticate in a browser.

If Git asks for your identity, set it once using your own name and the email associated with your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

After the first push, publish later changes with:

```bash
git add .
git commit -m "Describe the update"
git push
```

The `.gitignore` file keeps `node_modules`, build output, local environment files, and machine-specific files out of Git. Keep `package-lock.json` committed so installs remain consistent. Never commit passwords, tokens, or private keys.

## 3. Deploy free with Vercel (recommended)

Vercel's free tier is suitable for a personal static portfolio and gives the site a free `*.vercel.app` address.

1. Open [Vercel](https://vercel.com/) and sign in with GitHub.
2. Select **Add New → Project**, then import the `manthan-portfolio` repository.
3. Check the project settings:
	- **Framework Preset:** Vite
	- **Root Directory:** `./`
	- **Build Command:** `npm run build`
	- **Output Directory:** `dist`
4. Choose **Deploy**. When deployment finishes, open the Vercel URL to check the portfolio, resume, images, and links.
5. Each later push to the connected `main` branch triggers a new deployment automatically.

The default Vercel address is free. A custom domain requires owning or purchasing that domain.

## Alternative: deploy free with Netlify

1. Sign in to [Netlify](https://www.netlify.com/) with GitHub.
2. Choose **Add new site → Import an existing project** and select the GitHub repository.
3. Set the build command to `npm run build` and the publish directory to `dist`, then deploy.
4. Use the free `*.netlify.app` address Netlify provides. New pushes to the connected branch deploy automatically.

## Update portfolio content

- Edit `src/data/portfolio.js` to update profile details, projects, technologies, social links, and the resume URL.
- The portrait is the root-level `Manthan_PP.jpeg` imported by the profile data module. Replace that image to change the portrait.
- The resume is `public/CV_MANTHAN SHAH_LJIET.pdf`; its encoded public URL is already configured in `src/data/portfolio.js`.
- Run `npm run build` before pushing to catch production build errors. Vercel and Netlify run the same build command during deployment.
