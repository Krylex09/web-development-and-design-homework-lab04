import { useState, useEffect } from 'react';
import './App.css';

const QUOTE_API_URL = 'https://dummyjson.com/quotes/random';

function App() {
  const [quoteData, setQuoteData] = useState({ quote: '', author: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchQuote() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(QUOTE_API_URL);
      if (!response.ok) {
        throw new Error('Failed to load quote');
      }
      const data = await response.json();
      setQuoteData({
        quote: data.quote,
        author: data.author,
      });
    } catch (err) {
      setError(err.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <main className="container">
      <section className="quote-card">
        <header className="card-header">
          <span className="badge">Daily Inspiration</span>
          <h1 className="title">Random Quote</h1>
        </header>

        {}
        <div className="quote-stage">
          {loading ? (
            <p className="status-text">Fetching a fresh quote...</p>
          ) : error ? (
            <p className="error-text">Error: {error}</p>
          ) : (
            <figure className="quote-figure">
              <blockquote className="quote-text">“{quoteData.quote}”</blockquote>
              <figcaption className="quote-author">— {quoteData.author}</figcaption>
            </figure>
          )}
        </div>

        <button
          type="button"
          className="new-quote-btn"
          onClick={fetchQuote}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'New Quote'}
        </button>
      </section>
    </main>
  );
}

export default App;