'use strict'

const numeric = /^[0-9]+$/

// Numeric identifiers are compared by value. The ones above MAX_SAFE_INTEGER
// stay strings (see the SemVer constructor), and `+a` would make distinct
// identifiers equal, so compare them by digit count and then by digits.
const compareNumeric = (a, b) => {
  const adigits = a.replace(/^0+(?=[0-9])/, '')
  const bdigits = b.replace(/^0+(?=[0-9])/, '')

  if (adigits.length !== bdigits.length) {
    return adigits.length < bdigits.length ? -1 : 1
  }

  return adigits === bdigits ? 0 : adigits < bdigits ? -1 : 1
}

const compareIdentifiers = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') {
    return a === b ? 0 : a < b ? -1 : 1
  }

  const anum = numeric.test(a)
  const bnum = numeric.test(b)

  if (anum && bnum) {
    return compareNumeric(String(a), String(b))
  }

  return a === b ? 0
    : (anum && !bnum) ? -1
    : (bnum && !anum) ? 1
    : a < b ? -1
    : 1
}

const rcompareIdentifiers = (a, b) => compareIdentifiers(b, a)

module.exports = {
  compareIdentifiers,
  rcompareIdentifiers,
}
