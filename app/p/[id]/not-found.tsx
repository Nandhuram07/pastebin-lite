export default function NotFound() {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">
              Paste Not Found
            </h1>
            <p className="text-gray-600 mb-6">
              This paste does not exist, has expired, or has reached its view limit.
            </p>
            <a 
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Create New Paste
            </a>
          </div>
        </div>
      </div>
    );
  }