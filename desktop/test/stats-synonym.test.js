'use strict'

const assert = require('assert')
const path = require('path')

global.document = { createElement: () => ({}) }

const replacements = []
global.left = {
  synonyms: ['fast', 'quick'],
  selection: { index: 0 },
  replace_active_word_with: (word) => { replacements.push(word) }
}

const Stats = require(path.join(__dirname, '..', 'sources', 'scripts', 'stats.js'))
const stats = new Stats()
const word = () => ({ classList: { add: () => {}, remove: () => {} }, scrollIntoView: () => {} })
stats.list = { children: [word(), word()] }

// Shift+Tab selects the next synonym, releasing Shift applies it once.
stats.nextSynonym()
stats.applySynonym()
assert.deepStrictEqual(replacements, ['quick'], 'Shift release after Shift+Tab should apply the selected synonym')

// A later Shift release (for example after a Ctrl+Shift shortcut)
// must not replace the active word with another synonym.
stats.applySynonym()
assert.deepStrictEqual(replacements, ['quick'], 'later Shift releases should not apply a synonym')

console.log('stats-synonym: ok')
