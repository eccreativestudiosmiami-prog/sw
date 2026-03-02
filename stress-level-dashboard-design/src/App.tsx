import { useState } from 'react'

interface Question {
  id: number
  text: string
  options: { text: string; score: number }[]
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How often do you feel overwhelmed by the Force of your responsibilities?",
    options: [
      { text: "Rarely - I'm in balance with the Force", score: 0 },
      { text: "Sometimes - The Dark Side tempts me", score: 3 },
      { text: "Often - I struggle to maintain my Jedi focus", score: 6 },
      { text: "Constantly - The Empire has taken over!", score: 9 }
    ]
  },
  {
    id: 2,
    text: "How has your sleep been in the past week?",
    options: [
      { text: "Perfect - Like sleeping on a Death Star control room", score: 0 },
      { text: "Decent - A few restless nights", score: 3 },
      { text: "Poor - Like surviving a TIE fighter chase", score: 6 },
      { text: "Terrible - I haven't slept since the Battle of Hoth", score: 9 }
    ]
  },
  {
    id: 3,
    text: "How often do you feel physical tension in your body?",
    options: [
      { text: "Rarely - My body is at peace", score: 0 },
      { text: "Sometimes - Minor tension like a lightsaber hum", score: 3 },
      { text: "Often - My muscles are tight as a Stormtrooper formation", score: 6 },
      { text: "Constantly - I'm as tense as Vader's breathing", score: 9 }
    ]
  }
]

const STRESS_LEVELS = [
  { min: 0, max: 9, level: "Jedi Peace", emoji: "🧘‍♂️", color: "from-green-400 to-emerald-600", message: "May the Force be with you! Your stress levels are low. Continue your Jedi training!" },
  { min: 10, max: 18, level: "Padawan Unease", emoji: "⚔️", color: "from-yellow-400 to-orange-500", message: "The Force is restless within you. Take a moment to meditate and find your balance." },
  { min: 19, max: 23, level: "Sith Agitation", emoji: "😤", color: "from-orange-500 to-red-600", message: "The Dark Side is growing stronger! You need to seek the wisdom of the Jedi Council." },
  { min: 24, max: 27, level: "Darth Vader Mode", emoji: "😱", color: "from-red-600 to-red-800", message: "NOOOO! Your stress has reached critical levels! You must escape to Tatooine immediately!" }
]

const STRESS_TIPS = [
  "Breathe like Yoda: 'Do or do not, there is no try.' Focus on your breathing.",
  "Meditate like a Jedi Master. Find your inner peace in the Force.",
  "Take a walk on a moon like Endor. Nature heals all wounds.",
  "Practice lightsaber forms (or yoga!) to release tension.",
  "Remember: 'Fear leads to anger, anger leads to hate.' Let go of your stress.",
  "Visit a Jedi Temple (or your favorite calm place) for reflection.",
  "Drink a blue milk to calm your nerves - it's good for you!",
  "Channel your inner Obi-Wan and stay calm under pressure.",
  "Remember Han Solo's advice: 'Never tell me the odds!' Just take it one step at a time.",
  "Build a droid or craft something - creative activities reduce stress.",
  "Listen to John Williams' soundtrack for instant calm.",
  "Remember: 'I find your lack of faith disturbing' - but have faith in yourself!"
]

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [currentTip, setCurrentTip] = useState(STRESS_TIPS[0])
  const [isMuted, setIsMuted] = useState(true)

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score]
    setAnswers(newAnswers)

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const totalScore = answers.reduce((sum, score) => sum + score, 0)
  const stressLevel = STRESS_LEVELS.find(
    l => totalScore >= l.min && totalScore <= l.max
  )

  const generateNewTip = () => {
    const randomTip = STRESS_TIPS[Math.floor(Math.random() * STRESS_TIPS.length)]
    setCurrentTip(randomTip)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  const progress = ((currentQuestion) / QUESTIONS.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      {/* Stars background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's',
              opacity: Math.random() * 0.7 + 0.3
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2" style={{ fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>
            JEDI STRESS METER
          </h1>
          <p className="text-gray-300 text-lg">May the Force measure your stress levels</p>
        </div>

        {/* Music Control */}
        <div className="flex justify-center mb-6">
          <button
            onClick={toggleMute}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800/80 hover:bg-gray-700/80 border border-yellow-500/40 rounded-full text-yellow-400 transition-all duration-300"
          >
            <span className="text-xl">{isMuted ? '🔇' : '🔊'}</span>
            <span className="font-semibold">{isMuted ? 'Unmute Soundtrack' : 'Mute Soundtrack'}</span>
          </button>
        </div>

        {/* YouTube Player (Hidden) */}
        <div className="hidden">
          <iframe
            width="0"
            height="0"
            src={`https://www.youtube.com/embed/_D0ZQPqeJkk?autoplay=1&loop=1&playlist=_D0ZQPqeJkk&mute=${isMuted ? '1' : '0'}`}
            title="Star Wars Soundtrack"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>

        {/* Main Card */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-yellow-500/30 rounded-2xl shadow-2xl shadow-yellow-500/10 p-8">
          {!showResult ? (
            /* Question Section */
            <div className="text-center">
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                  <span>{Math.round(progress)}% Complete</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h2 className="text-2xl md:text-3xl text-white mb-8 font-semibold">
                {QUESTIONS[currentQuestion].text}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {QUESTIONS[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option.score)}
                    className="w-full p-4 bg-gray-700/50 hover:bg-yellow-500/20 border border-gray-600 hover:border-yellow-500/50 rounded-xl text-left transition-all duration-300 group"
                  >
                    <span className="text-gray-200 group-hover:text-yellow-300">
                      {option.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results Section */
            <div className="text-center">
              {/* Score Display */}
              <div className="mb-6">
                <div className="text-6xl mb-4">{stressLevel?.emoji}</div>
                <div className={`inline-block px-6 py-3 bg-gradient-to-r ${stressLevel?.color} rounded-full text-white font-bold text-2xl mb-2`}>
                  {stressLevel?.level}
                </div>
                <div className="text-gray-400 mt-2">
                  Score: {totalScore} / {QUESTIONS.length * 9}
                </div>
              </div>

              {/* Message */}
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                {stressLevel?.message}
              </p>

              {/* Tip Section */}
              <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-center mb-3">
                  <span className="text-2xl mr-2">🌟</span>
                  <h3 className="text-yellow-400 font-bold text-lg">Force Wisdom</h3>
                </div>
                <p className="text-gray-200 text-lg italic mb-4">
                  "{currentTip}"
                </p>
                <button
                  onClick={generateNewTip}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-full font-semibold transition-all duration-300 shadow-lg shadow-purple-500/20"
                >
                  🔮 Reveal New Wisdom
                </button>
              </div>

              {/* Reset Button */}
              <button
                onClick={resetQuiz}
                className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-gray-900 rounded-full font-bold text-lg transition-all duration-300 shadow-lg shadow-yellow-500/30"
              >
                ⚡ Measure Again
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            "I like your style." - Yoda
          </p>
        </div>
      </div>
    </div>
  )
}
