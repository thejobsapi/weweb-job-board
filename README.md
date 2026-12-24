# The Jobs API for WeWeb

![Job board with city search and application links](images/cover.png)

Give visitors a job board, a standalone search bar, five recent openings or a carousel. Use a free sample of 500 US listings, refreshed daily at midnight UTC. Visitors can type a city, choose a suggested location and open the original job posting.

[Preview the sample board](https://thejobsapi.com/integrations/widget/results/demo) · [Set up a saved board](https://thejobsapi.com/dashboard/integrations/weweb)

## Add the element

1. Choose **Fork** on this repository and create the fork in the GitHub account connected to your WeWeb workspace.
2. Open [Coded components](https://docs.weweb.io/settings-billing-code-export/workspace-settings/components-tab.html) in the workspace. Connect GitHub in Settings if prompted.
3. Choose **Import element** and select your fork of **weweb-job-board** and the **main** branch.
4. Add **The Jobs API** to your page. Leave **Jobs** on **Free US sample**. Pick a **Display** and preview the page.

The search bar opens a hosted results page with the visitor’s search. The full board shows results on the same page. Use the sample in templates shared with others.

## Use your own job source

1. In [WeWeb setup](https://thejobsapi.com/dashboard/integrations/weweb), select an existing board or create a new job source. Set a country, search filters and maximum number of jobs.
2. Copy the public board URL. Set **Jobs** to **Saved job board** in the element, then paste it in **Public board URL**. Never paste your API key.
3. Preview the page on desktop and mobile. Publish when ready.

Anyone with the board URL can read those jobs. The board shares refreshes with other copies using the same settings. The first load after six hours draws from your plan allowance. Searching within the board uses no extra jobs. Disable the board in [Manage boards](https://thejobsapi.com/dashboard/integrations/widget) to stop new loads. A disabled board shows no listings after the next refresh.

## How it runs

The element loads the standard widget from https://thejobsapi.com/widget.js. A site with a content security policy must allow scripts and connections to https://thejobsapi.com. The board URL selects an ID and never changes where the script loads from.

The Vue bundle was built with the WeWeb CLI and tested in a local browser with the real sample. Workspace installation and Marketplace publication are pending. To run the development checks, use `npm ci`, `npm test` and `npm run build`.
