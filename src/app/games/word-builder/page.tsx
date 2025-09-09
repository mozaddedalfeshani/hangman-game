import Link from 'next/link'
import WordBuilderGame from '@/components/games/WordBuilderGame'

export default function WordBuilderPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center p-4">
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
            <div className="font-semibold text-gray-700">ভোকাবুলারি বৃদ্ধি</div>
          </div>
        </div>
        
        <WordBuilderGame />
      </div>
    </main>
  )
}
