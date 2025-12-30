
import { notFound } from 'next/navigation';
import { redis } from '../../../lib/redis';
import { getCurrentTime, isPasteExpired } from '../../../lib/pasteUtils';
import { Paste } from '../../../types/paste';

interface PageProps {
  params: { id: string };
}

export default async function ViewPastePage({ params }: PageProps) {
  const { id } = params;
  
  try {
    const pasteData = await redis.get<string>(`paste:${id}`);
    
    if (!pasteData) {
      notFound();
    }
    
    const paste: Paste = typeof pasteData === 'string' 
      ? JSON.parse(pasteData) 
      : pasteData as Paste;
    
    const currentTime = getCurrentTime();
    if (isPasteExpired(paste, currentTime)) {
      notFound();
    }
    
    const safeContent = paste.content;
    
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">
              Paste View
            </h1>
            
            <div className="bg-gray-100 rounded-md p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap break-words text-sm text-gray-900 font-mono">
                {safeContent}
              </pre>
            </div>
            
            <div className="mt-6 flex gap-4">
              <a 
                href="/"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Create New Paste
              </a>
            </div>
          </div>
        </div>
      </div>
    );
    
  } catch (error) {
    console.error('Error loading paste:', error);
    notFound();
  }
}