# AI with Martin

[Follow one order](https://ai-with-martin.vercel.app/#story) from a forwarded email to a packing deadline. Compare three responses and open the worksheet with your chosen plan. The notes stay in reading order on smaller screens and with reduced motion enabled.

## Working tools

Start with a deadline, a stack of messages and a decision someone has to put in writing. Try each worksheet in your browser. Then compare it with a draft from ChatGPT. Choose **My own job** for a blank prompt. Replace the placeholders with approved, redacted records.

| Try a job | Save the result | Change one assumption |
| --- | --- | --- |
| [Wholesale bakery](https://ai-with-martin.vercel.app/bake.html) | Oven loads and two packing lists | Move a 36-piece request to the second van or start one cycle earlier. |
| [Contractor](https://ai-with-martin.vercel.app/change.html) | Internal change log and billable amount | Approve labor only. See what still needs an answer. |
| [Wedding florist](https://ai-with-martin.vercel.app/flowers.html) | Purchase worksheet with full bunches and shortages | Compare the signed guest count with the first quote, then price a substitute. |

[Teach any one of these jobs in 30 minutes](site/teach.txt). Keep the original and edited plans separate. Reports reflect the current worksheet. The prompt’s answer key stays tied to the original example. [Eight additional prompts](site/prompts.txt) cover supplier credits, print bids, load-in schedules, equipment rentals, photo delivery, product returns, repairs and class costs.

## Guided workshops

Pick a workshop with an owner. Try the demo, change one detail, then hand the controls to a teammate. Ask them to show you which original fact supports their decision.

| Workshop | What the owner makes | What to watch for |
| --- | --- | --- |
| [Café](https://ai-with-martin.vercel.app/coffee.html) | English and Spanish shift guides from an owner’s note | Does the evening class exception survive translation? |
| [Grooming salon](https://ai-with-martin.vercel.app/groom.html) | A handoff board from a sample spreadsheet | Does a correction affect only the right dog when two share a name? |
| [Ceramics studio](https://ai-with-martin.vercel.app/pottery.html) | A weekday offer and a tracker for potential customers | Can a public page establish that a group is free on Tuesday? |

[Download all six tools and workshops](https://ai-with-martin.vercel.app/workshops.zip), unzip the folder and open `index.html`. The demos, prompts, handouts and [teaching plans](site/host.txt) work offline. ChatGPT and external references need a connection. Read-aloud depends on installed voices. Refreshing clears practice changes, so save any exports first.

Use the shop’s existing handbook, booking software or sales list if it already covers the job. These examples use fictional records. We have yet to test them with owners. For a trial, compare the time and errors of both methods on the same approved sample, including human review.

## Quick cases

[Choose a case](https://ai-with-martin.vercel.app/#cases) · [Research and trial plan](research.md) · [Print the three-page kit](site/guide.pdf) · [Teach the workshop](site/facilitator.md)

Choose a job, make a decision and change a single record. Each case has two versions, a prompt for each version, a checked example answer and a reusable template. [Download the practice kit](site/practice.txt) to run the exercise offline.

| Practice | First question | What changes? |
| --- | --- | --- |
| [Painting quotes](https://ai-with-martin.vercel.app/case.html?job=paint) | Do the quotes include the same work? | Per frame becomes per hour. |
| [Custom cake](https://ai-with-martin.vercel.app/case.html?job=cake) | Did staff accept the spelling change? | The reply only acknowledges receipt. |
| [Shirt proof](https://ai-with-martin.vercel.app/case.html?job=shirts) | Does the size mix match the revision? | The proof already includes the swap. |

## Original 30-minute bakery workshop

1. Start with [Would you send this?](../customer-reply/). Compare the draft with its source.
2. Give the [fictional tickets](site/orders.csv) to a partner. Flag repeat orders, missing times and price requests. Compare your answers with the site.
3. Try one of the [original counter prompts](site/counter.txt). Dots can sort a batch, Tasks can remind the opener, Space can hold a handoff and Sites can host a practice board. Use the guide’s new batch of slips separately from the opening shift.
4. Change one fact. Check whether the answer changes in the right place. Include review time when comparing the result with working by hand.

The simulation runs entirely in the browser. No sign-in, API key or form submissions. The live site uses [Vercel Web Analytics](https://vercel.com/docs/analytics/privacy-policy) for aggregate traffic and referral sources. The page-view URL omits searches and fragments. Worksheet entries and button clicks are excluded. The offline kit has no analytics. The public demo uses authored examples. It runs no models and connects to no customer systems. Trying a prompt in ChatGPT is a separate choice, subject to feature availability and usage limits.

## Run and check

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [localhost](http://127.0.0.1:8000/).

- After changing a workshop module, shared styles or templates, run `node build-workshops.mjs` (Node 22+ and Python 3). It rebuilds six HTML pages, lesson downloads, teaching plans and the offline ZIP.
- Run `node check.mjs` to verify the fixtures, counts and teaching materials.
- After editing the lessons, cases or orders, run `node exports.mjs` to regenerate both text downloads and the CSV.
- Run `python3 build_guide.py` with ReportLab 4.4.10 to rebuild the worksheet, agenda and answer key.
- Deploy only `site/` as static files. The separate GitHub Pages branch serves the original customer reply exercise. Keep both exercises available.

Independent teaching project by Martin Shin. All business examples are fictional.

## Review a release

Start with one question. Can someone who has never used ChatGPT follow the customer’s request, explain the decision and spot a wrong answer? Read through once as that person before checking the implementation.

The repository test command runs both lesson checks and rebuilds the public files in a temporary directory when Node and Python 3 are installed. It compares the contents of the ZIP as well as the pages. Run it from the repository root with `PYTHONPATH=src python3 -m unittest discover -s tests`.

For the browser pass, use Node 22+, Chrome and Playwright Core. From this directory, serve both examples in one terminal with `python3 -m http.server 8000 --bind 127.0.0.1 --directory ..`. In another terminal in this directory, run the following. The temporary directory keeps the browser dependency and screenshots out of the release.

```sh
review=$(mktemp -d)
npm install --prefix "$review" --ignore-scripts playwright-core@1.66.1
export NODE_PATH="$review/node_modules"
node review.mjs http://127.0.0.1:8000/small-business-ai-lab/site/ \
  http://127.0.0.1:8000/customer-reply/site/ "$review/first"
echo "$review/first/index.html"
```

Open the gallery and compare the phone and desktop views. Repeat into a new directory after changes. The script checks four sizes, including a small phone and a short tablet. It covers common regressions. Give every changed interaction a separate hands-on pass. For a second pass on a published release, use the two public base URLs in the same command.

| Failure to watch for | What to verify |
| --- | --- |
| A tidy page still assumes prior knowledge | Read the first screen without tool names. Can you say what is at stake? Check the calculation by hand, including partial batches. |
| A new tab or filter shifts the controls | Switch choices before and after revealing an answer. Compare their vertical positions. |
| A phone hides a note or a button | Open the longest message and view the original grooming sheet. Check the full note and both guide buttons. |
| A result appears below the fold | Try each answer by touch and keyboard. Check the selected option, feedback and next action with the header in view. |
| An example changes but the answer does not | Compare the edited worksheet and download. Label answers tied to the original sample. Try invalid values, clipboard denial and reset. |
| A deployment differs from the draft | Check live links, final screenshots, print output and the extracted kit offline. Verify external link destinations without sending anything. |

Keep a short record of what failed, the size and steps that reproduced it, and what passed after the fix. A browser pass still leaves a separate question for an owner trial. Can the owner do the next example without help?

## First time using ChatGPT?

[Start at the bakery](https://ai-with-martin.vercel.app/lesson.html?shop=bakery). Check a count, ask for the message that backs it up and see what happens when a coworker forwards an old email. Then try [the café](https://ai-with-martin.vercel.app/lesson.html?shop=cafe) and [the supplier bill](https://ai-with-martin.vercel.app/lesson.html?shop=restaurant).

Each lesson asks for a decision before showing the example. Give the learner time to find a mistake. Ask them to say what they would type back. For the last exercise, stand back and let them write their own question. They can check their answer and save a practice sheet. The site uses sample replies and never sends the learner’s words to a model.

[Print the three lessons](site/first-lessons.txt) or open them in a text editor. The answers are together at the end. For the next session, ask the owner to bring a familiar task with invented details. Can they start from a blank chat, check the reply against the original notes and show a teammate what they did?
