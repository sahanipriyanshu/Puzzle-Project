import { motion } from 'framer-motion'

export default function WordScrambleBoard({ puzzle, answer, onSelectAnswer, isCompleted }) {
  if (!puzzle) return null

  const { scrambled, options } = puzzle

  return (
    <div className="w-full max-w-lg">
      {/* Scrambled word display */}
      <div className="text-center mb-8">
        <div className="flex justify-center gap-2 mb-4">
          {scrambled.split('').map((char, i) => (
            <motion.span
              key={i}
              className="text-4xl font-black text-white bg-navy-800 w-12 h-16 flex items-center justify-center rounded-lg border-b-4 border-neon-blue shadow-lg"
              initial={{ rotateY: 90 }}
              animate={{ rotateY: 0 }}
              transition={{ delay: i * 0.05, type: 'spring' }}
            >
              {char}
            </motion.span>
          ))}
        </div>
        <p className="text-neon-blue/60 text-xs font-mono uppercase tracking-widest">Unscramble this word</p>
      </div>

      {/* Multiple choice options */}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt, i) => {
          const isSelected = answer === opt
          const isCorrect = isCompleted && opt === puzzle.solution
          const isWrong = isCompleted && isSelected && opt !== puzzle.solution

          return (
            <motion.button
              key={i}
              onClick={() => !isCompleted && onSelectAnswer(opt)}
              className={`py-4 px-6 rounded-xl text-lg font-bold tracking-widest border-2 transition-all duration-200
                ${isCorrect ? 'bg-neon-green/20 border-neon-green text-neon-green' : ''}
                ${isWrong ? 'bg-red-900/30 border-red-500 text-red-400' : ''}
                ${isSelected && !isCompleted ? 'bg-neon-purple/20 border-neon-purple text-white' : ''}
                ${!isSelected && !isCompleted ? 'bg-navy-700 border-navy-600 text-white hover:border-neon-blue/60 hover:bg-navy-600' : ''}
              `}
              whileHover={!isCompleted ? { scale: 1.03 } : {}}
              whileTap={!isCompleted ? { scale: 0.97 } : {}}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              disabled={isCompleted}
            >
              {opt}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
