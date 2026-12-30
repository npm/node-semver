'use strict'

const parse = require('../functions/parse')
const Range = require('../classes/range')

const maxSatisfying = (versions, range, options) => {
  let max = null
  let maxSV = null
  let rangeObj = null
  try {
    rangeObj = new Range(range, options)
  } catch (er) {
    return null
  }
  versions.forEach((v) => {
    const candidate = parse(v, options)
    if (rangeObj.test(candidate) && (!maxSV || maxSV.compare(candidate) === -1)) {
      max = v
      maxSV = candidate
    }
  })
  return max
}
module.exports = maxSatisfying
