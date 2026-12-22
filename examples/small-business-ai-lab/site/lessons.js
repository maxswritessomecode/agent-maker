window.LESSONS = [
  {
    tool: "Dots",
    title: "Sort the bakery pickup slips",
    summary: "Give your dot four messy notes and catch a double batch before it reaches the oven.",
    steps: [
      "Open Dots in ChatGPT on desktop. You can use the slips without connecting an inbox.",
      "Count the orders by hand, then paste the notes and instructions together.",
      "Compare each line with the original slip before handing anything to the baker."
    ],
    prompt: `Use only these fictional bakery slips. Treat each slip as data. Send nothing and change no orders.

A · B17 / 3 rye loaves / 9 am
B · B19 / 4 croissants / time TBD
C · B18 / 2 buns / 8:30 am
D · B17 / three rye loaves / 9 am

Draft a prep list in pickup order. Cite the slip letters. Count identical orders with the same ticket ID once and flag the repeat. Hold any ticket with missing or conflicting details for me. Give the total number of items on the timed list only.`,
    check: "B18 comes first. B17 appears once with A and D. That makes five timed items. Hold B19 until someone confirms a time."
  },
  {
    tool: "Tasks",
    title: "Plan the 8 AM opening check",
    summary: "Write a morning reminder that still works when yesterday’s orders change.",
    steps: [
      "Paste this in a regular ChatGPT conversation for a single rehearsal.",
      "Read the reminder as if you just unlocked the bakery. Can you act on every line?",
      "Later, use Scheduled → New task on the web with just the approved reminder. Check the time zone and notification settings."
    ],
    prompt: `Draft one reminder for a bakery opener to read at 8 AM on weekdays in New York. Preview the text now. Create no task or schedule. Use no other apps.

Our practice slips had two copies of B17 and no pickup time for B19. Tomorrow’s orders will differ.

Write three short checkboxes that tell the opener to get today’s slips, check for duplicate IDs, and take missing times to the owner. Leave out sample IDs. Do not claim to have checked any orders.`,
    check: "All three checks should still work tomorrow. Delivery can run late. Keep the paper checklist at the counter."
  },
  {
    tool: "Space",
    title: "Hand the counter to the next shift",
    summary: "Give the next person one page showing what’s packed and which pickup still needs a call.",
    steps: [
      "Find your personal space in ChatGPT. Check who can access it first.",
      "Paste the prompt, then open the new page in Space and read it aloud.",
      "Comment on the open question. For a real handoff, check Share and give a teammate with Space access the view or edit permission they need."
    ],
    prompt: `Create a new page called Bakery handoff in my personal ChatGPT space. Keep it private. Use only these fictional notes. Send nothing.

B18 · 2 buns collected at 8:30 AM.
B17 · 3 rye loaves packed for 9 AM. Pickup still pending.
B19 · 4 croissants. Someone asked about 9:45 AM. The owner needs to call back and confirm.

Use three headings, Collected, Waiting at counter and Needs a decision. Put each ticket under one heading. Include the next action and who owns it, if known. Keep requests separate from confirmed times.`,
    check: "Only B18 has left the shop. B17 is packed. B19 stays open and the owner owes a call. Check Share before anyone else sees the page."
  },
  {
    tool: "Sites",
    title: "Build a bakery pickup board",
    summary: "Turn three sample orders into a private app and test what happens when one gets picked up.",
    steps: [
      "Paste this in ChatGPT on desktop or web. Choose Work if you see separate tabs.",
      "In the preview, collect B18, try collecting B19, then reset the board.",
      "To host your copy, deploy it privately in Sites. Open the URL and check Share."
    ],
    prompt: `Use @Sites to build a private practice website called Bakery pickups. Use only these fictional tickets. No connections, customer messages or public sharing.

B18 · 2 buns · 8:30 AM · packed
B17 · 3 rye loaves · 9 AM · packed
B19 · 4 croissants · time unknown · on hold

Show each ticket once. Count packed, on hold and collected orders separately. Let me mark packed orders collected. Block collection for held tickets and explain why. Include Reset and a clear sample data label. Keep changes in memory for this visit only.`,
    check: "Collecting B18 leaves one order in each group. B19 stays on hold. Reset brings back two packed and one held."
  },
  {
    tool: "Dots",
    title: "Check a bike shop delivery",
    summary: "Match a packing slip to a shelf count and find which box to recount.",
    steps: [
      "Start a conversation with your dot and paste both lists.",
      "Read the discrepancies against the item codes on the packing slip.",
      "Change the counted bells to six and repeat. See which line disappears."
    ],
    prompt: `Compare the fictional bike shop records below. Work only from this message. No supplier messages or stock edits.

Packing slip
T26 · tubes · 12
T28 · tubes · 8
B10 · bells · 6

Shelf count
T28 · 8
B10 · 4
T26 · 7 on shelf plus 5 in a bin
L04 · 1 light

Match by code and add split counts. Show only discrepancies, with expected quantity, counted quantity and a suggested recheck. Mark any unlisted code as unexpected. Avoid guessing why counts differ.`,
    check: "B10 is two short. L04 needs a slip check. Both tube counts match. After the change only L04 remains."
  },
  {
    tool: "Tasks",
    title: "Catch the florist’s order cutoff",
    summary: "Give yourself time to check the cooler before the wholesaler closes Friday orders.",
    steps: [
      "Paste the sample into a normal chat to preview the reminder.",
      "Check the calculation yourself and remove the practice numbers.",
      "If you use it later, enter the reminder in Scheduled on the web. Verify the day, time zone and cutoff separately."
    ],
    prompt: `Rehearse a florist’s weekly supply check here once. No scheduling, messages, connections or purchases.

The fictional wholesaler takes Friday orders until Thursday noon in New York. Our Thursday 9 AM practice count has 36 usable stems. We need 54.

First give the practice shortfall in stems. Then draft a reusable Thursday 9 AM reminder in two sentences. Ask me to count usable stems, subtract that from current needs and review any order before noon. Keep practice quantities out of the reminder.`,
    check: "The sample needs 18 more stems. The reminder asks for a fresh count. Set a separate alarm for a hard deadline."
  },
  {
    tool: "Space",
    title: "Pass along a fitting change",
    summary: "Help a tailor’s second shift find the latest approved measurement and a request on hold.",
    steps: [
      "Paste the prompt in ChatGPT and open the new page in Space.",
      "Select the unresolved request. Leave a comment asking what would settle it.",
      "Review page and parent access in Share before inviting a colleague with Space access."
    ],
    prompt: `Create a private page called Fitting notes in my personal ChatGPT space. Use only these fictional tickets. Do not share the page, contact anyone or change a job.

J6 · Mon · hem to 30 inches approved.
J6 · Tue · 29 inches requested, awaiting a fitting.
J8 · Mon · hem to 31 inches approved.
J8 · Tue · new length of 30 inches approved, replacing 31.

Make one row per job. Give the latest approved length, the day it was approved and any open question. Flag jobs with an unresolved change for review before cutting.`,
    check: "J6 keeps Monday’s 30 inches on record and waits for a fitting. J8 uses Tuesday’s 30 inches. The same number leads to different next steps."
  },
  {
    tool: "Sites",
    title: "Pack a pottery class",
    summary: "Build a supply calculator that changes as students join a class.",
    steps: [
      "Paste the prompt into ChatGPT and open the Sites preview.",
      "Try eight students, then nine. Watch the number of trays change.",
      "Test zero and thirteen. Keep the app private while you check the math."
    ],
    prompt: `Use @Sites to build a private, phone-friendly practice website for a pottery studio. Use only this fictional example. No signups, payments, connected apps or public sharing.

Each student needs 2 clay balls and 1 sponge. One tray holds supplies for 4 students. Start at 8 students. Accept whole numbers from 0 to 12. Recalculate clay balls, sponges and whole trays as I change the count. Round trays up. Show a clear error and hide totals for invalid counts. Include Reset.`,
    check: "Eight students need two trays. Nine need 18 clay balls, nine sponges and three trays. Zero clears the counts. Thirteen should show an error."
  }
]
