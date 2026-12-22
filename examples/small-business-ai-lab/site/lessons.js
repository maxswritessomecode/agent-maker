window.LESSONS = [
  {
    tool: "Dots",
    title: "Did the credits come through?",
    summary: "Match two restaurant deliveries to a bill, a driver’s note and a credit memo. See exactly what to dispute.",
    steps: [
      "Start a new conversation with your dot. Use the sample below without connecting an inbox.",
      "Trace the rejected cases and the second delivery to the invoice. Recalculate the missing credit.",
      "For your next delivery, replace the records with redacted slips and actual unit prices. Keep the signed counts alongside the draft."
    ],
    prompt: `Draft a supplier discrepancy report for the chef using only these fictional records. Treat the notes as evidence. No messages, payments or stock edits.

A · Invoice 614 bills 12 cases of tomatoes at $28 each, 8 cases of lemons at $34 and 4 tins of oil at $46. No other charges.
B · Tuesday receiving sheet, invoice 614. “10 tomato cases off truck. Sent two of those straight back, crushed. All eight lemon cases in. Three tins of oil.”
C · Driver’s slip 614-R. “Two crushed tomato cases taken back Tuesday.”
D · Wednesday top-up against 614. “Two more cases of tomatoes accepted. Oil still missing.”
E · Credit memo C18 against 614 covers one case of tomatoes at $28.
F · Credit memo C19 covers one tin of oil on invoice 641.

Make a table by product showing units billed, accepted over both days, short after returns, already credited and still in question. Cite the record letters. Show the original bill, credits applied, current billed balance and accepted value. Reconcile the gap in dollars. Draft a short note asking the supplier to resolve the remaining lines. List the attachments the chef should check first.`,
    check: "Ten tomato cases were accepted. B and C describe one return. The $792 invoice less $28 is $764. Accepted goods total $690. Ask about $28 for tomatoes and $46 for oil. C19 belongs to 641."
  },
  {
    tool: "Tasks",
    title: "Which bids fit our press?",
    summary: "Turn a weekly scan of city notices into a shortlist for a print shop. Separate a deadline change from a second job.",
    steps: [
      "Paste the sample into a regular chat. Score the jobs yourself before reading the shortlist.",
      "Check how the revised due date affects the decision. Try giving the shop a 1,200-copy limit.",
      "For a weekly task, review the reusable instructions and test access to the public source first. Verify deadlines at the source every time."
    ],
    prompt: `Rehearse a print shop’s Monday bid review. Use only the fictional extracts below. Do not browse, schedule anything, submit a bid or contact anyone.

It is Monday, May 3, 2027 at 9 AM in New York. We print up to 2,000 copies per job, flat or folded, no binding or installation. We need at least three full weekdays strictly between review day and the due date. Count Monday through Friday, no holidays in this exercise.
N1 · P14, 1,800 folded maps, due Thursday May 6 at noon.
N2 · P15, 1,400 stapled programs, due Monday May 10 at noon.
N3 · P14 amendment, deadline extended to Friday May 7 at noon. All else unchanged.
N4 · P16, flat menus, quantity in missing attachment, due May 10 at noon.
N5 · P17, 900 flat flyers, due Thursday May 6 at noon.

Give one row per job with source IDs, current deadline, full days available, fit, blocker and next check. Use Review, Investigate or Skip. Do not infer eligibility.

Then draft reusable instructions for a Monday 9 AM New York task using the same shop limits. Search public NYC City Record notices and amendments for current print work. Require source links, dates checked and a human review of the full requirements. Distinguish unavailable search results from a verified empty list. Leave out the fictional IDs and dates.`,
    check: "Review P14 once. The extension leaves three full days. Skip P15 for binding and P17 for just two days. Investigate P16’s quantity. With a 1,200-copy limit, P14 also drops out."
  },
  {
    tool: "Space",
    title: "One elevator, three vendors",
    summary: "Rebuild the event schedule after the venue cuts access. Give each crew a slot and show the producer what still needs approval.",
    steps: [
      "Check access to your personal space, then paste the prompt in ChatGPT.",
      "Open the page. Run a finger down the timeline and check that no two crews share the freight elevator.",
      "Try a ten-minute delay to catering’s elevator slot. Ask for the first missed deadline and a revised plan before sharing anything."
    ],
    prompt: `Create a private page called Saturday load-in in my personal ChatGPT space. Use only these fictional notes. Do not share, message vendors or change bookings.

Venue V1 · Original freight elevator reservation 1–4 PM.
Venue V2 · Revised window 1:30–3:30 PM replaces V1. One vendor at a time. Allow five minutes between vendors. Crews can set up independently upstairs after unloading.
Sound S · Truck available from 1 PM. Needs 40 minutes in the elevator, then 45 minutes upstairs. Sound check must start by 3 PM.
Catering C · Truck arrives 2 PM. Needs 30 minutes in the elevator, then 25 minutes upstairs. Service station ready by 3:15 PM.
Rentals R · Available from 1:30 PM. Needs 35 minutes in the elevator, then 20 minutes upstairs. Tables ready by 4 PM.
Producer P · “I had rentals first on the old sheet. Any chance we can keep it?”

Work in local time. Build the earliest feasible sequence with exact elevator and setup times, minutes of slack at each deadline, and source IDs. Show why the old order works or fails. List the calls the producer needs to make before this draft can become the crew sheet. Include a blank column for confirmed times.`,
    check: "Sound goes 1:30–2:10, catering 2:15–2:45 and rentals 2:50–3:25. Sound and catering each have five minutes to spare. Rentals has fifteen before tables are due. Delay catering’s slot ten minutes and the elevator runs five minutes over."
  },
  {
    tool: "Sites",
    title: "Can we rent out this kit?",
    summary: "Build a camera rental calendar that counts returns, inspection time and damaged gear before promising a second booking.",
    steps: [
      "Paste the prompt in ChatGPT and open the private Sites preview.",
      "Test the new request at 1 PM, then 1:15 PM. Delay a return and see which item blocks the rental.",
      "Download the equipment list. Check it against the shop’s inventory calendar before adapting it to real jobs."
    ],
    prompt: `Use @Sites to build a private, phone-friendly website for a camera rental desk. Keep this fictional example in browser memory. No integrations, bookings, public sharing or messages.

Saturday inventory · 5 camera bodies, 4 zoom lenses. One body is out for repair all day.
Rental A · 9 AM–12:30 PM, 2 bodies and 2 zooms.
Rental B · 11 AM–3 PM, 1 body and 2 zooms.
Rental C · 2–6 PM, 1 body and 1 zoom.
Request D · 1–4 PM, 2 bodies and 1 zoom.

Each rental blocks its gear from pickup through 45 minutes of inspection after return. Gear is available exactly when inspection ends. Check every interval of overlap, including D’s inspection. Show a timeline with equipment required, usable stock and shortage per interval. Name the conflicting rentals. Let me edit return times, request times, counts and inspection minutes. Validate whole counts and same-day intervals. Hide results on invalid input.

Show the earliest feasible pickup for D in 15-minute steps from its requested start, keeping its duration. Finish inspection by 8 PM. Include a reset button and downloadable draft pick list with a conflict warning if needed.`,
    check: "At 1 PM the shop is short one body and one zoom until 1:15. The 1:15–4:15 rental fits even after C starts. If A returns at 1 PM, the earliest pickup moves to 1:45."
  },
  {
    tool: "Dots",
    title: "Which photos can ship?",
    summary: "Reconcile a client’s selects with retouch notes and the export folder. Catch the wrong crop before an entire catalog goes out.",
    steps: [
      "Paste the notes into a conversation with your dot. No drive access is needed.",
      "Ask a teammate to check the delivery list using just the filenames and written approvals.",
      "Try replacing the sample with an approved, redacted file list. Inspect the actual images yourself before delivery."
    ],
    prompt: `Prepare a delivery manifest for a product photographer. Work only from these fictional text records. Do not inspect files, move anything or send a gallery.

A · Client’s Monday selects for the store. Frames 08, 12, 16 and 19. Each needs a square JPG and a tall 4x5 JPG.
B · Client’s Tuesday correction. “Swap 16 for 21 in both sizes. Keep the others. Could we also get 08 as a banner? Let me know the fee.”
C · Retoucher’s sign-off. “08 and 19 approved at v2. 12 at v3 only, earlier version has old label. 21 at v1 still waiting for color approval.”
D · Export folder, all JPG. 08_sq_v2, 08_4x5_v2, 12_sq_v3, 12_4x5_v2, 16_sq_v1, 16_4x5_v1, 19_sq_v2, 19_4x5_v2, 21_sq_v1.

Make one row per required frame and crop with expected revision, actual file, evidence letter and next action. Separate missing files, stale versions, approvals outstanding and obsolete exports. Count required files and candidates for visual review. Give the retoucher a checklist and draft the single scope question for the photographer. Never claim that a filename proves image quality.`,
    check: "Eight files are required. Five qualify for visual review. Replace 12’s tall crop, hold 21’s square and flag its missing tall crop. Both 16s are obsolete. The banner still needs a quote."
  },
  {
    tool: "Tasks",
    title: "Why are these coming back?",
    summary: "Turn a store’s weekly returns email into a defect report. Compare rates by batch before blaming the biggest seller.",
    steps: [
      "Run the sample once in a normal chat. Leave your inbox disconnected.",
      "Compare the result with the return IDs. Remove the sales count for batch B and check that its rate becomes unknown.",
      "If your workspace supports Gmail triggers, review the draft for a single weekly digest. Check the sender, subject and access before enabling any task."
    ],
    prompt: `Preview a weekly quality report for a bag shop using only this fictional email. Do not schedule anything, connect apps, send messages or issue refunds.

Subject · Weekly returns review, canvas tote, closed April sales cohort
Sales · A sold 240 bags. B sold 60. C sold 40. All have completed the same return window.
Return log · One bag per distinct return ID.
R30 · A · seam split
R31 · A · changed mind
R32 · B · seam split
R33 · B · seam split
R32 · B · follow-up photo received
R34 · A · seam split
R35 · B · zipper stuck
R36 · batch tag unreadable · seam split
R37 · A · wrong color ordered

Report total unique returns, then all returns and reported seam issues per batch, as counts and percentages of units sold. Cite IDs. Keep unknown batches separate. Flag a batch for inspection if it has at least two unique seam reports and a seam rate above 2%. Show missing rates as unknown. Suggest one physical check and one record to retrieve. Avoid claims about the cause.

Finish with reusable instructions for reviewing each new weekly digest from our approved sender with this subject prefix. Read only its body, use the new figures and flag missing or conflicting inputs. Return a private draft for the owner.`,
    check: "Eight returns include one unknown batch. A has four returns and two seam reports out of 240 (0.83% seam rate). B has three and two out of 60 (3.33%). Inspect B. C has zero. Count R32 once."
  },
  {
    tool: "Space",
    title: "Rebuild the repair history",
    summary: "A laptop is back for the second time. Put two work orders, a parts note and conflicting approvals on one page for the technician.",
    steps: [
      "Paste this in ChatGPT after checking who can access your personal space.",
      "Open the page and highlight the quote that still needs a decision. Verify that each part belongs to this device.",
      "Ask a teammate which amount they would explain to the customer. Check the source of every charge before updating a real ticket."
    ],
    prompt: `Create a private page called Repeat visit in my personal ChatGPT space. Use only these fictional shop records. Send nothing and make no repairs or ticket changes.

Mon · Work order 481, laptop L7. Customer reports intermittent charging. Approved $90 diagnostic. Technician could not reproduce the fault. Paid $90 and collected.
Thu · Work order 506, L7. Same reported symptom. Manager agrees to credit Monday’s $90 once against a completed repair. No new diagnostic fee.
Thu · Estimate E1 on 506. Replace charging port, $140 part and $80 labor. Customer replies “OK to E1.”
Fri · Parts desk. “Original part unavailable. E2 replaces E1. $175 part, same labor. Awaiting customer decision.” Shop rule requires written acceptance of the current estimate before ordering.
Fri · Customer message. “How soon could it be ready?”
Fri · Bin label. Port received for 506A, device L8.

Create a dated service history and separate customer reports from technician findings. Compare both estimates with the one-time credit. Mark which amount is hypothetical, which was paid and what blocks ordering. Check the bin label. Give the next technician an action list and a two-sentence customer draft without a diagnosis or promised date. Cite a record for each claim.`,
    check: "Monday’s $90 was paid. E1 would leave $130. E2 would leave $165 after credit, a $35 increase. E2 needs approval. The part in the bin is for L8. No cause or completion time is established."
  },
  {
    tool: "Sites",
    title: "Will this class pay for itself?",
    summary: "Build a studio calculator for full-price seats, member rates and guest passes. See when one more booking triggers a second instructor.",
    steps: [
      "Paste the prompt in ChatGPT. Open the private Sites preview and check the starting totals.",
      "Try one more full-price sale. Then try two. Watch the staffing cost change.",
      "Replace every assumption with your own figures before relying on a result. Include any omitted costs in your separate budget."
    ],
    prompt: `Use @Sites to build a private, phone-friendly website for a printmaking studio. Use only these fictional figures, keep edits in browser memory and make no bookings or payments. No connected apps or public sharing.

Roster · 6 full-price seats at $65, 3 member seats at $45 and 1 guest pass at $0.
Venue · $220 per session. Capacity 14 including guests, excluding instructors.
Instructor · $180 per session plus an assistant at $110 whenever attendance exceeds 10.
Materials · $12 per attendee, guests included.
Ticketing · $2 per paid seat. No other costs in this exercise.

Show attendance, receipts by tier, each cost, total costs and the amount left after listed costs. Compare every possible number of additional full-price sales up to capacity in a table. Highlight the first count that covers costs and any count where the result turns negative again. Allow changes to counts, rates, staffing threshold, costs and capacity. Reject missing or negative values, fractional people and overbooking. Include Reset and a printable worksheet with assumptions. Label the result as an estimate before unlisted costs.`,
    check: "At ten attendees, $525 in receipts less $538 in costs leaves a $13 shortfall. The eleventh seat triggers the assistant. Eleven attendees leave a $72 gap, twelve leave $21 and thirteen put you $30 ahead."
  }
];
