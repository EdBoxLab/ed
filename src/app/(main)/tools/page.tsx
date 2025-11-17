import Link from 'next/link';

export default function ToolsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Tools</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link href="/ide" className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-bold mb-2">IDE</h2>
            <p className="text-gray-600">Your personal coding environment.</p>
        </Link>
        <Link href="/fyp" className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-bold mb-2">AI Presentation Tool</h2>
            <p className="text-gray-600">Create stunning presentations with the power of AI.</p>
        </Link>
        <Link href="/research-assistant" className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-bold mb-2">Research Assistant</h2>
            <p className="text-gray-600">Your AI-powered research assistant.</p>
        </Link>
      </div>
    </div>
  );
}
