const test = require('node:test')
const assert = require('node:assert/strict')
const { cases, inOrder, promptFor } = require('./site/workshop.js')
const expected = [
  ['12 rolls', '4 pm', 'You can pay at pickup'],
  ['both bikes', '$45', 'ready that afternoon'],
  ['two centerpieces', 'before noon', 'White peonies are reserved'],
]
cases.forEach((lesson, index) => {
  test(lesson.name + ' offers three errors and two supported details', () => {
    const phrases = lesson.chunks.filter(Array.isArray)
    assert.equal(phrases.length, 5)
    assert.deepEqual(
      phrases.filter((p) => p[1]).map((p) => p[0]),
      expected[index],
    )
    for (const [text, wrong, correct] of phrases) {
      assert.ok(text)
      assert.notEqual(Boolean(wrong), Boolean(correct))
    }
    const prompt = promptFor(lesson, 'Create a draft.')
    for (const item of [lesson.record, lesson.customer]) assert.ok(prompt.includes(item))
    assert.ok(!prompt.includes(lesson.reply))
  })
})
test('Order check rejects additions and reordering but cannot catch an omitted negative', () => {
  const before = 'Um, pickup is not confirmed.'
  assert.ok(inOrder(before, 'Pickup is not confirmed.'))
  assert.ok(!inOrder(before, 'Pickup is not confirmed. Let me explain.'))
  assert.ok(!inOrder(before, 'Is pickup confirmed?'))
  assert.ok(!inOrder(before, ''))
  assert.ok(inOrder(before, 'Pickup is confirmed.'))
})
