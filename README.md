# Clinic dashboard

A sample dashboard for a made-up online clinic, built with React and TypeScript.

**[Try the live demo](https://jamesdwise45-spec.github.io/clinic-dashboard/)**

![Overview screen in dark mode](docs/overview.png)

## What it does

- **Overview:** a street where each building is one stage of an order. Parcels wait outside, and stuck ones are marked. Click a building to see its orders. Below it are sales, orders and a chart you can read by mouse, keyboard or table.
- **Orders:** search and filter, open an order, fix a problem, move it to the next stage, and undo.
- **Storefront:** change the text, color, corners and top section, and watch the shop page update. The button text turns dark or white on its own, so it stays readable.

It works on phones, tablets and computers. Light mode is daytime on the street, and dark mode is dusk. All the artwork is drawn in code.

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
- There are 12 automated tests. The pages were also checked with axe for common accessibility problems, and it found none.
- Next, I'd connect it to a real API and test it with a screen reader.

Built by James Wise with Claude Code. The AI wrote most of the code.
