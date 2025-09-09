import Link from 'next/link'

export default function TypingSpeedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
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
            <div className="font-semibold text-gray-700">টাইপিং দক্ষতা</div>
          </div>
        </div>
        
        <div className="text-6xl mb-6">⌨️</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Typing Master</h1>
        <div className="bg-purple-50 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-semibold mb-4 text-purple-800">🎯 শিখবেন:</h3>
          <ul className="text-left space-y-2 max-w-md mx-auto">
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> টাইপিং স্পিড বৃদ্ধি</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> কীবোর্ড দক্ষতা</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> নির্ভুলতা উন্নয়ন</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> ডিজিটাল স্কিল বিল্ডিং</li>
          </ul>
          <div className="mt-4 text-sm text-purple-700">
            <strong>Level:</strong> ১০ WPM থেকে ৮০+ WPM
          </div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg">
          <p className="text-yellow-800 font-semibold">🚧 এই গেমটি শীঘ্রই আসছে!</p>
          <p className="text-yellow-700 text-sm mt-2">Progressive typing lessons এবং speed tracking এর সাথে।</p>
        </div>
      </div>
    </main>
  )
}
