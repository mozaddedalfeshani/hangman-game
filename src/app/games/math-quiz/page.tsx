import Link from 'next/link'
import MathQuizGame from '@/components/games/MathQuizGame'

export default function MathQuizPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="text-blue-500 hover:text-blue-700 font-semibold flex items-center"
          >
            ← Back to Learning Center
          </Link>
          <div className="text-right">
            <div className="text-sm text-gray-500">শিক্ষামূলক গেম</div>
            <div className="font-semibold text-gray-700">গণিত দক্ষতা বৃদ্ধি</div>
          </div>
        </div>
        
        <MathQuizGame />
      </div>
    </main>
  )
}
