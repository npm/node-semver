'use strict'

const numeric = /^[0-9]+$/
const leadingZeroes = /^0+(?=\d)/

// Numeric identifiers compare by value. Coercing them to Number makes identifiers
// above Number.MAX_SAFE_INTEGER compare equal, so compare the digits instead.
const compareNumericIdentifiers = (a, b) => {
  const anum = a.replace(leadingZeroes, '')
  const bnum = b.replace(leadingZeroes, '')

  if (anum.length !== bnum.length) {
    return anum.length < bnum.length ? -1 : 1
  }

  return anum === bnum ? 0 : anum < bnum ? -1 : 1
}

const compareIdentifiers = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') {
    return a === b ? 0 : a < b ? -1 : 1
  }

  const anum = numeric.test(a)
  const bnum = numeric.test(b)

  if (anum && bnum) {
    return compareNumericIdentifiers(String(a), String(b))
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
