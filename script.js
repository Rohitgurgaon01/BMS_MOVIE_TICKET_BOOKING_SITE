// Search functionality
document.addEventListener('DOMContentLoaded', function() {
  // Search input handler
  const searchInput = document.querySelector('.search input');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const searchTerm = e.target.value.toLowerCase().trim();
      if (searchTerm.length < 2) {
        // Show all movies if search is too short
        document.querySelectorAll('.movie-card').forEach(card => {
          card.style.display = '';
        });
        return;
      }
      
      // Filter movies
      document.querySelectorAll('.movie-card').forEach(card => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
  
  // Update header with user status
  const userLoggedIn = localStorage.getItem('userLoggedIn');
  const userEmail = localStorage.getItem('userEmail');
  const userName = localStorage.getItem('userName');
  
  if (userLoggedIn === 'true' && userEmail) {
    const userActions = document.querySelector('.user-actions');
    if (userActions) {
      userActions.innerHTML = `
        <a class="link" href="my-bookings.html">My Bookings</a>
        <a class="link" href="profile.html">Profile</a>
        <span style="color:#fff; margin:0 8px; font-size:14px;">${userName || userEmail}</span>
        <a class="link" href="#" id="logoutBtn">Logout</a>
      `;
      
      const logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
          e.preventDefault();
          localStorage.removeItem('userLoggedIn');
          localStorage.removeItem('userEmail');
          localStorage.removeItem('userName');
          window.location.href = 'index.html';
        });
      }
    }
  }
  
  // Prevent form submission on Enter in search
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
      }
    });
  }
});

// Format date for display
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

// Format time for display
function formatTime(timeString) {
  return timeString;
}

