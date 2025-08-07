import { useState, useEffect } from 'react';

// Custom hook for fetching data
function useFetchData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Artificial 2-second delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();
        setData(jsonData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Loading spinner component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

// Error display component
const ErrorDisplay = ({ error }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
    <strong className="font-bold">Error!</strong>
    <span className="block sm:inline"> {error}</span>
  </div>
);

// Main component
function UserList() {
  const apiUrl = 'https://jsonplaceholder.typicode.com/users';
  const { data, loading, error } = useFetchData(apiUrl);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">User Directory</h1>
      
      {loading && (
        <div className="mb-6">
          <p className="text-gray-600 mb-2">Fetching user data...</p>
          <LoadingSpinner />
        </div>
      )}

      {error && (
        <div className="mb-6">
          <ErrorDisplay error={error} />
        </div>
      )}

      {data && (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">User List</h2>
          </div>
          <ul className="divide-y divide-gray-200">
            {data.map(user => (
              <li key={user.id} className="px-4 py-3 hover:bg-gray-50 transition duration-150">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="bg-gray-50 px-4 py-3 text-right sm:px-6">
            <p className="text-xs text-gray-500">
              Showing {data.length} users
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserList;