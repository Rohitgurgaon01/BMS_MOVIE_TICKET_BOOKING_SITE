// Comprehensive Movie Database
const moviesDatabase = {
  // Action Movies
  'avatar-3': {
    id: 'avatar-3',
    title: 'Avatar 3: The Way of Water Continues',
    genre: 'Action / Sci-Fi',
    language: 'English',
    rating: 4.7,
    duration: '3h 12m',
    year: 2024,
    price: 350,
    trending: true,
    featured: true,
    description: 'The epic continuation of the Avatar saga, exploring new worlds and deeper connections.',
    cast: ['Sam Worthington', 'Zoe Saldana', 'Sigourney Weaver'],
    director: 'James Cameron',
    releaseDate: '2024-12-20',
    poster: '🎬',
    trailer: 'https://www.youtube.com/watch?v=demo',
    reviews: [
      { user: 'MovieFan', rating: 5, comment: 'Spectacular visuals and storytelling!' },
      { user: 'CinemaLover', rating: 4, comment: 'Amazing sequel, worth watching in IMAX' }
    ],
    tags: ['3D', 'IMAX', 'Dolby']
  },
  'john-wick-5': {
    id: 'john-wick-5',
    title: 'John Wick: Chapter 5',
    genre: 'Action / Thriller',
    language: 'English',
    rating: 4.8,
    duration: '2h 45m',
    year: 2024,
    price: 300,
    trending: true,
    description: 'The legendary assassin returns for one final mission.',
    cast: ['Keanu Reeves', 'Ian McShane', 'Laurence Fishburne'],
    director: 'Chad Stahelski',
    releaseDate: '2024-11-15',
    poster: '🔫',
    reviews: []
  },
  'mission-impossible-8': {
    id: 'mission-impossible-8',
    title: 'Mission: Impossible - Dead Reckoning Part 2',
    genre: 'Action / Spy',
    language: 'English',
    rating: 4.6,
    duration: '2h 55m',
    year: 2024,
    price: 320,
    trending: true,
    description: 'Ethan Hunt faces his greatest challenge yet in this epic conclusion.',
    cast: ['Tom Cruise', 'Rebecca Ferguson', 'Simon Pegg'],
    director: 'Christopher McQuarrie',
    releaseDate: '2024-10-25',
    poster: '🕵️',
    reviews: []
  },
  
  // Comedy Movies
  'thamma': {
    id: 'thamma',
    title: 'Thamma',
    genre: 'Comedy / Horror',
    language: 'Punjabi',
    rating: 4.2,
    duration: '2h 5m',
    year: 2024,
    price: 250,
    trending: false,
    description: 'A darkly comic tale where family secrets and a touch of the supernatural collide.',
    cast: ['Actor 1', 'Actor 2', 'Actor 3'],
    director: 'Director Name',
    releaseDate: '2024-01-15',
    poster: '👻',
    reviews: [
      { user: 'User1', rating: 5, comment: 'Amazing movie!' },
      { user: 'User2', rating: 4, comment: 'Great comedy with horror elements' }
    ]
  },
  'nikka': {
    id: 'nikka',
    title: 'Nikka Zaildar 4',
    genre: 'Comedy / Drama',
    language: 'Punjabi',
    rating: 4.5,
    duration: '2h 10m',
    year: 2024,
    price: 250,
    trending: false,
    description: 'The continuing adventures of Nikka — laughter, romance and family drama.',
    cast: ['Actor 1', 'Actor 2'],
    director: 'Director Name',
    releaseDate: '2024-02-10',
    poster: '😄',
    reviews: [
      { user: 'User3', rating: 5, comment: 'Best comedy movie!' }
    ]
  },
  'hungama-2': {
    id: 'hungama-2',
    title: 'Hungama 2',
    genre: 'Comedy / Family',
    language: 'Hindi',
    rating: 3.8,
    duration: '2h 20m',
    year: 2024,
    price: 280,
    trending: false,
    description: 'A hilarious comedy of errors that will keep you laughing.',
    cast: ['Paresh Rawal', 'Shilpa Shetty', 'Meezaan'],
    director: 'Priyadarshan',
    releaseDate: '2024-03-20',
    poster: '😂',
    reviews: []
  },
  
  // Drama/Thriller
  'ekdeewane': {
    id: 'ekdeewane',
    title: 'Ek Deewane Ki Deewaniyat',
    genre: 'Drama / Thriller',
    language: 'Hindi',
    rating: 4.0,
    duration: '2h 15m',
    year: 2024,
    price: 300,
    trending: false,
    description: 'A gripping romantic thriller following the journey of two passionate souls.',
    cast: ['Rohit Sharma', 'Nidhi Singh', 'Rajat Kapoor'],
    director: 'Manish Gupta',
    releaseDate: '2024-01-25',
    poster: '💔',
    reviews: [
      { user: 'User4', rating: 4, comment: 'Intense and thrilling' }
    ]
  },
  'the-kashmir-files-2': {
    id: 'the-kashmir-files-2',
    title: 'The Kashmir Files 2',
    genre: 'Drama / Historical',
    language: 'Hindi',
    rating: 4.3,
    duration: '2h 30m',
    year: 2024,
    price: 280,
    trending: true,
    description: 'A powerful continuation of the emotional journey.',
    cast: ['Anupam Kher', 'Mithun Chakraborty', 'Darshan Kumaar'],
    director: 'Vivek Agnihotri',
    releaseDate: '2024-04-15',
    poster: '📜',
    reviews: []
  },
  '12th-fail': {
    id: '12th-fail',
    title: '12th Fail',
    genre: 'Drama / Biography',
    language: 'Hindi',
    rating: 4.9,
    duration: '2h 27m',
    year: 2024,
    price: 300,
    trending: true,
    featured: true,
    description: 'An inspiring true story of determination and perseverance.',
    cast: ['Vikrant Massey', 'Medha Shankr', 'Anant Joshi'],
    director: 'Vidhu Vinod Chopra',
    releaseDate: '2024-01-05',
    poster: '📚',
    reviews: [
      { user: 'Reviewer1', rating: 5, comment: 'Most inspiring movie of the year!' }
    ]
  },
  
  // Horror
  'stree-2': {
    id: 'stree-2',
    title: 'Stree 2',
    genre: 'Horror / Comedy',
    language: 'Hindi',
    rating: 4.1,
    duration: '2h 15m',
    year: 2024,
    price: 280,
    trending: false,
    description: 'The spooky sequel returns with more chills and laughs.',
    cast: ['Rajkummar Rao', 'Shraddha Kapoor', 'Pankaj Tripathi'],
    director: 'Amar Kaushik',
    releaseDate: '2024-05-10',
    poster: '👹',
    reviews: []
  },
  'the-conjuring-4': {
    id: 'the-conjuring-4',
    title: 'The Conjuring 4',
    genre: 'Horror / Thriller',
    language: 'English',
    rating: 4.4,
    duration: '2h 10m',
    year: 2024,
    price: 320,
    trending: true,
    description: 'The Warrens face their most terrifying case yet.',
    cast: ['Patrick Wilson', 'Vera Farmiga'],
    director: 'Michael Chaves',
    releaseDate: '2024-06-20',
    poster: '🔮',
    reviews: []
  },
  
  // Romance
  'tu-jhoothi-main-makkaar-2': {
    id: 'tu-jhoothi-main-makkaar-2',
    title: 'Tu Jhoothi Main Makkaar 2',
    genre: 'Romance / Comedy',
    language: 'Hindi',
    rating: 3.9,
    duration: '2h 25m',
    year: 2024,
    price: 290,
    trending: false,
    description: 'A romantic comedy about love, lies, and second chances.',
    cast: ['Ranbir Kapoor', 'Shraddha Kapoor'],
    director: 'Luv Ranjan',
    releaseDate: '2024-03-15',
    poster: '💕',
    reviews: []
  },
  
  // Adventure
  'kantara-2': {
    id: 'kantara-2',
    title: 'Kantara: A Legend Continues',
    genre: 'Adventure / Drama',
    language: 'Kannada',
    rating: 4.8,
    duration: '2h 30m',
    year: 2024,
    price: 280,
    trending: true,
    featured: true,
    description: 'The epic continuation of the Kantara legend.',
    cast: ['Rishab Shetty', 'Sapthami Gowda'],
    director: 'Rishab Shetty',
    releaseDate: '2024-04-25',
    poster: '🌳',
    reviews: []
  },
  'rrr-2': {
    id: 'rrr-2',
    title: 'RRR: Rise Roar Revolt 2',
    genre: 'Action / Adventure',
    language: 'Telugu',
    rating: 4.7,
    duration: '3h 5m',
    year: 2024,
    price: 350,
    trending: true,
    description: 'The epic sequel to the blockbuster RRR.',
    cast: ['N.T. Rama Rao Jr.', 'Ram Charan', 'Alia Bhatt'],
    director: 'S.S. Rajamouli',
    releaseDate: '2024-12-10',
    poster: '⚔️',
    reviews: []
  },
  
  // Family
  'gabby': {
    id: 'gabby',
    title: 'Gabby\'s Dollhouse',
    genre: 'Family / Animation',
    language: 'English',
    rating: 4.3,
    duration: '1h 45m',
    year: 2024,
    price: 200,
    trending: false,
    description: 'A fun-filled family adventure in the magical dollhouse.',
    cast: ['Voice Actor 1', 'Voice Actor 2'],
    director: 'Director Name',
    releaseDate: '2024-02-05',
    poster: '🏠',
    reviews: []
  },
  'frozen-3': {
    id: 'frozen-3',
    title: 'Frozen 3',
    genre: 'Family / Animation',
    language: 'English',
    rating: 4.5,
    duration: '2h 15m',
    year: 2024,
    price: 280,
    trending: true,
    description: 'Elsa and Anna return in a new magical adventure.',
    cast: ['Idina Menzel', 'Kristen Bell', 'Jonathan Groff'],
    director: 'Jennifer Lee',
    releaseDate: '2024-11-27',
    poster: '❄️',
    reviews: []
  },
  
  // Sci-Fi
  'dune-3': {
    id: 'dune-3',
    title: 'Dune: Part Three',
    genre: 'Sci-Fi / Epic',
    language: 'English',
    rating: 4.6,
    duration: '3h 20m',
    year: 2024,
    price: 380,
    trending: true,
    featured: true,
    description: 'The epic conclusion to the Dune trilogy.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    director: 'Denis Villeneuve',
    releaseDate: '2024-12-18',
    poster: '🌌',
    reviews: []
  },
  
  // Bollywood Hits
  'animal-2': {
    id: 'animal-2',
    title: 'Animal 2',
    genre: 'Action / Drama',
    language: 'Hindi',
    rating: 4.2,
    duration: '3h 21m',
    year: 2024,
    price: 350,
    trending: true,
    description: 'The intense sequel to the blockbuster Animal.',
    cast: ['Ranbir Kapoor', 'Rashmika Mandanna', 'Anil Kapoor'],
    director: 'Sandeep Reddy Vanga',
    releaseDate: '2024-08-15',
    poster: '🐺',
    reviews: []
  },
  'salaar-2': {
    id: 'salaar-2',
    title: 'Salaar: Part 2',
    genre: 'Action / Thriller',
    language: 'Telugu',
    rating: 4.5,
    duration: '2h 55m',
    year: 2024,
    price: 320,
    trending: true,
    description: 'The powerful continuation of Salaar\'s story.',
    cast: ['Prabhas', 'Prithviraj Sukumaran', 'Shruti Haasan'],
    director: 'Prashanth Neel',
    releaseDate: '2024-09-20',
    poster: '🔥',
    reviews: []
  },
  
  // Regional
  'jigarthanda-2': {
    id: 'jigarthanda-2',
    title: 'Jigarthanda DoubleX',
    genre: 'Action / Crime',
    language: 'Tamil',
    rating: 4.4,
    duration: '2h 40m',
    year: 2024,
    price: 300,
    trending: false,
    description: 'A gripping crime thriller set in the wild west.',
    cast: ['Raghava Lawrence', 'SJ Suryah'],
    director: 'Karthik Subbaraj',
    releaseDate: '2024-03-25',
    poster: '🤠',
    reviews: []
  },
  'leo-2': {
    id: 'leo-2',
    title: 'Leo 2',
    genre: 'Action / Thriller',
    language: 'Tamil',
    rating: 4.3,
    duration: '2h 44m',
    year: 2024,
    price: 310,
    trending: true,
    description: 'The sequel to the blockbuster Leo.',
    cast: ['Vijay', 'Trisha', 'Sanjay Dutt'],
    director: 'Lokesh Kanagaraj',
    releaseDate: '2024-10-19',
    poster: '🦁',
    reviews: []
  },
  
  // Upcoming
  'spider-man-beyond': {
    id: 'spider-man-beyond',
    title: 'Spider-Man: Beyond the Spider-Verse',
    genre: 'Animation / Action',
    language: 'English',
    rating: 0,
    duration: '2h 30m',
    year: 2025,
    price: 300,
    trending: false,
    upcoming: true,
    description: 'The epic conclusion to the Spider-Verse trilogy.',
    cast: ['Shameik Moore', 'Hailee Steinfeld'],
    director: 'Joaquim Dos Santos',
    releaseDate: '2025-03-29',
    poster: '🕷️',
    reviews: []
  },
  'deadpool-3': {
    id: 'deadpool-3',
    title: 'Deadpool & Wolverine',
    genre: 'Action / Comedy',
    language: 'English',
    rating: 0,
    duration: '2h 15m',
    year: 2025,
    price: 320,
    trending: false,
    upcoming: true,
    description: 'Deadpool and Wolverine team up for the ultimate adventure.',
    cast: ['Ryan Reynolds', 'Hugh Jackman'],
    director: 'Shawn Levy',
    releaseDate: '2025-07-26',
    poster: '⚔️',
    reviews: []
  }
};

// Helper functions
function getMoviesByGenre(genre) {
  return Object.values(moviesDatabase).filter(movie => 
    movie.genre.toLowerCase().includes(genre.toLowerCase())
  );
}

function getTrendingMovies() {
  return Object.values(moviesDatabase).filter(movie => movie.trending);
}

function getFeaturedMovies() {
  return Object.values(moviesDatabase).filter(movie => movie.featured);
}

function getUpcomingMovies() {
  return Object.values(moviesDatabase).filter(movie => movie.upcoming);
}

function searchMovies(query) {
  const lowerQuery = query.toLowerCase();
  return Object.values(moviesDatabase).filter(movie =>
    movie.title.toLowerCase().includes(lowerQuery) ||
    movie.genre.toLowerCase().includes(lowerQuery) ||
    movie.cast.some(actor => actor.toLowerCase().includes(lowerQuery))
  );
}

function getSimilarMovies(movieId, limit = 4) {
  const movie = moviesDatabase[movieId];
  if (!movie) return [];
  
  const sameGenre = Object.values(moviesDatabase).filter(m =>
    m.id !== movieId &&
    m.genre.toLowerCase().includes(movie.genre.split('/')[0].toLowerCase())
  );
  
  return sameGenre.slice(0, limit);
}

// Export
window.moviesDatabase = moviesDatabase;
window.getMoviesByGenre = getMoviesByGenre;
window.getTrendingMovies = getTrendingMovies;
window.getFeaturedMovies = getFeaturedMovies;
window.getUpcomingMovies = getUpcomingMovies;
window.searchMovies = searchMovies;
window.getSimilarMovies = getSimilarMovies;

