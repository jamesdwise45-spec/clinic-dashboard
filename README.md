# Clinic dashboard

A sample dashboard for a made-up online clinic, built with React and TypeScript.

![Overview screen in dark mode](docs/overview.png)

## What it does

- **Overview:** sales, orders and average order for the last 7 or 30 days, with a chart you can read by mouse, keyboard or table.
- **Orders:** search and filter, open an order, fix a problem, move it to the next stage, and undo.
- **Storefront:** change the text, color and corners, and watch the shop page update. The button text turns dark or white on its own, so it stays readable.

It works on phones, tablets and computers, in dark and light mode.

![Storefront editor in light mode](docs/storefront.png)

## Run it

```
npm install
npm run dev
npm test
```

Add `?fail` to the address to see what happens when the server is down.

## Good to know

- The clinic, patients, orders and prices are all made up. There is no real server. `src/api.ts` stands in for one.
- There are 11 automated tests. The pages were also checked with axe for common accessibility problems, and it found none.
- Next, I'd connect it to a real API and test it with a screen reader.

Built by James Wise with Claude Code. The AI wrote most of the code.
