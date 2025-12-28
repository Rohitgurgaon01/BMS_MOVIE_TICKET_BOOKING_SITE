// Movie Hub - Complete Movie Management System
class MovieHub {
  constructor() {
    this.movies = window.moviesDatabase || {};
    this.currentFilters = {
      genre: 'all',
      language: 'all',
      rating: 'all',
      price: 'all',
      sort: 'popular'
    };
    
    // Wait for database if not ready
    if (Object.keys(this.movies).length === 0) {
      setTimeout(() => {
        this.movies = window.moviesDatabase || {};
        this.init();
      }, 200);
    } else {
      this.init();
    }
  }
  
  init() {
    this.loadMovies();
    this.setupEventListeners();
    this.loadTrendingMovies();
    this.loadFeaturedMovies();
    this.loadUpcomingMovies();
    this.setupSearch();
  }
  
  loadMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;
    
    moviesGrid.innerHTML = '';
    
    let movies = Object.values(this.movies);
    
    // Apply filters
    movies = this.applyFilters(movies);
    
    // Sort movies
    movies = this.sortMovies(movies);
    
    // Filter out upcoming movies
    movies = movies.filter(movie => !movie.upcoming);
    
    // Update movie count
    const movieCount = document.getElementById('movieCount');
    if (movieCount) {
      movieCount.textContent = `${movies.length} movies found`;
    }
    
    // Display movies
    if (movies.length === 0) {
      moviesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.7); padding: 40px;">No movies found matching your filters.</p>';
      return;
    }
    
    movies.forEach(movie => {
      moviesGrid.appendChild(this.createMovieCard(movie));
    });
    
    // Load rating displays
    if (window.app && window.app.displayMovieRatings) {
      window.app.displayMovieRatings();
    }
  }
  
  createMovieCard(movie) {
    const card = document.createElement('a');
    card.href = `movie-details.html?id=${movie.id}`;
    card.className = 'movie-card link-card';
    card.dataset.genre = movie.genre.toLowerCase();
    card.dataset.price = movie.price;
    card.dataset.rating = movie.rating;
    card.dataset.language = movie.language.toLowerCase();
    
    const isFavorite = this.isFavorite(movie.id);
    
    card.innerHTML = `
      <div class="poster placeholder" style="font-size: 60px; background: linear-gradient(135deg, rgba(255, 59, 48, 0.3), rgba(0, 122, 255, 0.3));">${movie.poster}</div>
      <div class="info">
        <h4>${movie.title}</h4>
        <p class="meta">${movie.genre} • ${movie.language} • ${movie.duration}</p>
        <div class="movie-rating" data-rating="${movie.rating}"></div>
        <div style="margin: 8px 0;">
          ${movie.trending ? '<span class="trending-badge">🔥 Trending</span>' : ''}
          ${movie.featured ? '<span class="featured-badge">⭐ Featured</span>' : ''}
        </div>
        <div class="actions">
          <button class="btn" onclick="event.preventDefault(); movieHub.bookNow('${movie.id}')">Book</button>
          <button class="btn ghost" onclick="event.preventDefault(); window.location.href='movie-details.html?id=${movie.id}'">Details</button>
          <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-movie-id="${movie.id}" onclick="event.preventDefault(); event.stopPropagation(); movieHub.toggleFavorite('${movie.id}')">${isFavorite ? '💙' : '🤍'}</button>
        </div>
      </div>
    `;
    
    return card;
  }
  
  loadTrendingMovies() {
    const trendingContainer = document.getElementById('trendingMovies');
    if (!trendingContainer) return;
    
    const trending = Object.values(this.movies).filter(m => m.trending && !m.upcoming);
    
    trendingContainer.innerHTML = '';
    trending.slice(0, 6).forEach(movie => {
      trendingContainer.appendChild(this.createTrendingCard(movie));
    });
    
    // Load rating displays
    if (window.app && window.app.displayMovieRatings) {
      window.app.displayMovieRatings();
    }
  }
  
  createTrendingCard(movie) {
    const card = document.createElement('a');
    card.href = `movie-details.html?id=${movie.id}`;
    card.className = 'trending-card link-card';
    card.innerHTML = `
      <div class="trending-poster" style="font-size: 80px; background: linear-gradient(135deg, rgba(255, 59, 48, 0.3), rgba(0, 122, 255, 0.3)); border-radius: 12px; display: flex; align-items: center; justify-content: center; height: 200px; margin-bottom: 12px;">${movie.poster}</div>
      <h4>${movie.title}</h4>
      <p class="meta">${movie.genre}</p>
      <div class="movie-rating" data-rating="${movie.rating}"></div>
      <button class="btn small" onclick="event.preventDefault(); window.location.href='theater-selection.html?movie=${movie.id}'">Book Now</button>
    `;
    return card;
  }
  
  loadFeaturedMovies() {
    const featuredContainer = document.getElementById('featuredMovies');
    if (!featuredContainer) return;
    
    const featured = Object.values(this.movies).filter(m => m.featured && !m.upcoming);
    
    featuredContainer.innerHTML = '';
    featured.slice(0, 4).forEach(movie => {
      featuredContainer.appendChild(this.createFeaturedCard(movie));
    });
    
    // Load rating displays
    if (window.app && window.app.displayMovieRatings) {
      window.app.displayMovieRatings();
    }
  }
  
  createFeaturedCard(movie) {
    const card = document.createElement('a');
    card.href = `movie-details.html?id=${movie.id}`;
    card.className = 'featured-card';
    card.innerHTML = `
      <div class="featured-poster" style="font-size: 100px; background: linear-gradient(135deg, rgba(255, 59, 48, 0.4), rgba(0, 122, 255, 0.4)); border-radius: 16px; display: flex; align-items: center; justify-content: center; height: 300px; margin-bottom: 16px;">${movie.poster}</div>
      <h3>${movie.title}</h3>
      <p class="meta">${movie.genre} • ${movie.duration}</p>
      <div class="movie-rating" data-rating="${movie.rating}"></div>
      <button class="btn" onclick="event.preventDefault(); movieHub.bookNow('${movie.id}')">Book Tickets</button>
    `;
    return card;
  }
  
  loadUpcomingMovies() {
    const upcomingContainer = document.getElementById('upcomingMovies');
    if (!upcomingContainer) return;
    
    const upcoming = Object.values(this.movies).filter(m => m.upcoming);
    
    upcomingContainer.innerHTML = '';
    
    if (upcoming.length === 0) {
      upcomingContainer.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.7); padding: 40px;">No upcoming movies at the moment.</p>';
      return;
    }
    
    upcoming.forEach(movie => {
      const item = document.createElement('div');
      item.className = 'upcoming-item';
      item.innerHTML = `
        <div style="font-size: 40px; margin-right: 12px;">${movie.poster}</div>
        <div style="flex: 1;">
          <h4>${movie.title}</h4>
          <p class="meta">${movie.genre} • ${new Date(movie.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <button class="btn ghost small" onclick="window.location.href='movie-details.html?id=${movie.id}'">Notify Me</button>
      `;
      upcomingContainer.appendChild(item);
    });
  }
  
  applyFilters(movies) {
    let filtered = [...movies];
    
    if (this.currentFilters.genre !== 'all') {
      filtered = filtered.filter(m => 
        m.genre.toLowerCase().includes(this.currentFilters.genre.toLowerCase())
      );
    }
    
    if (this.currentFilters.language !== 'all') {
      filtered = filtered.filter(m => 
        m.language.toLowerCase() === this.currentFilters.language.toLowerCase()
      );
    }
    
    if (this.currentFilters.rating !== 'all') {
      const minRating = parseFloat(this.currentFilters.rating);
      filtered = filtered.filter(m => m.rating >= minRating);
    }
    
    if (this.currentFilters.price !== 'all') {
      const [min, max] = this.currentFilters.price.split('-').map(Number);
      filtered = filtered.filter(m => m.price >= min && m.price <= max);
    }
    
    return filtered;
  }
  
  sortMovies(movies) {
    switch(this.currentFilters.sort) {
      case 'rating':
        return movies.sort((a, b) => b.rating - a.rating);
      case 'price-low':
        return movies.sort((a, b) => a.price - b.price);
      case 'price-high':
        return movies.sort((a, b) => b.price - a.price);
      case 'newest':
        return movies.sort((a, b) => b.year - a.year);
      default:
        return movies.sort((a, b) => {
          if (a.trending && !b.trending) return -1;
          if (!a.trending && b.trending) return 1;
          return b.rating - a.rating;
        });
    }
  }
  
  setupEventListeners() {
    // Filter buttons
    const filterGenre = document.getElementById('filterGenre');
    const filterGenreInline = document.getElementById('filterGenreInline');
    const filterLanguage = document.getElementById('filterLanguage');
    const filterRating = document.getElementById('filterRating');
    const filterPrice = document.getElementById('filterPrice');
    const sortBy = document.getElementById('sortBy');
    
    if (filterGenre) {
      filterGenre.addEventListener('change', (e) => {
        this.currentFilters.genre = e.target.value;
        if (filterGenreInline && filterGenreInline.value !== e.target.value) {
          filterGenreInline.value = e.target.value;
        }
        this.loadMovies();
      });
    }
    
    if (filterGenreInline) {
      // Initialize inline select to current filter state
      try { filterGenreInline.value = this.currentFilters.genre; } catch (_) {}
      filterGenreInline.addEventListener('change', (e) => {
        this.currentFilters.genre = e.target.value;
        if (filterGenre && filterGenre.value !== e.target.value) {
          filterGenre.value = e.target.value;
        }
        this.loadMovies();
      });
    }
    
    if (filterLanguage) {
      filterLanguage.addEventListener('change', (e) => {
        this.currentFilters.language = e.target.value;
        this.loadMovies();
      });
    }
    
    if (filterRating) {
      filterRating.addEventListener('change', (e) => {
        this.currentFilters.rating = e.target.value;
        this.loadMovies();
      });
    }
    
    if (filterPrice) {
      filterPrice.addEventListener('change', (e) => {
        this.currentFilters.price = e.target.value;
        this.loadMovies();
      });
    }
    
    if (sortBy) {
      sortBy.addEventListener('change', (e) => {
        this.currentFilters.sort = e.target.value;
        this.loadMovies();
      });
    }
  }
  
  bookNow(movieId) {
    // Always go to theater & showtime selection first
    window.location.href = `theater-selection.html?movie=${movieId}`;
  }
  
  setGenre(genre) {
    this.currentFilters.genre = genre || 'all';
    const filterGenre = document.getElementById('filterGenre');
    const filterGenreInline = document.getElementById('filterGenreInline');
    if (filterGenre) {
      try { filterGenre.value = this.currentFilters.genre; } catch (_) {}
    }
    if (filterGenreInline) {
      try { filterGenreInline.value = this.currentFilters.genre; } catch (_) {}
    }
    this.loadMovies();
  }
  
  setupSearch() {
    const searchInput = document.querySelector('.search input');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      const query = e.target.value.trim();
      
      if (query.length < 2) {
        this.loadMovies();
        return;
      }
      
      searchTimeout = setTimeout(() => {
        this.searchMovies(query);
      }, 300);
    });
  }
  
  searchMovies(query) {
    const results = window.searchMovies(query).filter(m => !m.upcoming);
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;
    
    moviesGrid.innerHTML = '';
    
    // Update movie count
    const movieCount = document.getElementById('movieCount');
    if (movieCount) {
      movieCount.textContent = `${results.length} movies found`;
    }
    
    if (results.length === 0) {
      moviesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.7); padding: 40px;">No movies found matching your search.</p>';
      return;
    }
    
    results.forEach(movie => {
      moviesGrid.appendChild(this.createMovieCard(movie));
    });
    
    // Load rating displays
    if (window.app && window.app.displayMovieRatings) {
      window.app.displayMovieRatings();
    }
  }
  
  toggleFavorite(movieId) {
    const email = localStorage.getItem('userEmail') || '';
    if (!email) {
      if (app && app.showNotification) {
        app.showNotification('Please sign in to add favorites', 'error');
      }
      return;
    }
    
    const favorites = this.getUserData('favorites') || [];
    const index = favorites.indexOf(movieId);
    
    if (index > -1) {
      favorites.splice(index, 1);
      if (app && app.showNotification) {
        app.showNotification('Removed from favorites', 'info');
      }
    } else {
      favorites.push(movieId);
      if (app && app.showNotification) {
        app.showNotification('Added to favorites', 'success');
      }
    }
    
    this.setUserData('favorites', favorites);
    this.loadMovies();
    this.loadTrendingMovies();
  }
  
  isFavorite(movieId) {
    const favorites = this.getUserData('favorites') || [];
    return favorites.includes(movieId);
  }
  
  getUserData(key) {
    const email = localStorage.getItem('userEmail') || '';
    if (!email) return null;
    const userData = JSON.parse(localStorage.getItem(`userData_${email}`) || '{}');
    return userData[key] || null;
  }
  
  setUserData(key, value) {
    const email = localStorage.getItem('userEmail') || '';
    if (!email) return;
    const userData = JSON.parse(localStorage.getItem(`userData_${email}`) || '{}');
    userData[key] = value;
    localStorage.setItem(`userData_${email}`, JSON.stringify(userData));
  }
}

// Initialize Movie Hub
let movieHub;
document.addEventListener('DOMContentLoaded', function() {
  // Wait for movies database to load
  if (window.moviesDatabase && Object.keys(window.moviesDatabase).length > 0) {
    movieHub = new MovieHub();
    window.movieHub = movieHub;
  } else {
    // Retry after a short delay
    setTimeout(function() {
      if (window.moviesDatabase && Object.keys(window.moviesDatabase).length > 0) {
        movieHub = new MovieHub();
        window.movieHub = movieHub;
      }
    }, 100);
  }
});

