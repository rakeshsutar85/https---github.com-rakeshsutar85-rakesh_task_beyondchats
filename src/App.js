// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTab, setSelectedTab] = useState('original'); // 'original' or 'optimized'

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/articles/oldest-five');
      if (!response.ok) throw new Error('Failed to fetch articles');
      const data = await response.json();
      setArticles(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="alert alert-error shadow-lg max-w-md">
          <span>Error: {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-primary text-primary-content shadow-lg">
        <div className="flex-1">
          <h1 className="text-2xl font-bold ml-4">Article Optimizer Dashboard</h1>
        </div>
        <div className="flex-none mr-4">
          <span className="text-sm opacity-80">Total Articles: {articles.length}</span>
        </div>
      </div>

      <div className="container mx-auto p-6 max-w-7xl">
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No articles found.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {articles.map((article) => (
              <div key={article.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-4">{article.title}</h2>
                  <p className="text-sm text-gray-500 mb-4">ID: {article.id}</p>

                  {/* Tabs */}
                  <div className="tabs tabs-boxed mb-6">
                    <a
                      className={`tab ${selectedTab === 'original' ? 'tab-active' : ''}`}
                      onClick={() => setSelectedTab('original')}
                    >
                      Original
                    </a>
                    <a
                      className={`tab ${selectedTab === 'optimized' ? 'tab-active' : ''}`}
                      onClick={() => setSelectedTab('optimized')}
                    >
                      Optimized Version
                      {article.new_article && (
                        <div className="badge badge-success badge-sm ml-2">Updated</div>
                      )}
                    </a>
                  </div>

                  {/* Content */}
                  <div className="prose max-w-none">
                    {selectedTab === 'original' ? (
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {article.content || article.body || '*No original content available*'}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div>
                        {article.new_article ? (
                          <>
                            <div className="bg-green-50 p-6 rounded-lg mb-4 border border-green-200">
                              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {article.new_article}
                              </ReactMarkdown>
                            </div>

                            {article.new_article_link && (
                              <div className="mt-4">
                                <a
                                  href={article.new_article_link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="link link-primary flex items-center gap-2"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                  Top Competitor Reference: {article.new_article_link}
                                </a>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="alert alert-info">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>No optimized version yet. Run the Node.js optimizer script!</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="card-actions justify-end mt-6">
                    <button className="btn btn-outline btn-sm" onClick={fetchArticles}>
                      Refresh Data
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;