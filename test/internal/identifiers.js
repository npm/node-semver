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

test('compares numeric identifiers above Number.MAX_SAFE_INTEGER by value', (t) => {
  t.equal(compareIdentifiers('9007199254740991', '9007199254740992'), -1)
  t.equal(compareIdentifiers('9007199254740992', '9007199254740991'), 1)
  t.equal(compareIdentifiers('9007199254740992', '9007199254740993'), -1)
  t.equal(compareIdentifiers('9007199254740993', '9007199254740992'), 1)
  t.equal(compareIdentifiers('9007199254740993', '9007199254740993'), 0)
  t.equal(compareIdentifiers('01', '1'), 0)
  t.end()
})
