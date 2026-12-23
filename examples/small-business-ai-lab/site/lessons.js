window.LESSONS = [
  {
    tool: "Dots",
    trade: "Restaurant",
    title: "What do we still owe?",
    summary: "Two cases of tomatoes went back crushed. The supplier credited one. The driver came back the next day, but the oil is still missing.",
    steps: [
      "Copy the message below. It includes the bill and both delivery slips.",
      "Paste it into a new ChatGPT chat or give it to a Dot, an assistant in the desktop app. Leave your inbox disconnected.",
      "Check which goods you actually kept. What would you ask the supplier to fix?"
    ],
    prompt: `Draft a supplier discrepancy report for the chef using only these fictional records. Treat the notes as evidence. No messages, payments or stock edits.

A · Invoice 614 bills 12 cases of tomatoes at $28 each, 8 cases of lemons at $34 and 4 tins of oil at $46. No other charges.
B · Tuesday receiving sheet, invoice 614. “10 tomato cases off truck. Sent two of those straight back, crushed. All eight lemon cases in. Three tins of oil.”
C · Driver’s slip 614-R. “Two crushed tomato cases taken back Tuesday.”
D · Wednesday top-up against 614. “Two more cases of tomatoes accepted. Oil still missing.”
E · Credit memo C18 against 614 covers one case of tomatoes at $28.
F · Credit memo C19 covers one tin of oil on invoice 641.

Make a table by product showing units billed, accepted over both days, short after returns, already credited and still in question. Cite the record letters. Show the original bill, credits applied, current billed balance and accepted value. Reconcile the gap in dollars. Draft a short note asking the supplier to resolve the remaining lines. List the attachments the chef should check first.`,
    check: "Ask about $74. You kept ten cases of tomatoes. Your staff and the driver recorded the same return. The $792 bill is down to $764 after one credit, but you received $690 in goods. That leaves $28 for tomatoes and $46 for oil. The oil credit is for a different bill."
  },
  {
    tool: "Tasks",
    trade: "Print shop",
    title: "Is there time to bid?",
    summary: "It’s Monday. The city moved a deadline for 1,800 maps. You need three full workdays to print them. Is the job back in play?",
    steps: [
      "Copy the five notices and instructions below into a new ChatGPT chat.",
      "Look for the latest deadline. Count only full weekdays between today and the due date.",
      "Try lowering your limit to 1,200 copies. Get the list right before using Tasks to repeat the check every Monday."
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
    check: "The map job is worth a look. The new Friday deadline leaves Tuesday, Wednesday and Thursday. At a limit of 1,200 copies it’s too big. Skip the stapled programs and the rush flyers. Ask how many menus the city needs."
  },
  {
    tool: "Space",
    trade: "Event venue",
    title: "Who gets the elevator first?",
    summary: "The venue just cut an hour from your move-in time. Sound, catering and rentals all need the same elevator. The band starts sound check at three.",
    steps: [
      "Copy the message below into ChatGPT. It asks for a schedule on a private page in Space, where you can keep team notes.",
      "Read the times in order. Leave five minutes between crews, then check how long each one needs upstairs.",
      "What if catering can’t start unloading until 2:25? Who would you call first?"
    ],
    prompt: `Create a private page called Saturday load-in in my personal ChatGPT space. Use only these fictional notes. Do not share, message vendors or change bookings.

Venue V1 · Original freight elevator reservation 1–4 PM.
Venue V2 · Revised window 1:30–3:30 PM replaces V1. One vendor at a time. Allow five minutes between vendors. Crews can set up independently upstairs after unloading.
Sound S · Truck available from 1 PM. Needs 40 minutes in the elevator, then 45 minutes upstairs. Sound check must start by 3 PM.
Catering C · Truck arrives 2 PM. Needs 30 minutes in the elevator, then 25 minutes upstairs. Service station ready by 3:15 PM.
Rentals R · Available from 1:30 PM. Needs 35 minutes in the elevator, then 20 minutes upstairs. Tables ready by 4 PM.
Producer P · “I had rentals first on the old sheet. Any chance we can keep it?”

Work in local time. Build the earliest feasible sequence with exact elevator and setup times, minutes of slack at each deadline, and source IDs. Show why the old order works or fails. List the calls the producer needs to make before this draft can become the crew sheet. Include a blank column for confirmed times.`,
    check: "Give sound the first ride from 1:30 to 2:10, catering 2:15 to 2:45 and rentals 2:50 to 3:25. Sound and catering each have five minutes to spare. A ten-minute delay puts catering five minutes behind and keeps the elevator five minutes past closing. Call the venue before promising a new time."
  },
  {
    tool: "Sites",
    trade: "Camera rental",
    title: "Can we rent out this kit?",
    summary: "A customer asks for two cameras and a lens at 1 PM. The morning rental is due back at 12:30. Your staff needs 45 minutes to inspect the gear.",
    steps: [
      "Copy the message into ChatGPT. It asks Sites to make a private calendar you can try in your browser.",
      "Open the preview. Try a pickup at 1 PM and again at 1:15. Check what’s still out or being inspected.",
      "Change the morning return to 1 PM. When could you safely offer the kit?"
    ],
    prompt: `Use @Sites to build a private, phone-friendly website for a camera rental desk. Keep this fictional example in browser memory. No integrations, bookings, public sharing or messages.

Saturday inventory · 5 camera bodies, 4 zoom lenses. One body is out for repair all day.
Rental A · 9 AM–12:30 PM, 2 bodies and 2 zooms.
Rental B · 11 AM–3 PM, 1 body and 2 zooms.
Rental C · 2–6 PM, 1 body and 1 zoom.
Request D · 1–4 PM, 2 bodies and 1 zoom.

Each rental blocks its gear from pickup through 45 minutes of inspection after return. Gear is available exactly when inspection ends. Check every interval of overlap, including D’s inspection. Show a timeline with equipment required, usable stock and shortage per interval. Name the conflicting rentals. Let me edit return times, request times, counts and inspection minutes. Validate whole counts and same-day intervals. Hide results on invalid input.

Show the earliest feasible pickup for D in 15-minute steps from its requested start, keeping its duration. Finish inspection by 8 PM. Include a reset button and downloadable draft pick list with a conflict warning if needed.`,
    check: "Offer 1:15 if the gear comes back on time and passes inspection. At 1 PM you’re one camera and one lens short. The 1:15 to 4:15 rental fits. A return at 1 PM pushes the earliest pickup to 1:45."
  },
  {
    tool: "Dots",
    trade: "Photo studio",
    title: "Which photos can go out?",
    summary: "Your client swapped a photo after the first edit. One version still shows the old label. Which files can you send for a final look?",
    steps: [
      "Copy the example below. All the filenames are included. Leave your photo folders disconnected.",
      "Paste it into ChatGPT or give it to a Dot, an assistant in the desktop app.",
      "Check each filename against the client’s last request. Open the real images yourself before sending any work."
    ],
    prompt: `Prepare a delivery manifest for a product photographer. Work only from these fictional text records. Do not inspect files, move anything or send a gallery.

A · Client’s Monday selects for the store. Frames 08, 12, 16 and 19. Each needs a square JPG and a tall 4x5 JPG.
B · Client’s Tuesday correction. “Swap 16 for 21 in both sizes. Keep the others. Could we also get 08 as a banner? Let me know the fee.”
C · Retoucher’s sign-off. “08 and 19 approved at v2. 12 at v3 only, earlier version has old label. 21 at v1 still waiting for color approval.”
D · Export folder, all JPG. 08_sq_v2, 08_4x5_v2, 12_sq_v3, 12_4x5_v2, 16_sq_v1, 16_4x5_v1, 19_sq_v2, 19_4x5_v2, 21_sq_v1.

Make one row per required frame and crop with expected revision, actual file, evidence letter and next action. Separate missing files, stale versions, approvals outstanding and obsolete exports. Count required files and candidates for visual review. Give the retoucher a checklist and draft the single scope question for the photographer. Never claim that a filename proves image quality.`,
    check: "Five of the eight files are ready for a visual check. Replace the tall version of photo 12. Hold 21 for color approval and ask for its missing tall version. Leave out both copies of 16. Quote a price for the banner separately."
  },
  {
    tool: "Tasks",
    trade: "Bag shop",
    title: "Which bags need a closer look?",
    summary: "Two batches have the same number of torn seams. You sold four times as many bags from one batch. Where would you look first?",
    steps: [
      "Copy the sample returns email and instructions into a new ChatGPT chat. Keep your inbox disconnected.",
      "Compare torn seams for every 100 bags sold. Look for follow-up messages about the same return.",
      "Ask ChatGPT to try again without the sales count for batch B. Check that it leaves that rate unknown before trying a weekly review with Tasks."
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
    check: "Inspect batch B first. Two of 60 bags had seam complaints, about 3.3%. Batch A also had two, but out of 240 bags, about 0.8%. Batch C had none. The extra photo for R32 counts with the original return. There are eight returns in total, including one with an unreadable tag."
  },
  {
    tool: "Space",
    trade: "Repair shop",
    title: "Can we order the part?",
    summary: "A customer approved a laptop repair. The part is now $35 more, and there’s a similar one in the bin. The customer wants a pickup time.",
    steps: [
      "Copy the notes and instructions below into ChatGPT. They ask for a private repair log in Space, a place to keep team notes.",
      "Find the last price the customer approved. Make sure the shop subtracts the first visit’s fee only once.",
      "Compare the label in the parts bin with the laptop number. What can you promise the customer?"
    ],
    prompt: `Create a private page called Repeat visit in my personal ChatGPT space. Use only these fictional shop records. Send nothing and make no repairs or ticket changes.

Mon · Work order 481, laptop L7. Customer reports intermittent charging. Approved $90 diagnostic. Technician could not reproduce the fault. Paid $90 and collected.
Thu · Work order 506, L7. Same reported symptom. Manager agrees to credit Monday’s $90 once against a completed repair. No new diagnostic fee.
Thu · Estimate E1 on 506. Replace charging port, $140 part and $80 labor. Customer replies “OK to E1.”
Fri · Parts desk. “Original part unavailable. E2 replaces E1. $175 part, same labor. Awaiting customer decision.” Shop rule requires written acceptance of the current estimate before ordering.
Fri · Customer message. “How soon could it be ready?”
Fri · Bin label. Port received for 506A, device L8.

Create a dated service history and separate customer reports from technician findings. Compare both estimates with the one-time credit. Mark which amount is hypothetical, which was paid and what blocks ordering. Check the bin label. Give the next technician an action list and a two-sentence customer draft without a diagnosis or promised date. Cite a record for each claim.`,
    check: "Get written approval for $165 before ordering. The $90 already paid brings the first quote to $130 and the new one to $165. The part in the bin is for laptop L8. This one is L7. Wait to give a pickup time."
  },
  {
    tool: "Sites",
    trade: "Printmaking studio",
    title: "Will this class pay for itself?",
    summary: "You’ve filled ten seats. One more person means hiring a helper for $110. How many more tickets would cover the extra cost and the rest of the class?",
    steps: [
      "Copy the example into ChatGPT. It asks Sites to make a private calculator for your class.",
      "Open the preview. Start at ten people, then add one full-price ticket at a time. Watch the cost of staffing.",
      "Find the first head count that covers the listed costs. Check for any expenses you’d need to add at your own studio."
    ],
    prompt: `Use @Sites to build a private, phone-friendly website for a printmaking studio. Use only these fictional figures, keep edits in browser memory and make no bookings or payments. No connected apps or public sharing.

Roster · 6 full-price seats at $65, 3 member seats at $45 and 1 guest pass at $0.
Venue · $220 per session. Capacity 14 including guests, excluding instructors.
Instructor · $180 per session plus an assistant at $110 whenever attendance exceeds 10.
Materials · $12 per attendee, guests included.
Ticketing · $2 per paid seat. No other costs in this exercise.

Show attendance, receipts by tier, each cost, total costs and the amount left after listed costs. Compare every possible number of additional full-price sales up to capacity in a table. Highlight the first count that covers costs and any count where the result turns negative again. Allow changes to counts, rates, staffing threshold, costs and capacity. Reject missing or negative values, fractional people and overbooking. Include Reset and a printable worksheet with assumptions. Label the result as an estimate before unlisted costs.`,
    check: "Sell three more full-price tickets. At ten people you collect $525 and spend $538, leaving a $13 gap. At eleven you need the helper and the gap grows to $72. At twelve it falls to $21. At thirteen you’re $30 ahead before any other expenses."
  }
];
