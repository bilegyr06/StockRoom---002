# StockRoom 002

> Project 002 in my series of small apps I’m coding by hand. A little inventory tracker built with React, TypeScript and Vite. Still a work in progress.

## How I got here

Project 001 was a task manager. I spent pretty much a whole day reading docs and working through the logic myself. I did give the CSS to AI, but that version isn’t on `main`. When I first tried to build a to-do list in React, I spent half the time trying to figure out what I was even doing. So getting through that one mostly by hand felt good.

I started StockRoom, dropped it for a bit to work on other things, and then my laptop charger blew. I borrowed my younger brother’s laptop, opened GitHub Codespaces and ended up working on an inventory table through the night. Mehn, a small app can still make you think.

<details>
<summary>One small thing I had to relearn: where does the search state live?</summary>

I put the search term in the toolbar at first. Now `App` owns the search term, the toolbar reports what I type, and the inventory table uses the term to filter the rows. Each part has a different job.

Then I had another one: why did typing part of a category find nothing? I’d used `===`, so I was asking for the whole word. `.includes()` was the bit I needed. Easy enough once I knew what question to ask.

</details>

## Where the app is now

Overview and Inventory now have separate pages. Inventory starts with sample data, lets you search the table, and has a form for adding items. New items live in memory for now, so a refresh resets them. Sales is still a placeholder.

## Why I’m doing the 00 projects

I use AI to help build the more ambitious stuff, and I’m happy to spend more of my time coordinating that work. I also just missed writing code. These projects are how I get to do that for fun. I’m writing the app logic myself, asking for a hint when I get stuck, and happily handing off the CSS.

I used to think being good at this meant remembering enough syntax to write code on the spot. This project reminded me what I actually want to get better at: understanding what should happen, figuring out where I’m stuck, then knowing what to look up. The docs can tell me how `.includes()` works. I still have to notice that I’m asking for an exact match when I want a partial one.

**001:** Task Manager · **002:** StockRoom · **Next:** Small apps that talk to APIs

I’m treating it like a progression game. I wonder what Project 100 will look like. Maybe by then I’ll be making my own Fish Slop. Shout-out to Theo. 😂

## Run it

```sh
npm ci
npm run dev
```

If you’re in Codespaces, open the forwarded port Vite prints in the terminal.
