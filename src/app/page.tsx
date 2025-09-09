import Link from 'next/link'

const games = [
  {
    id: 'hangman',
    title: 'Hangman Game',
    description: 'Guess the word "bangladesh" letter by letter',
    emoji: '🎯',
    path: '/games/hangman',
    isLearning: true,
    learningObjectives: [
      'ইংরেজি বর্ণমালা অনুশীলন',
      'শব্দ গঠনের ধারণা',
      'অনুমান করার দক্ষতা',
      'ধৈর্য ও মনোযোগ বৃদ্ধি'
    ],
    skillLevel: 'সহজ থেকে মাধ্যম'
  },
  {
    id: 'math-quiz',
    title: 'Math Quiz Game',
    description: 'Progressive math learning with levels - Easy to Hard',
    emoji: '🔢',
    path: '/games/math-quiz',
    isLearning: true,
    learningObjectives: [
      'গণিতের মৌলিক দক্ষতা বৃদ্ধি',
      'দ্রুত গণনার ক্ষমতা উন্নয়ন',
      'সমস্যা সমাধানের দক্ষতা',
      'ধারাবাহিক অনুশীলনের অভ্যাস'
    ],
    skillLevel: 'বিগিনার থেকে অ্যাডভান্স'
  },
  {
    id: 'word-builder',
    title: 'Word Builder',
    description: 'Build vocabulary and improve spelling skills',
    emoji: '📝',
    path: '/games/word-builder',
    isLearning: true,
    learningObjectives: [
      'ভোকাবুলারি বৃদ্ধি',
      'বানান শুদ্ধতা',
      'ইংরেজি শব্দ গঠন',
      'ভাষার দক্ষতা উন্নয়ন'
    ],
    skillLevel: 'শুরুর থেকে মাধ্যম'
  },
  {
    id: 'typing-speed',
    title: 'Typing Master',
    description: 'Improve typing speed and accuracy progressively',
    emoji: '⌨️',
    path: '/games/typing-speed',
    isLearning: true,
    learningObjectives: [
      'টাইপিং স্পিড বৃদ্ধি',
      'কীবোর্ড দক্ষতা',
      'নির্ভুলতা উন্নয়ন',
      'ডিজিটাল স্কিল বিল্ডিং'
    ],
    skillLevel: '১০ WPM থেকে ৮০+ WPM'
  },
  {
    id: 'pattern-recognition',
    title: 'Pattern Master',
    description: 'Develop logical thinking and pattern recognition',
    emoji: '🧩',
    path: '/games/pattern-recognition',
    isLearning: true,
    learningObjectives: [
      'প্যাটার্ন চিহ্নিতকরণ',
      'লজিক্যাল চিন্তাভাবনা',
      'সমস্যা বিশ্লেষণ',
      'মানসিক দক্ষতা বৃদ্ধি'
    ],
    skillLevel: 'সহজ থেকে জটিল প্যাটার্ন'
  },
  {
    id: 'coding-logic',
    title: 'Code Logic',
    description: 'Learn basic programming concepts through puzzles',
    emoji: '💻',
    path: '/games/coding-logic',
    isLearning: true,
    learningObjectives: [
      'প্রোগ্রামিং লজিক',
      'অ্যালগরিদম চিন্তাভাবনা',
      'কোডিং কনসেপ্ট',
      'প্রযুক্তিগত সমস্যা সমাধান'
    ],
    skillLevel: 'নো-কোড থেকে বেসিক কোডিং'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            🎓 Learning Game Center
          </h1>
          <p className="text-xl mb-6">
            খেলার মাধ্যমে শিখুন এবং দক্ষতা বৃদ্ধি করুন!
          </p>
          <div className="border-2 p-4 max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold mb-2">🎯 শিক্ষামূলক গেমস</h2>
            <p className="text-sm">
              প্রতিটি গেম আপনার বিভিন্ন দক্ষতা উন্নত করার জন্য ডিজাইন করা হয়েছে
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {games.map((game) => (
            <div key={game.id} className="border-2 p-6">
              {/* Header Section */}
              <div className="border-b-2 pb-4 mb-4">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">
                    {game.emoji}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-1">
                      {game.title}
                    </h3>
                    <p className="text-sm">
                      {game.description}
                    </p>
                  </div>
                </div>
                
                <div className="border p-3">
                  <div className="flex items-center text-sm">
                    <span className="font-semibold mr-2">📊 Level:</span>
                    <span>{game.skillLevel}</span>
                  </div>
                </div>
              </div>

              {/* Learning Objectives */}
              <div>
                <h4 className="font-bold mb-3 flex items-center">
                  🎯 আপনি যা শিখবেন:
                </h4>
                <ul className="space-y-2 mb-6">
                  {game.learningObjectives.map((objective, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 border rounded-full mr-3 flex-shrink-0"></div>
                      {objective}
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <Link 
                  href={game.path}
                  className="block w-full"
                >
                  <div className="border-2 text-center py-3 px-4 font-semibold">
                    🚀 শেখা শুরু করুন
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm">
            Made with ❤️ by Murad
          </p>
        </div>
      </div>
    </main>
  )
}