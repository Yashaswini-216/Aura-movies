import React, { useState } from 'react';
import { Search, Menu, Play, Star, Clock } from 'lucide-react';
import './index.css';

const genres = [
  { name: 'Action', color: '#ff4b4b', bg: 'rgba(255, 75, 75, 0.1)' },
  { name: 'Sci-Fi', color: '#00d4ff', bg: 'rgba(0, 212, 255, 0.1)' },
  { name: 'Fantasy', color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
  { name: 'Romance', color: '#ff4785', bg: 'rgba(255, 71, 133, 0.1)' },
  { name: 'Thriller', color: '#facc15', bg: 'rgba(250, 204, 21, 0.1)' }
];

const movies = [
  {
    id: 1,
    title: 'Neon Horizon',
    description: 'In a sprawling cyberpunk metropolis, a rogue hacker discovers a secret that could collapse the fragile neon-lit society.',
    image: '/scifi.png',
    genre: 'Sci-Fi',
    rating: '4.8',
    duration: '2h 15m'
  },
  {
    id: 2,
    title: 'Inferno Protocol',
    description: 'An elite operative walks away from the explosion of his past to dismantle a global conspiracy threatening the future.',
    image: '/action.png',
    genre: 'Action',
    rating: '4.5',
    duration: '1h 55m'
  },
  {
    id: 3,
    title: 'Blade of the Ancients',
    description: 'Deep within an ethereal, glowing magical forest, a forgotten sword waits for the one destined to bring balance to the realms.',
    image: '/fantasy.png',
    genre: 'Fantasy',
    rating: '4.9',
    duration: '2h 40m'
  },
  {
    id: 4,
    title: 'Midnight Shadows',
    description: 'A relentless detective chases a serial killer through the foggy, rain-slicked cobblestone alleyways of London.',
    image: '/thriller.png',
    genre: 'Thriller',
    rating: '4.6',
    duration: '2h 05m'
  },
  {
    id: 5,
    title: 'Golden Tides',
    description: 'Two souls find each other on a glowing golden beach, discovering a love that transcends the boundaries of time.',
    image: '/romance.png',
    genre: 'Romance',
    rating: '4.7',
    duration: '1h 45m'
  },
  {
    id: 6,
    title: 'Velocity Night',
    description: 'An underground racer gets caught in a deadly high-speed pursuit against a merciless syndicate through a neon city.',
    image: '/action2.png',
    genre: 'Action',
    rating: '4.4',
    duration: '2h 10m'
  },
  {
    id: 7,
    title: 'Beyond the Void',
    description: 'A rogue spaceship crew uncovers an enormous space station hovering over an alien desert, holding secrets of humanity.',
    image: '/scifi2.png',
    genre: 'Sci-Fi',
    rating: '4.8',
    duration: '2h 25m'
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Filter movies
  const filteredMovies = movies.filter(movie => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      movie.title.toLowerCase().includes(term) || 
      movie.genre.toLowerCase().includes(term) || 
      movie.description.toLowerCase().includes(term);
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <>
      {/* Abstract Background Elements */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>

      {/* Header */}
      <header className="header" id="home">
        <div className="brand">Aura<span>Movies</span></div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-btn" onClick={() => alert('Menu opened!')}>
          Menu <Menu size={20} />
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="watermark">AURAMOVIES</div>
        <h1>Experience Cinema<br />Beyond Imagination</h1>
        
        <div className="search-container">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search for movies, TV shows, or genres..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="search-icon" size={20} />
        </div>
      </section>

      {/* Genres Section */}
      <section className="genres-section" id="discover">
        <div 
          className="genre-card"
          style={{ 
            color: selectedGenre === 'All' ? '#fff' : '#a1a1aa', 
            backgroundColor: selectedGenre === 'All' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
            borderColor: selectedGenre === 'All' ? '#fff' : 'rgba(255, 255, 255, 0.1)'
          }}
          onClick={() => setSelectedGenre('All')}
        >
          <span>All</span>
        </div>
        
        {genres.map((genre) => {
          const isActive = selectedGenre === genre.name;
          return (
            <div 
              key={genre.name} 
              className="genre-card"
              style={{ 
                color: isActive ? '#fff' : genre.color, 
                backgroundColor: isActive ? genre.color : genre.bg,
                borderColor: isActive ? genre.color : `rgba(${parseInt(genre.color.slice(1,3), 16)}, ${parseInt(genre.color.slice(3,5), 16)}, ${parseInt(genre.color.slice(5,7), 16)}, 0.3)`,
                boxShadow: isActive ? `0 10px 25px ${genre.color}66` : undefined
              }}
              onClick={() => setSelectedGenre(genre.name)}
            >
              <span>{genre.name}</span>
            </div>
          );
        })}
      </section>

      {/* Movies Section */}
      <section className="movies-section">
        <h2 className="section-title">Trending Masterpieces</h2>
        <p className="section-subtitle">Curated selections of highest-rated films</p>
        
        <div className="movies-grid">
          {filteredMovies.length > 0 ? filteredMovies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <div className="movie-img-container">
                <img src={movie.image} alt={movie.title} className="movie-img" />
                <div className="movie-overlay"></div>
              </div>
              <div className="movie-info">
                <div 
                  className="movie-badge"
                  style={{ 
                    color: genres.find(g => g.name === movie.genre)?.color,
                    backgroundColor: genres.find(g => g.name === movie.genre)?.bg 
                  }}
                >
                  {movie.genre}
                </div>
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-desc">{movie.description}</p>
                
                <div className="movie-meta">
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <span className="meta-item"><Star size={16} fill="#facc15" color="#facc15"/> {movie.rating}</span>
                    <span className="meta-item"><Clock size={16} /> {movie.duration}</span>
                  </div>
                  <button className="play-btn" onClick={() => alert(`Trailer for ${movie.title} would play here.`)}>
                    <Play size={14} fill="currentColor"/> Trailer
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)'}}>
              No movies found for the selected genre.
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-content">
          <h2 className="section-title">Why AuraMovies?</h2>
          <p className="about-text">
            AuraMovies is not just another streaming platform. We are a sanctuary for true cinephiles. 
            Our collection is hand-picked to deliver high-definition artistry, ad-free streaming, and an elite community of passionate film lovers.
            We prioritize quality over quantity, ensuring every title provides an unforgettable journey. Experience cinema the way it was meant to be seen.
          </p>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-brand">Aura<span>Movies</span></div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} AuraMovies. Crafted for cinema lovers.
        </div>
      </footer>
    </>
  );
}

export default App;
