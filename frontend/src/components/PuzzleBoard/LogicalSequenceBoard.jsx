import { motion } from 'framer-motion'

export default function LogicalSequenceBoard({ puzzle, answer, onSelectAnswer, isCompleted }) {
  if (!puzzle) return null

  const { sequence, options } = puzzle

  return (
    <div className="w-full max-w-lg">
      {/* Sequence display */}
      <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
        {sequence.map((num, i) => (
          <motion.div
            key={i}
            className={`w-14 h-14 flex items-center justify-center rounded-xl text-xl font-bold font-mono border-2 transition-all 
              ${num === null 
                ? (answer !== null ? 'bg-neon-purple/20 border-neon-purple text-white' : 'bg-navy-800 border-dashed border-neon-blue/40 text-neon-blue/30')
                : 'bg-navy-700 border-neon-blue/30 text-white'
              }`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {num === null ? (answer !== null ? answer : '?') : num}
          </motion.div>
        ))}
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
              className={`py-4 px-6 rounded-xl text-2xl font-bold font-mono border-2 transition-all duration-200
                ${isCorrect ? 'bg-neon-green/20 border-neon-green text-neon-green' : ''}
                ${isWrong ? 'bg-red-900/30 border-red-500 text-red-400' : ''}
                ${isSelected && !isCompleted ? 'bg-neon-purple/20 border-neon-purple text-white' : ''}
                ${!isSelected && !isCompleted ? 'bg-navy-700 border-navy-600 text-white hover:border-neon-blue/60 hover:bg-navy-600' : ''}
              `}
              whileHover={!isCompleted ? { scale: 1.03 } : {}}
              whileTap={!isCompleted ? { scale: 0.97 } : {}}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              disabled={isCompleted}
            >
              {opt}
            </motion.button>
          )
        })}
      </div>

      <p className="text-center text-xs text-gray-500 mt-6">Detect the rule and find the missing value</p>
    </div>
  )
}
