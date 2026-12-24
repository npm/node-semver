'use strict'

const SemVer = require('../classes/semver')
const parseOptions = require('../internal/parse-options')

const asSemVer = (version, options) => {
  if (version instanceof SemVer) {
    const opts = parseOptions(options)
    if (version.loose === !!opts.loose &&
      version.includePrerelease === !!opts.includePrerelease) {
      return version
    }
  }
  return new SemVer(version, options)
}

const compare = (a, b, loose) =>
  asSemVer(a, loose).compare(asSemVer(b, loose))

module.exports = compare
