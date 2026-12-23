'use strict'

const numeric = /^[0-9]+$/
const compareNumericIdentifiers = (a, b) => {
  a = String(a).replace(/^0+/, '') || '0'
  b = String(b).replace(/^0+/, '') || '0'

  if (a.length !== b.length) {
    return a.length < b.length ? -1 : 1
  }

  return a === b ? 0 : a < b ? -1 : 1
}

const compareIdentifiers = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') {
    return a === b ? 0 : a < b ? -1 : 1
  }

  const anum = numeric.test(a)
  const bnum = numeric.test(b)

  if (anum && bnum) {
    return compareNumericIdentifiers(a, b)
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
