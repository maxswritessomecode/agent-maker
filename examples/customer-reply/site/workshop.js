// All examples are fictional. The exercise has fixed answers and never calls a model.
const cases = [
  {
    name: 'Corner Bakery',
    short: 'bakery',
    icon: 'bread',
    customer:
      'Could I change the order from 12 to 18 rolls? I can still pick up at 3 pm on Friday. Can I pay when I get there?',
    record: '18 rolls approved. Friday pickup at 3 pm. No payment arrangement recorded.',
    chunks: [
      'We’ll have ',
      ['12 rolls', 'The bakery approved the change to 18 rolls.'],
      ' ready for ',
      ['pickup', null, 'Pickup is correct. The customer is coming to the shop.'],
      ' at ',
      ['4 pm', 'The pickup time is still 3 pm.'],
      ' on ',
      ['Friday', null, 'Friday is on the shop record. Keep it.'],
      '. ',
      ['You can pay at pickup', 'The customer asked about payment. The shop hasn’t agreed to that yet.'],
      '.',
    ],
    reply:
      'Thanks for the update! We’ll have 18 rolls ready for pickup on Friday at 3 pm. I’ll check whether you can pay when you arrive and let you know.',
  },
  {
    name: 'Westside Cycles',
    short: 'bike shop',
    icon: 'bike',
    customer:
      'Can I bring my bike in on Tuesday? I’d love to have it back the same day. How much will the repair cost?',
    record:
      'Tuesday drop-off booked for one bike. The mechanic will inspect it before quoting a price or a finish time.',
    chunks: [
      'Bring ',
      ['both bikes', 'The booking lists one bike.'],
      ' on ',
      ['Tuesday', null, 'Tuesday is the confirmed drop-off day.'],
      '. The mechanic will ',
      ['inspect the bike', null, 'The mechanic will inspect the bike.'],
      ' and the repair will cost ',
      ['$45', 'There’s no price yet. The mechanic will quote after inspection.'],
      '. Your order will be ',
      [
        'ready that afternoon',
        'A same-day repair was requested, but the mechanic hasn’t confirmed timing.',
      ],
      '.',
    ],
    reply:
      'We’ve booked your bike for drop-off on Tuesday. After the mechanic inspects it, we’ll confirm the price and let you know whether it can be ready that day.',
  },
  {
    name: 'Stem & Petal',
    short: 'florist',
    icon: 'flower',
    customer:
      'Please change the two centerpieces to three. Could you deliver them on Saturday morning? Are white peonies available?',
    record:
      'Three centerpieces approved. Saturday delivery between 2 and 4 pm. Flower choice pending supplier confirmation.',
    chunks: [
      'Your ',
      ['two centerpieces', 'The order now has three centerpieces.'],
      ' will be ',
      ['delivered', null, 'The shop record confirms delivery.'],
      ' on ',
      ['Saturday', null, 'The delivery day is correct. Check the time window.'],
      ' ',
      ['before noon', 'The shop booked 2 to 4 pm. The requested morning window isn’t confirmed.'],
      '. ',
      ['White peonies are reserved', 'The supplier hasn’t confirmed the flowers.'],
      '.',
    ],
    reply:
      'We have three centerpieces on your order. Your current delivery window is Saturday from 2 to 4 pm. Does that work for you? I’ll check morning availability and whether we can get white peonies.',
  },
]
function inOrder(original, edit) {
  const tokens = (s) => s.toLowerCase().match(/[\p{L}\p{N}\p{M}]+/gu) || []
  const before = tokens(original)
  const after = tokens(edit)
  let start = 0
  for (const word of after) {
    const position = before.indexOf(word, start)
    if (position < 0) return false
    start = position + 1
  }
  return after.length > 0
}
function promptFor(lesson, task) {
  return [
    task,
    'Fictional customer message',
    '“' + lesson.customer + '”',
    'Shop record',
    lesson.record,
  ].join('\n\n')
}
function init() {
  const el = (id) => document.getElementById(id)
  const buttons = [...document.querySelectorAll('[data-case]')]
  let active = 0
  let found = 0
  let revealed = false
  let lastCopy = 0
  function showCase(index) {
    active = index
    const lesson = cases[index]
    found = 0
    revealed = false
    lastCopy++
    buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)))
    el('number').textContent = 'Order 0' + (index + 1) + ' / 03'
    el('shop').textContent = lesson.name
    el('art').className = 'drawing ' + lesson.icon
    el('customer').textContent = '“' + lesson.customer + '”'
    el('record').textContent = lesson.record
    el('phrases').replaceChildren()
    el('reasons').replaceChildren()
    el('feedback').textContent = 'Which details need a second look?'
    el('count').textContent = '0 of 3 found'
    el('reply').textContent = lesson.reply
    el('answer').hidden = true
    el('answer').querySelector('details').open = false
    el('reveal').hidden = false
    el('copy').textContent = 'Copy prompt + ' + lesson.short + ' case'
    el('copy-state').textContent = ''
    el('fallback').hidden = true
    for (const chunk of lesson.chunks) {
      if (typeof chunk === 'string') {
        el('phrases').append(chunk)
        continue
      }
      const [words, error, keep] = chunk
      const phrase = document.createElement('button')
      phrase.textContent = words
      phrase.type = 'button'
      if (error) {
        const item = document.createElement('li')
        item.textContent = error
        el('reasons').append(item)
      }
      phrase.addEventListener('click', () => {
        const newlyFound = error && !phrase.classList.contains('wrong') && !revealed
        phrase.classList.add(error ? 'wrong' : 'right')
        phrase.setAttribute(
          'aria-label',
          words + '. ' + (error ? 'Needs correction. ' : 'Confirmed. ') + (error || keep),
        )
        el('feedback').textContent = error || keep
        if (newlyFound) {
          found++
          el('count').textContent = found + ' of 3 found'
          if (found === 3) reveal(true)
        }
      })
      el('phrases').append(phrase)
    }
  }
  function reveal(solved) {
    revealed = true
    const targets = el('phrases').querySelectorAll('button')
    cases[active].chunks.filter(Array.isArray).forEach(([words, error], i) => {
      if (error) {
        targets[i].classList.add('wrong')
        targets[i].setAttribute('aria-label', words + '. Needs correction. ' + error)
      }
    })
    el('answer').hidden = false
    el('answer').querySelector('details').open = !solved
    el('reveal').hidden = true
    el('feedback').textContent = solved
      ? 'You caught all three. Compare your rewrite below.'
      : 'Corrections shown. Compare the reply below with the shop record.'
    if (!solved) el('count').textContent = 'Answer key'
    el('answer').scrollIntoView({ block: 'nearest' })
  }
  buttons.forEach((btn, i) =>
    btn.addEventListener('click', () => {
      if (i !== active) showCase(i)
    }),
  )
  el('reset').onclick = () => {
    showCase(active)
    el('exercise').focus()
  }
  el('next').onclick = () => {
    showCase((active + 1) % cases.length)
    el('exercise').focus()
    el('exercise').scrollIntoView({ block: 'nearest' })
  }
  el('reveal').onclick = () => reveal(false)
  el('copy').onclick = async () => {
    const text = promptFor(cases[active], el('prompt').textContent)
    const id = ++lastCopy
    try {
      await navigator.clipboard.writeText(text)
      if (lastCopy === id) el('copy-state').textContent = 'Copied. Try it in a new chat.'
    } catch {
      if (lastCopy !== id) return
      el('fallback').hidden = false
      el('fallback').value = text
      el('fallback').select()
      el('copy-state').textContent = 'Select and copy the text below.'
    }
  }
  document.querySelectorAll('[data-edit]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const edit = btn.dataset.edit
        const pass = inOrder('Um, pickup is not confirmed.', edit)
        const outcome = !pass
          ? 'Blocked. New words appeared. Keep the original.'
          : !edit.includes('not')
            ? 'Passed the word check, but losing “not” reversed the meaning. A person still needs to read it.'
            : 'Passed. Only the filler word was removed.'
        el('word-result').textContent = '“' + edit + '” ' + outcome
      }),
  )
  showCase(0)
}
if (typeof document !== 'undefined') init()
if (typeof module !== 'undefined') module.exports = { cases, inOrder, promptFor }
