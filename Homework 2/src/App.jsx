import { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;

    setLoading(true);
    setError('');
    setProfile(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(trimmed)}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('User not found');
        }
        if (response.status === 403 || response.status === 429) {
          throw new Error('Rate limit reached, try again later');
        }
        throw new Error(`Request failed (Status ${response.status})`);
      }

      const data = await response.json();
      setProfile(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="lookup-card">
        <header className="card-header">
          <h1 className="title">GitHub Profile Lookup</h1>
          <p className="subtitle">Search any public GitHub user by username</p>
        </header>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="e.g. Krylex09 or octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="search-btn"
            disabled={loading || !username.trim()}
          >
            {loading ? (
              <span className="btn-loading">
                <span className="spinner" aria-hidden="true"></span>
                Searching...
              </span>
            ) : (
              'Search'
            )}
          </button>
        </form>

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        {profile && (
          <article className="profile-box">
            <img
              src={profile.avatar_url}
              alt={`${profile.login}'s avatar`}
              className="avatar"
            />

            <div className="profile-info">
              {/* Yêu cầu #5: Nếu name là null thì hiển thị login */}
              <h2 className="display-name">{profile.name || profile.login}</h2>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="username-link"
              >
                @{profile.login}
              </a>

              {/* Yêu cầu #5: Chỉ hiển thị bio khi không phải null */}
              {profile.bio && <p className="bio">{profile.bio}</p>}

              <div className="stats-row">
                <div className="stat-item">
                  <span className="stat-value">{profile.followers}</span>
                  <span className="stat-label">Followers</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{profile.public_repos}</span>
                  <span className="stat-label">Public Repos</span>
                </div>
              </div>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}

export default App;