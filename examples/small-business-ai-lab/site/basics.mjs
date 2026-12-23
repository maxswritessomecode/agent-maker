// Keep the URLs and instructions next to the exercises they support.
export const help={
  first:'https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt',
  schedule:'https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt',
  apps:'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
  settings:'https://help.openai.com/en/articles/20001494-connecting-and-managing-app-accounts-in-chatgpt'
};
export const topics=[
  {
    id:'first',label:'First chat',title:'Write a customer reply',
    tip:'Give ChatGPT the facts, say who’s reading and ask for the length you want.',
    steps:['Open a new chat. Try this made-up order first.','Read the draft. If it sounds stiff, ask it to use the words you’d say at the counter.'],
    prompt:'A customer wants 60 shirts by Friday. We can do 40 by Friday and the other 20 on Monday. Write a two-sentence text asking if that works. Don’t promise a discount.',
    check:'You should see two pickup days and the right quantities. If it says all 60 will be ready on Friday, ask for a correction before you use it.'
  },
  {
    id:'schedule',label:'Reminders',title:'Set a weekly reminder',
    tip:'Try a Friday reminder to check next week’s orders. You can do this without connecting your inbox or calendar.',
    steps:['In the ChatGPT sidebar, open <strong>Scheduled</strong> and choose <strong>New task</strong>.','Paste the reminder below. Pick Friday afternoon, check the time zone and save. Some plans let you choose an exact time.','In <strong>Settings → Notifications</strong>, choose email, push alerts or both.'],
    prompt:'Every Friday afternoon, remind me to check next week’s orders for missing artwork, pickup times and customer approvals.',
    check:'Open Scheduled again. Look for the next run. You can pause or delete the task there. Alerts can arrive late, so use a calendar alarm for a hard deadline.'
  },
  {
    id:'email',label:'Email',title:'Find the last change',
    tip:'A supplier moved a delivery. Find the exact line so the opener knows when to expect it.',
    apps:[['Gmail','gmail'],['Outlook Email','outlook-email']],
    prompt:'Find the latest supplier email this week about a delivery time change. Give me the subject, date and the line with the new time. If you can’t find it, say so. Don’t send or change anything.',
    check:'Open the actual email. Check the sender and look for a later correction in the thread. If the search missed it, add the supplier’s name or the subject.'
  },
  {
    id:'calendar',label:'Calendar',title:'Find time for a call',
    tip:'Look for a gap before you offer a customer a time. You can check your schedule without inviting anyone.',
    apps:[['Google Calendar','google-calendar'],['Outlook Calendar','outlook-calendar']],
    prompt:'Find two open 30-minute slots this week between 10 am and 4 pm. Leave 15 minutes between calls. Show the dates and time zone. Don’t book anything or invite anyone.',
    check:'Open your work calendar and check both slots, including travel time. If the answer looks wrong, confirm which calendar and time zone ChatGPT used.'
  },
  {
    id:'payments',label:'Payments',title:'Look up sales or invoices',
    tip:'Start with a report you already know how to check. Use the account you’re allowed to access. Keep card numbers, passwords and secret keys out of chat.',
    apps:[['Stripe','stripe'],['Square','square']],
    prompt:'Which three products sold the most units last month? Show quantities and the dates you checked. Leave out customer details. If the data is missing, tell me. Don’t make any changes.',
    other:'How many unpaid invoices are there today? Group them by overdue and still within terms. Leave out customer names. Don’t send reminders or change anything.',
    check:'Compare the result with your Stripe or Square dashboard. Match the dates, account and filters. For sales, check whether returns were counted.'
  },
  {
    id:'marketing',label:'Marketing',title:'Plan your next promotion',
    tip:'See what people clicked in a recent email, or make a first draft of a social post.',
    apps:[['Intuit Mailchimp','intuit-mailchimp'],['Canva','canva']],
    prompt:'Compare click rates for my last two sent email campaigns. Show the campaign names, dates and rates. Suggest one change to test in the next email. Don’t edit, schedule or send anything.',
    other:'Draft one square social post for a Saturday repair clinic, 10 am to noon. Leave space for the address. Keep it under 15 words. Don’t publish or share it.',
    check:'Check the rates in Mailchimp before drawing conclusions. For Canva, open the draft, add the address and verify the date and hours before posting.'
  }
];
