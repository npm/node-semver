'use strict'

const { test } = require('tap')
const { compareIdentifiers, rcompareIdentifiers } = require('../../internal/identifiers')

test('rcompareIdentifiers and compareIdentifiers', (t) => {
  const set = [
    ['1', '2'],
    ['alpha', 'beta'],
    ['0', 'beta'],
    [1, 2],
  ]
  set.forEach((ab) => {
    const a = ab[0]
    const b = ab[1]
    t.equal(compareIdentifiers(a, b), -1)
    t.equal(rcompareIdentifiers(a, b), 1)
  })
  t.equal(compareIdentifiers('0', '0'), 0)
  t.equal(rcompareIdentifiers('0', '0'), 0)
  t.equal(compareIdentifiers(1, 1), 0)
  t.equal(rcompareIdentifiers(1, 1), 0)
  t.end()
})

test('compareIdentifiers compares large numeric identifiers by value', (t) => {
  const big = '9007199254740992'
  const bigger = '9007199254740993'

  t.equal(compareIdentifiers(big, bigger), -1)
  t.equal(compareIdentifiers(bigger, big), 1)
  t.equal(compareIdentifiers(big, big), 0)
  t.equal(compareIdentifiers(big, '9'.repeat(30)), -1)
  t.equal(compareIdentifiers('9'.repeat(30), big), 1)
  t.equal(compareIdentifiers('0' + big, big), 0)
  t.equal(compareIdentifiers(2, bigger), -1)
  t.equal(compareIdentifiers('beta', 'alpha'), 1)
  t.equal(compareIdentifiers('alpha', 'alpha'), 0)
  t.end()
})
