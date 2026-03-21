import { createRng } from './seedEngine.js'

/**
 * Generate a Logical Sequence puzzle.
 * @param {number} seed
 * @returns {{ sequence: number[], missingIndex: number, options: number[], solution: number }}
 */
export function generateLogicalSequence(seed) {
  const rng = createRng(seed)
  
  const sequenceTypes = ['arithmetic', 'geometric', 'fibonacci', 'squares']
  const type = sequenceTypes[Math.floor(rng() * sequenceTypes.length)]
  
  let sequence = []
  let start = Math.floor(rng() * 10) + 1
  let step = Math.floor(rng() * 5) + 2
  
  switch (type) {
    case 'arithmetic':
      for (let i = 0; i < 5; i++) sequence.push(start + i * step)
      break
    case 'geometric':
      step = 2 // keep it small
      for (let i = 0; i < 5; i++) sequence.push(start * Math.pow(step, i))
      break
    case 'fibonacci':
      sequence = [start, start + step]
      for (let i = 2; i < 5; i++) sequence.push(sequence[i-1] + sequence[i-2])
      break
    case 'squares':
      start = Math.floor(rng() * 5) + 1
      for (let i = 0; i < 5; i++) sequence.push(Math.pow(start + i, 2))
      break
  }
  
  const missingIndex = Math.floor(rng() * 3) + 2 // Hide one of the last 3
  const solution = sequence[missingIndex]
  
  // Generate distractors
  const options = [solution]
  while (options.length < 4) {
    const distractor = solution + (Math.floor(rng() * 10) - 5) * (Math.floor(rng() * 2) || 1)
    if (distractor > 0 && !options.includes(distractor)) {
      options.push(distractor)
    }
  }
  
  // Shuffle options
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[options[i], options[j]] = [options[j], options[i]]
  }
  
  return {
    sequence: sequence.map((v, i) => i === missingIndex ? null : v),
    missingIndex,
    options,
    solution
  }
}
