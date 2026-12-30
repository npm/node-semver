'use strict'

const parse = require('../functions/parse')
const Range = require('../classes/range')
const minSatisfying = (versions, range, options) => {
  let min = null
  let minSV = null
  let rangeObj = null
  try {
    rangeObj = new Range(range, options)
  } catch (er) {
    return null
  }
  versions.forEach((v) => {
    const candidate = parse(v, options)
    if (rangeObj.test(candidate) && (!minSV || minSV.compare(candidate) === 1)) {
      min = v
      minSV = candidate
    }
  })
  return min
}
module.exports = minSatisfying
