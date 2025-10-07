const API_KEY = '4aedce9cafad132a7c4c84d8b237417d'; // 🔑 Replace with your TMDb API key
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

const searchInput = document.getElementById('searchInput');
const movieGrid = document.getElementById('movieGrid');
const body = document.getElementById('body');
const themeToggle = document.getElementById('themeToggle');

// 🌙 Theme handling
function setTheme(mode) {
  if (mode === 'light') {
    body.classList.remove('bg-gray-950', 'text-white');
    body.classList.add('bg-gray-100', 'text-gray-900');
    themeToggle.textContent = '🌙 Dark Mode';
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.remove('bg-gray-100', 'text-gray-900');
    body.classList.add('bg-gray-950', 'text-white');
    themeToggle.textContent = '☀️ Light Mode';
    localStorage.setItem('theme', 'dark');
  }
}

// Check saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = localStorage.getItem('theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// 🎬 Fetch and display movies
async function fetchMovies(query) {
  if (!query) return;
  const res = await fetch(SEARCH_API + encodeURIComponent(query));
  const data = await res.json();

  movieGrid.innerHTML = '';

  if (data.results.length === 0) {
    movieGrid.innerHTML = `<p class="text-center text-gray-400 col-span-full">No movies found 🥲</p>`;
    return;
  }

  data.results.forEach(movie => {
    const { title, poster_path, overview, vote_average } = movie;

    const movieCard = document.createElement('div');
    movieCard.className = 'bg-gray-800 dark:bg-gray-900 p-4 rounded-2xl glow transition duration-300 flex flex-col relative';
    movieCard.innerHTML = `
      <div class="relative group">
        <img 
          src="${poster_path ? IMG_PATH + poster_path : 'https://via.placeholder.com/500x750?text=No+Image'}" 
          alt="${title}" 
          class="rounded-xl mb-3 h-72 w-full object-cover"
        />
        <button 
          id="play-${movie.id}" 
          class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
          onclick="playMovie(${movie.id}, '${title.replace(/'/g, "\\'")}')"
        >
          <div class="bg-pink-500 hover:bg-pink-600 text-white rounded-full p-4 transition-colors duration-300">
            <svg class="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </button>
      </div>
      <h2 class="text-lg font-semibold text-pink-400 mb-1">${title}</h2>
      <p class="text-sm text-gray-400 flex-grow">${overview ? overview.substring(0, 90) + '...' : 'No description available.'}</p>
      <div class="mt-3 flex items-center justify-between">
        <span class="text-yellow-400 font-semibold">⭐ ${vote_average ? vote_average.toFixed(1) : 'N/A'}</span>
        <button id="fav-${title.replace(/\s+/g, '')}" class="text-pink-500 hover:text-pink-400">♡</button>
      </div>
    `;
    movieGrid.appendChild(movieCard);
  });
}

// Search event
searchInput.addEventListener('keyup', (e) => {
  const query = e.target.value.trim();
  if (query.length > 2) {
    fetchMovies(query);
  } else {
    movieGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">Start typing to find your vibe 🎬</p>`;
  }
});

// Default message
movieGrid.innerHTML = `<p class="text-gray-500 col-span-full text-center">Search for a movie above to get started 👀</p>`;

// 🎬 Play movie functionality
async function playMovie(movieId, title) {
  try {
    // First, try to get movie details to find available streaming options
    const movieDetailsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`);
    const movieDetails = await movieDetailsResponse.json();
    
    // Try to get videos (trailers, teasers, etc.)
    const videosResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`);
    const videosData = await videosResponse.json();
    
    // Find YouTube trailer
    const trailer = videosData.results.find(video => 
      video.type === 'Trailer' && video.site === 'YouTube'
    );
    
    if (trailer) {
      // Open YouTube trailer in new tab
      const youtubeUrl = `https://www.youtube.com/watch?v=${trailer.key}`;
      window.open(youtubeUrl, '_blank');
    } else {
      // Fallback: Search for movie on popular streaming platforms
      const searchQuery = encodeURIComponent(`${title} movie`);
      const searchUrls = [
        `https://www.netflix.com/search?q=${searchQuery}`,
        `https://www.amazon.com/s?k=${searchQuery}&i=movies-tv`,
        `https://www.disneyplus.com/search/${searchQuery}`,
        `https://www.hulu.com/search?q=${searchQuery}`
      ];
      
      // Show options to user
      showStreamingOptions(title, searchUrls, movieDetails);
    }
  } catch (error) {
    console.error('Error fetching movie data:', error);
    // Fallback to generic search
    const searchQuery = encodeURIComponent(`${title} movie streaming`);
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
  }
}

// Show streaming options modal
function showStreamingOptions(title, searchUrls, movieDetails) {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-gray-800 rounded-2xl p-6 max-w-md mx-4 text-white">
      <h3 class="text-xl font-bold text-pink-400 mb-4">🎬 ${title}</h3>
      <p class="text-gray-300 mb-4">Choose where to watch:</p>
      <div class="space-y-3">
        <button onclick="window.open('${searchUrls[0]}', '_blank'); this.closest('.fixed').remove();" 
                class="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg transition-colors">
          🎥 Netflix
        </button>
        <button onclick="window.open('${searchUrls[1]}', '_blank'); this.closest('.fixed').remove();" 
                class="w-full bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-lg transition-colors">
          📦 Amazon Prime
        </button>
        <button onclick="window.open('${searchUrls[2]}', '_blank'); this.closest('.fixed').remove();" 
                class="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors">
          🏰 Disney+
        </button>
        <button onclick="window.open('${searchUrls[3]}', '_blank'); this.closest('.fixed').remove();" 
                class="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg transition-colors">
          🎭 Hulu
        </button>
        <button onclick="this.closest('.fixed').remove();" 
                class="w-full bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg transition-colors">
          ❌ Cancel
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}
