# Fytagora Campaign Studio

Clickable email marketing demo for a wholesale nursery. Start from the prepared weekly catalog, a quick offer, or a seasonal showcase. The campaign editor includes desktop and mobile previews, saved buyer groups, and a simulated send. The buyer-facing catalog includes a sample quantity-request form.

## Run locally

Open `public/index.html` in a browser. To preview it over HTTP, run `python -m http.server 8000 --bind 127.0.0.1 --directory public` from the project root and open [localhost:8000](http://127.0.0.1:8000).

## Try the demo

1. Open **Review weekly catalog**. Change the headline, reorder a plant, and switch the email preview to mobile.
2. Pick **Review send**, select a buyer group, and choose **Simulate send**. The campaign appears in the campaign list as **Demo sent**.
3. Reopen that campaign and choose **View weekly catalog** in its email preview. Submit a sample request using **Request plants**.
4. Open **Buyer requests**. Mark the request as handled, refresh the browser, and reopen the request if you want to try the flow again.

## Put it on GitHub

Create an empty GitHub repository. From the extracted project folder, run the following, replacing the repository URL with your own.

```sh
git init -b main
git add .
git commit -m "Add Fytagora Campaign Studio demo"
git remote add origin https://github.com/YOUR-USERNAME/fytagora-campaign-studio.git
git push -u origin main
```

## Deploy on Vercel

In Vercel, select **Add New → Project** and import the GitHub repository. Leave **Root Directory** at the repository root. The included `vercel.json` selects the **Other** framework preset, serves `public/`, and skips installation and build. Choose **Deploy** when ready.

## Project files

- `public/index.html` contains the workspace markup.
- `public/styles.css` contains the interface styling and responsive layouts.
- `public/app.js` contains the interaction logic and sample nursery data.
- `public/assets/nursery-lavender.jpg` is the generated nursery photograph from the mockup.

The demo runs entirely in the browser. Campaign edits and sample requests are stored in browser local storage, so each browser has its own demo data. Sending is simulated. Mailchimp, Gmail, and Google Sheets integrations would require a backend. No environment variables or credentials are needed.
