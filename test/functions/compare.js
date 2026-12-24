'use strict'

const { test } = require('tap')
const compare = require('../../functions/compare.js')
const comparisons = require('../fixtures/comparisons.js')
const equality = require('../fixtures/equality.js')
const SemVer = require('../../classes/semver.js')

test('comparison tests', t => {
  t.plan(comparisons.length)
  comparisons.forEach(([v0, v1, loose]) => t.test(`${v0} ${v1} ${loose}`, t => {
    t.plan(4)
    t.equal(compare(v0, v1, loose), 1, `compare('${v0}', '${v1}')`)
    t.equal(compare(v1, v0, loose), -1, `compare('${v1}', '${v0}')`)
    t.equal(compare(v0, v0, loose), 0, `compare('${v0}', '${v0}')`)
    t.equal(compare(v1, v1, loose), 0, `compare('${v1}', '${v1}')`)
  }))
})

test('compare reuses SemVer instances with matching options', t => {
  let calls = 0
  const compareVersions = t.mock('../../functions/compare.js', {
    '../../classes/semver.js': new Proxy(SemVer, {
      construct (target, args) {
        calls++
        return Reflect.construct(target, args)
      },
    }),
  })
  const a = new SemVer('1.0.0')
  const b = new SemVer('2.0.0')
  t.equal(compareVersions(a, b), -1)
  t.equal(calls, 0, 'neither version needs to be constructed')
  t.equal(compareVersions(b, '1.0.0'), 1)
  t.equal(calls, 1, 'only the string needs to be parsed')
  const loose = new SemVer('01.0.0', true)
  const pre = new SemVer('2.0.0', { includePrerelease: true })
  calls = 0
  t.equal(compareVersions(loose, pre), -1)
  t.equal(calls, 2, 'different options still require reparsing')
  t.equal(compareVersions(loose, loose, true), 0)
  t.equal(compareVersions(pre, pre, { includePrerelease: true }), 0)
  t.equal(calls, 2, 'matching non-default options reuse both versions')
  t.end()
})

test('equality tests', (t) => {
  // [version1, version2]
  // version1 should be equivalent to version2
  t.plan(equality.length)
  equality.forEach(([v0, v1, loose]) => t.test(`${v0} ${v1} ${loose}`, t => {
    t.plan(5)
    t.equal(compare(v0, v1, loose), 0, `${v0} ${v1}`)
    t.equal(compare(v1, v0, loose), 0, `${v1} ${v0}`)
    t.equal(compare(v0, v0, loose), 0, `${v0} ${v0}`)
    t.equal(compare(v1, v1, loose), 0, `${v1} ${v1}`)

    // also test with an object. they are === because obj.version matches
    t.equal(compare(new SemVer(v0, { loose: loose }),
      new SemVer(v1, { loose: loose })), 0,
    `compare(${v0}, ${v1}) object`)
  }))
  t.end()
})
