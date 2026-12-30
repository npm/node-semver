'use strict'

const { test } = require('tap')
const SemVer = require('../../classes/semver')
const maxSatisfying = require('../../ranges/max-satisfying')

test('max satisfying', (t) => {
  [[['1.2.3', '1.2.4'], '1.2', '1.2.4'],
    [['1.2.4', '1.2.3'], '1.2', '1.2.4'],
    [['1.2.3', '1.2.4', '1.2.5', '1.2.6'], '~1.2.3', '1.2.6'],
    [['1.1.0', '1.2.0', '1.2.1', '1.3.0', '2.0.0b1', '2.0.0b2', '2.0.0b3', '2.0.0', '2.1.0'],
      '~2.0.0', '2.0.0', true],
  ].forEach((v) => {
    const versions = v[0]
    const range = v[1]
    const expect = v[2]
    const loose = v[3]
    const actual = maxSatisfying(versions, range, loose)
    t.equal(actual, expect)
  })
  t.end()
})

test('bad ranges in max satisfying', (t) => {
  const r = 'some frogs and sneks-v2.5.6'
  t.equal(maxSatisfying([], r), null)
  t.end()
})

test('max satisfying keeps the first matching input at equal precedence', (t) => {
  const versions = ['bad', '1.0.0', 'v2.0.0+first', '2.0.0+second']
  t.equal(maxSatisfying(versions, '*'), versions[2])
  const candidate = new SemVer(versions[2])
  t.equal(maxSatisfying([versions[1], candidate], '*'), candidate)
  t.end()
})
