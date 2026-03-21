import { createRng } from './seedEngine.js'

const WORDS = [
  'LOGIC', 'MATRIX', 'PUZZLE', 'STREAK', 'BINARY', 
  'ALGO', 'SOLVE', 'LOOP', 'QUERY', 'INDEX',
  'SCHEMA', 'PROMPT', 'TOKEN', 'BUFFER', 'CACHED'
]

/**
 * Generate a Word Scramble puzzle.
 * @param {number} seed
 * @returns {{ scrambled: string, solution: string, options: string[] }}
 */
export function generateWordScramble(seed) {
  const rng = createRng(seed)
  
  const solution = WORDS[Math.floor(rng() * WORDS.length)]
  let scrambled = solution.split('')
  
  // Shuffle word (Fisher-Yates)
  for (let i = scrambled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[scrambled[i], scrambled[j]] = [scrambled[j], scrambled[i]]
  }
  
  // Ensure it's actually different
  if (scrambled.join('') === solution && solution.length > 1) {
    ;[scrambled[0], scrambled[1]] = [scrambled[1], scrambled[0]]
  }

  // Generate distractors (other words from list)
  const options = [solution]
  while (options.length < 4) {
    const distractor = WORDS[Math.floor(rng() * WORDS.length)]
    if (!options.includes(distractor)) {
      options.push(distractor)
    }
  }

  // Shuffle options
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[options[i], options[j]] = [options[j], options[i]]
  }

  return {
    scrambled: scrambled.join(''),
    solution,
    options
  }
}
