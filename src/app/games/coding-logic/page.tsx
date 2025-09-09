import Link from 'next/link'

export default function CodingLogicPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-cyan-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full text-center">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="text-blue-500 hover:text-blue-700 font-semibold flex items-center"
          >
            ← Back to Learning Center
          </Link>
          <div className="text-right">
            <div className="text-sm text-gray-500">শিক্ষামূলক গেম</div>
            <div className="font-semibold text-gray-700">প্রোগ্রামিং লজিক</div>
          </div>
        </div>
        
        <div className="text-6xl mb-6">💻</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Code Logic Game</h1>
        <div className="bg-indigo-50 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-semibold mb-4 text-indigo-800">🎯 শিখবেন:</h3>
          <ul className="text-left space-y-2 max-w-md mx-auto">
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> প্রোগ্রামিং লজিক</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> অ্যালগরিদম চিন্তাভাবনা</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> কোডিং কনসেপ্ট</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> প্রযুক্তিগত সমস্যা সমাধান</li>
          </ul>
          <div className="mt-4 text-sm text-indigo-700">
            <strong>Level:</strong> নো-কোড থেকে বেসিক কোডিং
          </div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg">
          <p className="text-yellow-800 font-semibold">🚧 এই গেমটি শীঘ্রই আসছে!</p>
          <p className="text-yellow-700 text-sm mt-2">Visual programming puzzles এবং coding fundamentals।</p>
        </div>
      </div>
    </main>
  )
}
