# Would you send this?

[Try the exercise](https://maxswritessomecode.github.io/agent-maker/) · [Open the printable lesson](site/workshop.pdf) · [Read the assistant brief](assistant.md)

A bakery customer asks to pay at pickup. An AI draft says they can. The shop never agreed to it. Can you catch that promise along with two wrong details?

[![Two-minute bakery exercise showing the customer request, shop record and practice draft](site/share.png)](https://maxswritessomecode.github.io/agent-maker/)

This is a small-business example of how to decide which part of a task to give an assistant. A draft can help an owner get started. The owner still controls the order and approves the reply.

## Run a session

1. Give each person the first page of the worksheet and keep the answer key. Ask them to circle each claim the shop cannot support.
2. Have someone write a reply without AI. Then use the fictional practice prompt with ChatGPT and put the two responses side by side. Ask which one they would send and why.
3. Switch roles. Give a colleague the bike shop or florist case without hints. Can they name the unconfirmed promise, fix both incorrect details and point to the source?
4. If anyone misses one, change the example and repeat. If reviewing the AI draft is harder than writing the reply, keep the manual version.

The site uses prewritten fictional cases. You can practice offline by opening `site/index.html`. There is no model connection, automatic sending, analytics script or form submission. Copying a prompt places the selected fictional case on your clipboard. You decide whether to paste it elsewhere.

## What the field notes demonstrate

- A short JavaScript example illustrates one check used in a Mac dictation project. A cleaned transcript can contain only original words in their original order. Run the example that drops “not” to see why that rule alone fails.
- A bid review prototype found a part change at an unchanged quantity. Verify line 13 in [Danville’s first schedule](https://danvilleva.gov/DocumentCenter/View/35281/25-26-045-SouthBostonRd-Add1-260218-Final-Post?bidId=#page=6) and [revised schedule](https://danvilleva.gov/DocumentCenter/View/35357/25-26-045-SouthBostonRd-Add2-260305?bidId=#page=5). The price impact is unknown.

## Reproduce

Run these commands inside this folder. The first uses Node’s built-in test runner. The optional second step rebuilds the worksheet with Python and ReportLab 4.4.10.

```sh
node --test check.cjs
(cd site && python3 ../build_guide.py)
```

To preview the site, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory site`. Open [localhost](http://127.0.0.1:8080/). The published site uses only the contents of `site/`. Changes on the main branch require a separate update of the Pages branch.

Built by [Martin Shin](https://www.linkedin.com/in/martinsprofile/).
