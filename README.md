# StockRoom 002

> Project 002 in my series of small apps. A little inventory tracker built with React, TypeScript and Vite. I’m building it hands-on, with AI helping when implementation is repetitive or visual. Still a work in progress.

## How I got here

Project 001 was a task manager. I spent pretty much a whole day reading docs and working through the logic myself. I did give the CSS to AI, but that version isn’t on `main`. When I first tried to build a to-do list in React, I spent half the time trying to figure out what I was even doing. So getting through that one mostly by hand felt good.

I started StockRoom, dropped it for a bit to work on other things, and then my laptop charger blew. I borrowed my younger brother’s laptop, opened GitHub Codespaces and ended up working on an inventory table through the night. Mehn, a small app can still make you think.

From December 5 at 4:56 p.m. to December 19 at 7:51 p.m., the project spanned 14 days, 2 hours and 55 minutes. That’s calendar time, not two weeks of uninterrupted coding—I was doing other things too. Looking back at the commit timestamps, I noticed how much faster the last few implementation-heavy features moved once I asked AI to help.

<details>
<summary>One small thing I had to relearn: where does the search state live?</summary>

I put the search term in the toolbar at first. Now `App` owns the search term, the toolbar reports what I type, and the inventory table uses the term to filter the rows. Each part has a different job.

Then I had another one: why did typing part of a category find nothing? I’d used `===`, so I was asking for the whole word. `.includes()` was the bit I needed. Easy enough once I knew what question to ask.

</details>

## Where the app is now

Overview shows calculated inventory and sales metrics, up to five low-stock or out-of-stock items, and the five most recent sales. Inventory starts with sample data and supports searching, adding and editing product details, restocking with weighted-average costing, and viewing restock history. Sales lets you record sales and updates the inventory quantity. Each sale keeps the product name, selling price, and unit cost from the time it was recorded, so later product edits don’t change sales history. Inventory, sales, and restock receipts are saved in browser local storage.

## Why I’m doing the 00 projects

I use AI to help build the more ambitious stuff, and I’m happy to spend more of my time coordinating that work. I also just missed writing code. These projects are how I get to do that for fun. With StockRoom, I made the product and data decisions, then handed off some repeated logic, system-wide changes, and CSS once I understood what needed to happen. Those tasks would have taken me an hour or more to repeat by hand; AI got them done in minutes, and I could move on to the next thing.

I don’t want to stop learning or give away ownership. I want to own each project end to end: understand the problem, make the decisions, review the changes, and explain why they work. But typing every line isn’t the only way to practice. I’ll still build from scratch when that’s useful; when I know what needs to happen and implementation becomes repetitive or draining, I’ll ask AI to help so I can keep moving.

I used to think being good at this meant remembering enough syntax to write code on the spot. This project reminded me what I actually want to get better at: understanding what should happen, figuring out where I’m stuck, then knowing what to look up. The docs can tell me how `.includes()` works. I still have to notice that I’m asking for an exact match when I want a partial one.

**001:** Task Manager · **002:** StockRoom · **Next:** Small apps that talk to APIs

I’m treating it like a progression game. I wonder what Project 100 will look like.

## Run it

```sh
npm ci
npm run dev
```

If you’re in Codespaces, open the forwarded port Vite prints in the terminal.
