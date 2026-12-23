// The examples are written out so anyone can practice without an account.
// A wrong draft is deliberate. It is never a response to a visitor's text.
export const lessons = [
  {
    id: 'bakery', shop: 'Bakery', art: 'bake', skill: 'Ask a clear question',
    headline: 'How many for Hudson?',
    scene: 'A gallery wants 36 more croissants on tomorrow’s early van. Before you say yes, check what you’ve promised Hudson. They usually get 18 plain and 18 chocolate.',
    record: 'Tuesday’s inbox',
    notes: [
      ['9:12 · Hudson', '“Could we get 36 plain instead of 18 tomorrow? Same number of chocolate.”'],
      ['9:47 · Hudson', '“Sorry, I counted a few people twice. Make it 30 plain and 18 chocolate.”'],
      ['10:02 · Your counter', '“We confirmed the 9:47 change for this Wednesday only.”'],
      ['10:16 · A coworker', '“Did anybody see this?” They forwarded the 9:12 email.']
    ],
    decision: 'What would you put on Wednesday’s bake sheet?',
    picks: [
      ['36 plain and 18 chocolate', 'That’s the first request. Check the time on the email your coworker forwarded.'],
      ['30 plain and 18 chocolate', 'Right. The person at the counter had already said yes to 30 plain and 18 chocolate. Your coworker forwarded an older email.'],
      ['18 plain and 18 chocolate', 'That’s their usual order. This Wednesday is the exception. Look at the counter note.']
    ],
    correct: 1,
    first: 'Can you sort out these emails?',
    why: 'That could get you a summary. But the baker needs a count. I’d ask for one line I can hand over and a way to double-check it.',
    request: 'Based on these notes, how many plain and how many chocolate croissants should we bake for Hudson on Wednesday? Give me one line for the baker and show me where we agreed to that count.',
    context: 'Hudson’s usual order is 18 plain and 18 chocolate croissants. Today is Tuesday.',
    draft: 'I’d put Hudson down for 36 plain and 18 chocolate on Wednesday. That’s what the 10:16 email says.',
    catch: 'Which note would help ChatGPT fix the count?',
    options: [
      ['The request at 9:12', 'That’s the one your coworker forwarded. It came before the correction.'],
      ['The forward at 10:16', 'That explains the mix-up. Which note says what the shop actually agreed to?'],
      ['The counter note at 10:02', 'That’s it. It tells you exactly which request the shop accepted.']
    ],
    evidence: 2,
    pushback: 'Hang on, the 10:16 email was a forward. What did we agree to at 10:02? Can you fix the count and put the right day on the sheet?',
    repaired: 'Wednesday only · Hudson · 30 plain + 18 chocolate = 48. The counter confirmed the 9:47 change at 10:02.',
    lesson: 'Check two things before you hand that over. The count should add up to 48, and next week’s order should stay put.',
    soloTitle: 'How many rolls for Friday?',
    solo: 'Your coworker is about to print the prep sheet. What would you ask ChatGPT to put on it?',
    fresh: [
      ['Monday', 'The shop confirmed 24 dinner rolls for Friday at noon.'],
      ['Yesterday', 'The customer asked to pick them up at 10 a.m. instead. The shop agreed.'],
      ['This morning', '“Any chance we could make it 30 rolls?” Nobody has answered yet.']
    ],
    key: 'Put down 24 rolls for Friday at 10 a.m. Ask the baker about the extra six before you promise them.',
    checks: ['Did you keep the agreed pickup time?', 'Did you leave the extra six off the sheet until someone says yes?'],
    keep: 'What goes on the prep sheet for [day]? Use these messages. Show the confirmed count and time, point to the reply that settled each one, and list anything still waiting for a yes.',
    field: 'Try it on a finished order where you know the answer. Leave names and contact details out. Compare the result with the ticket you actually used.',
    next: ['Can the bakery take 36 more?', './#story']
  },
  {
    id: 'cafe', shop: 'Café', art: 'coffee', skill: 'Explain the exception',
    headline: 'Should we take the sign down?',
    scene: 'It’s 5:55. Your new hire is closing the pickup counter for the first time. There’s a class in the back room and it’s still going.',
    record: 'What you told the team',
    notes: [
      ['Most nights', '“We close the pickup counter at six.”'],
      ['On class nights', '“If a class is still going at six, ask the shift lead when to close.”'],
      ['After closing', '“Once the counter is closed, take the pickup sign out of the window.”']
    ],
    decision: 'The clock hits six. What should the new hire do?',
    picks: [
      ['Ask the shift lead', 'Right. Only the shift lead can tell you when to close tonight.'],
      ['Take down the sign', 'That works on an ordinary night. What did the owner say about a class?'],
      ['Wait until class ends', 'That sounds reasonable, but the owner never gave that instruction. Who decides?']
    ],
    correct: 0,
    first: 'Can you translate my closing notes?',
    why: 'Think about the person reading this with a line of customers in front of them. Tell ChatGPT who it’s for and which detail they can’t afford to miss.',
    request: 'Our new hire is closing tonight. Can you turn my notes into a short guide in English and Spanish? Explain what to do at six and what changes if there’s still a class going on. Stick to my notes.',
    context: 'This is for the pickup counter at our café.',
    draft: 'Close the counter at six. If a class is running, close when it ends. Then take down the sign.',
    catch: 'Which part would make you stop before handing this to a new hire?',
    options: [
      ['“At six”', 'Six is the normal closing time. Look at what the draft tells someone to do on a class night.'],
      ['“Close when it ends”', 'Exactly. The draft made up a closing time. The shift lead makes that call.'],
      ['“Take down the sign”', 'That part is in the note. Check who gets to decide when the counter closes.']
    ],
    evidence: 1,
    pushback: 'I didn’t say to close when class ends. Who do my notes say to ask? Put that in both versions, along with when to take the sign down.',
    repaired: 'Close the pickup counter at six. If a class is still going at six, ask the shift lead when to close. Take down the sign after closing.',
    secondLanguage: 'Cierra el mostrador de recogida a las seis. Si a esa hora todavía hay una clase, pregúntale a la persona a cargo del turno cuándo cerrar. Quita el letrero después de cerrar.',
    lesson: 'Ask a coworker who reads Spanish to explain the rule back to you. If they say “I’d ask the shift lead,” the important part made it through.',
    soloTitle: 'Where does the yogurt go?',
    solo: 'It’s Saturday morning. A new hire has two pickup bags, one with muffins and one with yogurt. What would you ask ChatGPT to write for the shelf?',
    fresh: [
      ['Pickup bags', 'Most bags go on the shelf by the door.'],
      ['Anything chilled', 'Put the whole bag in the fridge. Leave a pickup card on the shelf.']
    ],
    key: 'The bag of muffins goes on the shelf. The entire bag with yogurt goes in the fridge. Only its pickup card goes on the shelf.',
    checks: ['Would a new hire know where to put each bag?', 'Did you keep the pickup card in the instructions?'],
    keep: 'Write a short note for someone doing [job] for the first time. Use only these notes. Say what usually happens, what changes on an unusual day, and who to ask if the notes don’t cover it.',
    field: 'Choose one rule people often ask you about. Give a coworker the draft and ask them to walk you through an ordinary day and a day when the rule changes.',
    next: ['Practice a shift in English or Spanish', 'coffee.html']
  },
  {
    id: 'restaurant', shop: 'Restaurant', art: 'invoice', skill: 'Check a bill',
    headline: 'Did we get the whole credit?',
    scene: 'Your supplier sent a bill for $792. Two cases of tomatoes went straight back on the truck. The driver came by again on Wednesday. You’re still waiting for a tin of oil.',
    record: 'Bill 614 and the delivery slips',
    notes: [
      ['Bill 614 · $792', '12 cases of tomatoes at $28 each, 8 cases of lemons at $34, and 4 tins of oil at $46.'],
      ['Tuesday', '10 cases of tomatoes came off the truck. You sent 2 of those back. You kept all 8 cases of lemons and 3 tins of oil.'],
      ['Wednesday', 'The driver brought 2 more cases of tomatoes. No oil.'],
      ['Credit for bill 614', '$28 for one case of tomatoes.'],
      ['Credit for bill 641', '$46 for a tin of oil.']
    ],
    decision: 'Which credit would you take off this bill?',
    picks: [
      ['Both credits', 'They’re for the right products, but look closely at the two bill numbers.'],
      ['Just the $46 for oil', 'The oil is missing. Is the credit for this delivery? Look at the last two digits.'],
      ['Just the $28 for tomatoes', 'Yes. The oil credit belongs to bill 641. This one is 614.']
    ],
    correct: 2,
    first: 'Does this bill look right?',
    why: 'A yes or no won’t help much when you call the supplier. Ask for the count behind each charge. You can check one line at a time.',
    request: 'I’m about to call the supplier about bill 614. Can you show me what we kept and what each item cost? Which credits belong to this bill? If the numbers don’t match, walk me through the difference.',
    context: 'Here’s everything on the bill, along with the delivery slips.',
    draft: 'I’d ask about $28 for tomatoes. You already have a $46 credit for the missing oil, so that part is settled.',
    catch: 'What should ChatGPT check again?',
    options: [
      ['The bill number on the oil credit', 'Exactly. That $46 belongs to a different delivery.'],
      ['The price of the lemons', 'All eight arrived at the price on the bill. Look at the credit slips instead.'],
      ['Whether a case costs $28', 'The price is right. Look for a credit that belongs to a different bill.']
    ],
    evidence: 0,
    pushback: 'Take another look at the bill number on each credit. Which one is for 614? What are we being charged for that we didn’t get?',
    repaired: 'You kept 10 cases of tomatoes ($280), 8 cases of lemons ($272) and 3 tins of oil ($138). That’s $690. The supplier is still charging $764 after the $28 credit. Ask about the $74 difference.',
    lesson: 'Count the tomatoes yourself. Ten came off the truck, two went back, then two more came in. That leaves ten. That leaves one $28 case and a $46 tin of oil to ask about. Check with the supplier before changing a payment.',
    soloTitle: 'Next week, it’s paper cups.',
    solo: 'You’re about to call the supplier. What would you ask ChatGPT to check before you pick up the phone?',
    fresh: [
      ['Bill 208', 'Six boxes of cups at $18 each.'],
      ['Deliveries', 'Four boxes arrived Monday and one more came Tuesday.'],
      ['Two credits', 'There’s an $18 credit for bill 208 and another $18 credit for bill 280.']
    ],
    key: 'There’s nothing more to request on bill 208. Six boxes cost $108. One $18 credit brings that down to $90, exactly what five boxes cost.',
    checks: ['Did you count both deliveries?', 'Did you leave the credit for bill 280 alone?', 'Did you check whether a call was even necessary?'],
    keep: 'Compare bill [number] with these slips. Count each delivery and return once. Show what I kept, which credits belong to this bill and any difference I should ask about. If the numbers match, say so.',
    field: 'Try this on a bill you’ve already settled. Remove supplier names, bank details and account numbers. Use made-up labels for the bills so you can still match the slips.',
    next: ['Check a contractor’s invoice', 'change.html']
  }
];
