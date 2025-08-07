import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

const JobBoard = () => {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const jobsPerPage = 6;

  // Fetch job IDs on component mount
  useEffect(() => {
    const fetchJobIds = async () => {
      try {
        const response = await fetch('https://hacker-news.firebaseio.com/v0/jobstories.json');
        if (!response.ok) {
          throw new Error('Failed to fetch job listings');
        }
        const ids = await response.json();
        setJobIds(ids);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobIds();
  }, []);

  // Fetch jobs when page changes
  useEffect(() => {
    if (jobIds.length === 0) return;

    const fetchJobs = async () => {
      setLoading(true);
      try {
        const startIndex = (page - 1) * jobsPerPage;
        const endIndex = startIndex + jobsPerPage;
        const jobsToFetch = jobIds.slice(startIndex, endIndex);

        const jobPromises = jobsToFetch.map(id =>
          fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
        );

        const newJobs = await Promise.all(jobPromises);
        setJobs(prev => [...prev, ...newJobs]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [jobIds, page]);

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const hasMoreJobs = jobs.length < jobIds.length;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Hacker News Jobs Board</h1>
      
      {loading && jobs.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            {jobs.map(job => (
              <div key={job.id} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {job.url ? (
                        <a 
                          href={job.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {job.title}
                        </a>
                      ) : (
                        job.title
                      )}
                    </h2>
                    {job.by && (
                      <p className="text-gray-600 mt-1">
                        Posted by {job.by}
                      </p>
                    )}
                  </div>
                  {job.time && (
                    <span className="text-sm text-gray-500 whitespace-nowrap">
                      {formatDistanceToNow(new Date(job.time * 1000), { addSuffix: true })}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {loading && jobs.length > 0 && (
            <div className="flex justify-center mb-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          )}

          {hasMoreJobs && !loading && (
            <div className="flex justify-center">
              <button
                onClick={handleLoadMore}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                disabled={loading}
              >
                Load More Jobs
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobBoard;