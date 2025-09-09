import Link from 'next/link'
import MathQuizGame from '@/components/games/MathQuizGame'

export default function MathQuizPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="border-2 p-8 max-w-4xl w-full">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="font-semibold flex items-center"
          >
            ← Back to Learning Center
          </Link>
          <div className="text-right">
            <div className="text-sm">শিক্ষামূলক গেম</div>
            <div className="font-semibold">গণিত দক্ষতা বৃদ্ধি</div>
          </div>
        </div>
        
        <MathQuizGame />
      </div>
    </main>
  )
}
