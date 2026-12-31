'use strict'

const { test } = require('tap')
const SemVer = require('../../classes/semver')
const compareBuild = require('../../functions/compare-build')

test('compareBuild', (t) => {
  const noBuild = '1.0.0'
  const build0 = '1.0.0+0'
  const build1 = '1.0.0+1'
  const build10 = '1.0.0+1.0'
  t.equal(compareBuild(noBuild, build0), -1)
  t.equal(compareBuild(build0, build0), 0)
  t.equal(compareBuild(build0, noBuild), 1)

  t.equal(compareBuild(build0, '1.0.0+0.0'), -1)
  t.equal(compareBuild(build0, build1), -1)
  t.equal(compareBuild(build1, build0), 1)
  t.equal(compareBuild(build10, build1), 1)

  t.end()
})

test('compareBuild preserves build identifiers when options change', (t) => {
  const version = new SemVer('=01.2.3+build.2', { loose: true })
  t.equal(compareBuild(version, '1.2.3+build.2'), 0)
  t.equal(compareBuild(version, '1.2.3+build.1'), 1)
  t.equal(compareBuild(new SemVer('1.2.3+build.1'), version, { includePrerelease: true }), -1)
  t.end()
})
