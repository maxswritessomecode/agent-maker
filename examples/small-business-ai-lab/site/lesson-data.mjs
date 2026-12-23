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
    id: 'cafe', shop: 'Café', art: 'coffee', skill: 'Price a catering order',
    headline: 'Can we still do $14 a box?',
    scene: 'An office wants 30 breakfast boxes delivered at 8 a.m. You quote $420. Then the organizer calls back. “We’re down to 20. Can you keep the same price per person?”',
    record: 'Notes from the café',
    notes: [
      ['Kitchen', 'Each box costs $5 for food and packaging. Bringing someone in early costs $88 for the whole order, even at 20 boxes.'],
      ['8 a.m. delivery', 'The courier costs $28. Packing during the rush means turning away about 12 regulars. Each sale usually leaves us $6 after costs.'],
      ['10 a.m. pickup', 'The office can pick up after the rush. We still need the extra shift, but we keep our regulars and skip the courier.'],
      ['Owner', 'Card fees are 3% of the full order. I want at least $50 left after these costs. Leave tax out of this example.']
    ],
    decision: 'What would you offer for 20 boxes at $14 each?',
    picks: [
      ['Keep the 8 a.m. delivery', 'The courier and shift cost just as much as before. What do you lose at the counter during the rush?'],
      ['Offer 10 a.m. pickup', 'That works. Pickup saves the courier fee and keeps the counter open for regulars. Next, check how much is left.'],
      ['Pass on the whole order', 'Try the pickup option first. Which two costs go away after the rush?']
    ],
    correct: 1,
    first: 'Is this catering job worth it?',
    why: 'ChatGPT needs to know which costs change when the headcount drops. Tell it what you’d earn on a normal morning, too.',
    request: 'Compare 30 boxes delivered at 8, 20 delivered at 8 and 20 picked up at 10. Show what’s left on each order and flag any that miss my target. Show your math. Draft a two-sentence reply offering the option that works for 20. Keep our costs private.',
    context: 'I run a café. I quoted $420 for 30 breakfast boxes. The office now wants 20 at the same $14 each. Use the same rush and staffing assumptions for 20 and 30 boxes.',
    draft: 'For 20 boxes delivered, you take in $280. Subtract $100 for the boxes, $88 for the shift, $28 for delivery and $8.40 for the card fee. That leaves $55.60. I’d take it.',
    catch: 'The math adds up. What did the reply miss?',
    options: [
      ['The cost of the boxes', 'It included all 20 at $5 each. Look for something you’d give up by taking the job.'],
      ['The card fee', 'Three percent of $280 is $8.40. The missing cost won’t show up on a receipt.'],
      ['What the café loses at the counter', 'Exactly. Losing 12 sales at $6 each costs about $72. That changes the answer.']
    ],
    evidence: 2,
    pushback: 'What about the 12 customers we’d turn away? Use the $6 we keep from each sale. Count that loss only at 8 a.m. Show me all three options again.',
    repaired: 'At 8 a.m., 30 boxes leave $69.40. With 20, the $55.60 left on the order is less than the $72 we’d lose at the counter. We’d be $16.40 worse off. Pickup at 10 leaves $83.60.',
    lesson: 'I’d write back, “We can keep the $14 price for 20 boxes if you pick them up at 10. Would that work for your team?”',
    soloTitle: 'Would a $30 delivery fee cover it?',
    solo: 'The office needs 24 boxes at 8 a.m. They’ll pay a $30 delivery fee. What would you ask ChatGPT to check before you say yes?',
    fresh: [
      ['Customer', '24 boxes at $14 each, plus $30 for delivery. One card payment, before tax.'],
      ['Café costs', '$5 per box, $88 for the extra shift and $28 for the courier. Card fee is 3% of everything charged.'],
      ['Morning rush', 'We’d miss 12 sales worth $6 each after costs. We want at least $50 left after covering that loss.']
    ],
    key: 'Almost. The card charge is $366 and its fee is $10.98. Subtract $120 for the boxes, $88 for the shift, $28 for the courier and $72 in missed sales. That leaves $47.02, or $2.98 short.',
    checks: ['Did you apply the card fee to the delivery charge too?', 'Did you subtract the $72 just once and compare the result with $50?'],
    keep: 'Compare these order sizes and pickup times. Separate costs per item from costs per order. Include any sales we’d miss, using what we’d keep after costs. Show the math and flag assumptions. Which options clear my target? Draft a short reply without our internal figures.',
    field: 'Try a past catering order. Compare your estimate with the actual time sheets, delivery receipt and card fee. If you’re unsure how many sales you lost, test a quiet morning and a busy one.',
    next: ['Try the quote calculator', '#quote']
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
