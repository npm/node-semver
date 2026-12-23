'use strict'

// c0, c1, expected intersection, includePrerelease
module.exports = [
  // One is a Version
  ['1.3.0', '>=1.3.0', true],
  ['1.3.0', '>1.3.0', false],
  ['>=1.3.0', '1.3.0', true],
  ['>1.3.0', '1.3.0', false],
  // Same direction increasing
  ['>1.3.0', '>1.2.0', true],
  ['>1.2.0', '>1.3.0', true],
  ['>=1.2.0', '>1.3.0', true],
  ['>1.2.0', '>=1.3.0', true],
  // Same direction decreasing
  ['<1.3.0', '<1.2.0', true],
  ['<1.2.0', '<1.3.0', true],
  ['<=1.2.0', '<1.3.0', true],
  ['<1.2.0', '<=1.3.0', true],
  // Different directions, same semver and inclusive operator
  ['>=1.3.0', '<=1.3.0', true],
  ['>=v1.3.0', '<=1.3.0', true],
  ['>=1.3.0', '>=1.3.0', true],
  ['<=1.3.0', '<=1.3.0', true],
  ['<=1.3.0', '<=v1.3.0', true],
  ['>1.3.0', '<=1.3.0', false],
  ['>=1.3.0', '<1.3.0', false],
  // Opposite matching directions
  ['>1.0.0', '<2.0.0', true],
  ['>=1.0.0', '<2.0.0', true],
  ['>=1.0.0', '<=2.0.0', true],
  ['>1.0.0', '<=2.0.0', true],
  ['<=2.0.0', '>1.0.0', true],
  ['<=1.0.0', '>=2.0.0', false],
  ['<2.0.0', '>=2.0.0-0', false],
  ['<2.0.0', '>=2.0.0-0', true, true],
  ['<1.2.3', '>1.2.3-beta.1', false],
  ['<=1.2.3', '>1.2.3-beta.1', true],
  ['<1.2.3', '>=1.2.2-beta', true],
  ['<1.2.3-rc', '>=1.2.3-beta', true],
  ['<2.0.0-0', '>=2.0.0-0', false, true],
  ['', '', true],
  ['', '>1.0.0', true],
  ['<=2.0.0', '', true],
  ['<0.0.0', '<0.1.0', false],
  ['<0.1.0', '<0.0.0', false],
  ['<0.0.0-0', '<0.1.0', false],
  ['<0.1.0', '<0.0.0-0', false],
  ['<0.0.0-0', '<0.1.0', false, true],
  ['<0.1.0', '<0.0.0-0', false, true],
]
