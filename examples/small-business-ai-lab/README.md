# AI with Martin

[Run the bakery shift](https://ai-with-martin.vercel.app/) · [Print the three-page kit](site/guide.pdf) · [Teach the workshop](site/facilitator.md)

A baker has twenty orders. A second copy of the same ticket lands by email. Is that six more croissants? The opening exercise asks visitors to review three example AI drafts against the original orders before the team starts baking.

## Use it in a shop or class

1. Start with [Would you send this?](../customer-reply/). Compare the draft with its source.
2. Give the [fictional tickets](site/orders.csv) to a partner. Flag repeat orders, missing times and price requests. Compare your answers with the site.
3. Try one of the [eight prompts](site/prompts.txt). Dots can sort a batch, Tasks can remind the opener, Space can hold a handoff and Sites can host a practice board. Use the guide’s new batch of slips separately from the opening shift.
4. Change one fact. Check whether the answer changes in the right place. Include review time when comparing the result with working by hand.

The simulation runs entirely in the browser. No sign-in, API key, analytics or form submissions. The public demo uses authored examples. It runs no models and connects to no customer systems. Trying a prompt in ChatGPT is a separate choice, subject to feature availability and usage limits.

## Run and check

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [localhost](http://127.0.0.1:8000/).

- Run `node check.mjs` to verify the fixtures, counts and teaching materials.
- After editing the lessons or orders, run `node exports.mjs` to regenerate the text and CSV downloads.
- Run `python3 build_guide.py` with ReportLab 4.4.10 to rebuild the worksheet, agenda and answer key.
- Deploy only `site/` as static files. The separate GitHub Pages branch serves the original customer reply exercise. Keep both exercises available.

Independent teaching project by Martin Shin. All business examples are fictional.
