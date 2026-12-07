# Fytagora Campaign Studio

Clickable email marketing demo for a wholesale nursery. Start from the prepared weekly catalog, a quick offer, or a seasonal showcase. The campaign editor includes desktop and mobile previews, saved buyer groups, and a simulated send. The buyer-facing catalog includes a sample quantity-request form.

## Run locally

Open `public/index.html` in a browser. To preview it over HTTP, run `python -m http.server 8000 --bind 127.0.0.1 --directory public` from the project root and open [localhost:8000](http://127.0.0.1:8000).

## Try the demo

The demo follows one weekly loop: prepare the catalog, send it, buyers ask for plants, and the nursery follows up.

1. On **This week**, choose **Review and send**. Change the headline, set a price, reorder or remove a plant, and switch the preview to **Phone**.
2. Choose **Review and send**, pick a buyer group, and send. Sending is simulated.
3. In the confirmation, choose **Open it as a buyer**. Use **Request** on any plant and send the request.
4. Choose **See it in the studio**, then **Mark handled**. **Reset demo data** at the bottom of the side bar restores the sample data.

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
