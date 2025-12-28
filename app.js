// Main Application JavaScript - Enhanced Features

// Movie Database
const moviesDatabase = {
  thamma: {
    title: 'Thamma',
    genre: 'Comedy / Horror',
    rating: 4.2,
    duration: '2h 5m',
    year: 2024,
    price: 250,
    description: 'A darkly comic tale where family secrets and a touch of the supernatural collide. Laughter meets chills.',
    cast: ['Actor 1', 'Actor 2', 'Actor 3'],
    director: 'Director Name',
    reviews: [
      { user: 'User1', rating: 5, comment: 'Amazing movie!' },
      { user: 'User2', rating: 4, comment: 'Great comedy with horror elements' }
    ]
  },
  nikka: {
    title: 'Nikka Zaildar 4',
    genre: 'Comedy / Drama',
    rating: 4.5,
    duration: '2h 10m',
    year: 2024,
    price: 250,
    description: 'The continuing adventures of Nikka — laughter, romance and family drama packed into a heartwarming package.',
    cast: ['Actor 1', 'Actor 2'],
    director: 'Director Name',
    reviews: [
      { user: 'User3', rating: 5, comment: 'Best comedy movie!' }
    ]
  },
  ekdeewane: {
    title: 'Ek Deewane Ki Deewaniyat',
    genre: 'Drama / Thriller',
    rating: 4.0,
    duration: '2h 15m',
    year: 2024,
    price: 300,
    description: 'A gripping romantic thriller following the journey of two passionate souls caught between love and obsession.',
    cast: ['Rohit Sharma', 'Nidhi Singh', 'Rajat Kapoor'],
    director: 'Manish Gupta',
    reviews: [
      { user: 'User4', rating: 4, comment: 'Intense and thrilling' }
    ]
  },
  kantara: {
    title: 'Kantara: A Legend',
    genre: 'Adventure',
    rating: 4.8,
    duration: '2h 30m',
    year: 2024,
    price: 280,
    description: 'An epic adventure tale of legends and traditions.',
    cast: ['Lead Actor', 'Supporting Actor'],
    director: 'Director Name',
    reviews: []
  },
  gabby: {
    title: 'Gabby\'s Dollhouse',
    genre: 'Family',
    rating: 4.3,
    duration: '1h 45m',
    year: 2024,
    price: 200,
    description: 'A fun-filled family adventure.',
    cast: ['Voice Actor 1', 'Voice Actor 2'],
    director: 'Director Name',
    reviews: []
  }
};

// Promo Codes
const promoCodes = {
  'WELCOME20': { discount: 20, type: 'percentage', description: '20% off on first booking' },
  'MOVIE50': { discount: 50, type: 'fixed', description: '₹50 off on tickets' },
  'SUMMER25': { discount: 25, type: 'percentage', description: '25% off summer special' },
  'BMS100': { discount: 100, type: 'fixed', description: '₹100 off on booking above ₹500' }
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Load favorites
  loadFavorites();
  
  // Initialize filters
  initializeFilters();
  
  // Initialize mobile menu
  initializeMobileMenu();
  
  // Add movie ratings
  displayMovieRatings();
  
  // Initialize notifications
  checkNotifications();
}

// User-specific data storage helpers
function getUserEmail() {
  return localStorage.getItem('userEmail') || '';
}

function getUserData(key) {
  const email = getUserEmail();
  if (!email) return null;
  const userData = JSON.parse(localStorage.getItem(`userData_${email}`) || '{}');
  return userData[key] || null;
}

function setUserData(key, value) {
  const email = getUserEmail();
  if (!email) return;
  const userData = JSON.parse(localStorage.getItem(`userData_${email}`) || '{}');
  userData[key] = value;
  localStorage.setItem(`userData_${email}`, JSON.stringify(userData));
}

// Favorites System
function toggleFavorite(movieId) {
  const email = getUserEmail();
  if (!email) {
    showNotification('Please sign in to add favorites', 'error');
    return;
  }
  
  let favorites = getUserData('favorites') || [];
  const index = favorites.indexOf(movieId);
  
  if (index > -1) {
    favorites.splice(index, 1);
    showNotification('Removed from favorites', 'info');
  } else {
    favorites.push(movieId);
    showNotification('Added to favorites', 'success');
  }
  
  setUserData('favorites', favorites);
  loadFavorites();
}

function loadFavorites() {
  const favorites = getUserData('favorites') || [];
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    const movieId = btn.dataset.movieId;
    if (favorites.includes(movieId)) {
      btn.classList.add('active');
      btn.innerHTML = '💙';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '🤍';
    }
  });
}

// Filters System
function initializeFilters() {
  const filterBtn = document.getElementById('filterBtn');
  const filterPanel = document.getElementById('filterPanel');
  
  if (filterBtn) {
    filterBtn.addEventListener('click', function() {
      filterPanel.classList.toggle('active');
    });
  }
  
  // Apply filters
  const applyFilters = document.getElementById('applyFilters');
  if (applyFilters) {
    applyFilters.addEventListener('click', function() {
      applyMovieFilters();
    });
  }
  
  // Reset filters
  const resetFilters = document.getElementById('resetFilters');
  if (resetFilters) {
    resetFilters.addEventListener('click', function() {
      resetMovieFilters();
    });
  }
}

function applyMovieFilters() {
  const genre = document.getElementById('filterGenre')?.value;
  const priceRange = document.getElementById('filterPrice')?.value;
  
  document.querySelectorAll('.movie-card').forEach(card => {
    let show = true;
    
    if (genre && genre !== 'all') {
      const cardGenre = card.dataset.genre?.toLowerCase();
      if (!cardGenre?.includes(genre)) {
        show = false;
      }
    }
    
    if (priceRange && priceRange !== 'all') {
      const cardPrice = parseInt(card.dataset.price || '0');
      const [min, max] = priceRange.split('-').map(Number);
      if (cardPrice < min || cardPrice > max) {
        show = false;
      }
    }
    
    card.style.display = show ? '' : 'none';
  });
  
  showNotification('Filters applied', 'success');
}

function resetMovieFilters() {
  document.querySelectorAll('.movie-card').forEach(card => {
    card.style.display = '';
  });
  
  document.getElementById('filterGenre').value = 'all';
  document.getElementById('filterPrice').value = 'all';
  
  showNotification('Filters reset', 'info');
}

// Mobile Menu
function initializeMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMobileMenu = document.getElementById('closeMobileMenu');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.add('active');
    });
  }
  
  if (closeMobileMenu) {
    closeMobileMenu.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
    });
  }
}

// Movie Ratings
function displayMovieRatings() {
  document.querySelectorAll('.movie-rating').forEach(ratingEl => {
    const rating = parseFloat(ratingEl.dataset.rating || '0');
    if (rating === 0) {
      ratingEl.innerHTML = '<span style="color: rgba(255,255,255,0.5);">Coming Soon</span>';
      return;
    }
    
    const stars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    
    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
      if (i < stars) {
        starsHTML += '⭐';
      } else if (i === stars && hasHalf) {
        starsHTML += '⭐';
      } else {
        starsHTML += '☆';
      }
    }
    
    ratingEl.innerHTML = starsHTML + ` <span>${rating}</span>`;
  });
}

// Make displayMovieRatings available globally
window.app = window.app || {};
window.app.displayMovieRatings = displayMovieRatings;

// Promo Code System
function applyPromoCode() {
  const codeInput = document.getElementById('promoCode');
  const code = codeInput?.value.trim().toUpperCase();
  
  if (!code) {
    showNotification('Please enter a promo code', 'error');
    return;
  }
  
  const promo = promoCodes[code];
  if (!promo) {
    showNotification('Invalid promo code', 'error');
    return;
  }
  
  // Store applied promo
  localStorage.setItem('appliedPromo', JSON.stringify({ code, promo }));
  
  // Update payment summary
  updatePaymentSummary();
  showNotification(`Promo code "${code}" applied!`, 'success');
  
  if (codeInput) {
    codeInput.value = '';
    codeInput.disabled = true;
    document.getElementById('applyPromoBtn').disabled = true;
  }
}

function updatePaymentSummary() {
  const appliedPromo = JSON.parse(localStorage.getItem('appliedPromo') || 'null');
  const baseAmount = parseInt(localStorage.getItem('totalAmount') || '0');
  const convenienceFee = 30;
  let discount = 0;
  
  if (appliedPromo) {
    if (appliedPromo.promo.type === 'percentage') {
      discount = Math.floor((baseAmount * appliedPromo.promo.discount) / 100);
    } else {
      discount = appliedPromo.promo.discount;
    }
  }
  
  const totalAmount = baseAmount + convenienceFee - discount;
  
  // Update display
  const discountEl = document.getElementById('promoDiscount');
  const totalEl = document.getElementById('payTotal');
  
  if (discountEl) {
    if (discount > 0) {
      discountEl.textContent = `-₹${discount}`;
      discountEl.parentElement.style.display = 'flex';
    } else {
      discountEl.parentElement.style.display = 'none';
    }
  }
  
  if (totalEl) {
    totalEl.textContent = `₹${totalAmount}`;
  }
  
  localStorage.setItem('finalAmount', totalAmount.toString());
}

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function checkNotifications() {
  const email = getUserEmail();
  if (!email) return;
  
  const bookings = getUserData('bookings') || [];
  const today = new Date();
  
  bookings.forEach(booking => {
    const bookingDate = new Date(booking.date);
    const daysUntil = Math.ceil((bookingDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntil === 1) {
      showNotification(`Reminder: Your booking for ${booking.movie || booking.title} is tomorrow!`, 'info');
    }
  });
}

// Booking Cancellation
function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) {
    return;
  }
  
  const email = getUserEmail();
  if (!email) {
    showNotification('Please sign in to cancel bookings', 'error');
    return;
  }
  
  let bookings = getUserData('bookings') || [];
  bookings = bookings.map(booking => {
    if (booking.id === bookingId) {
      booking.status = 'cancelled';
      booking.cancelledAt = new Date().toISOString();
    }
    return booking;
  });
  
  setUserData('bookings', bookings);
  showNotification('Booking cancelled successfully', 'success');
  
  // Reload page
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

// Print Ticket
function printTicket(bookingId) {
  const email = getUserEmail();
  if (!email) {
    showNotification('Please sign in', 'error');
    return;
  }
  
  const bookings = getUserData('bookings') || [];
  const booking = bookings.find(b => b.id === bookingId);
  
  if (!booking) {
    showNotification('Booking not found', 'error');
    return;
  }
  
  const isEvent = booking.type === 'event';
  const title = booking.movie || booking.title || 'Event';
  const venueTheater = isEvent ? booking.venue : booking.theater;
  const seatsInfo = isEvent ? '' : `<p><strong>Seats:</strong> ${booking.seats ? booking.seats.join(', ') : 'N/A'}</p>`;
  
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>Ticket - ${booking.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .ticket { border: 2px dashed #000; padding: 20px; max-width: 400px; margin: 0 auto; }
          .header { text-align: center; margin-bottom: 20px; }
          .details { margin: 10px 0; }
          .qr { text-align: center; margin: 20px 0; font-size: 48px; }
        </style>
      </head>
      <body>
        <div class="ticket">
          <div class="header">
            <h2>BMS Ticket</h2>
            <p>Booking ID: ${booking.id}</p>
          </div>
          <div class="details">
            <p><strong>${isEvent ? 'Event' : 'Movie'}:</strong> ${title}</p>
            <p><strong>${isEvent ? 'Venue' : 'Theater'}:</strong> ${venueTheater}</p>
            <p><strong>${isEvent ? 'Time' : 'Showtime'}:</strong> ${booking.time}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            ${seatsInfo}
            <p><strong>Tickets:</strong> ${booking.tickets}</p>
            <p><strong>Amount:</strong> ₹${booking.amount}</p>
          </div>
          <div class="qr">📱</div>
          <p style="text-align: center; font-size: 12px;">Show this ticket ${isEvent ? 'at the venue' : 'at the theater'}</p>
        </div>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
}

// Share Booking
function shareBooking(bookingId) {
  const email = getUserEmail();
  if (!email) {
    showNotification('Please sign in', 'error');
    return;
  }
  
  const bookings = getUserData('bookings') || [];
  const booking = bookings.find(b => b.id === bookingId);
  
  if (!booking) {
    showNotification('Booking not found', 'error');
    return;
  }
  
  const movieTitle = booking.movie || booking.title || 'Event';
  const shareText = booking.type === 'event' 
    ? `Check out my event booking!\n\nEvent: ${movieTitle}\nVenue: ${booking.venue}\nDate: ${booking.date}\nTime: ${booking.time}\nTickets: ${booking.tickets}\n\nBooking ID: ${booking.id}`
    : `Check out my movie booking!\n\nMovie: ${movieTitle}\nTheater: ${booking.theater}\nDate: ${booking.date}\nTime: ${booking.time}\nSeats: ${booking.seats ? booking.seats.join(', ') : 'N/A'}\n\nBooking ID: ${booking.id}`;
  
  if (navigator.share) {
    navigator.share({
      title: 'My Movie Booking',
      text: shareText
    });
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(shareText).then(() => {
      showNotification('Booking details copied to clipboard!', 'success');
    });
  }
}

// Form Validation
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  
  const inputs = form.querySelectorAll('input[required], select[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('error');
      isValid = false;
    } else {
      input.classList.remove('error');
      
      // Email validation
      if (input.type === 'email' && !isValidEmail(input.value)) {
        input.classList.add('error');
        isValid = false;
      }
      
      // Phone validation
      if (input.type === 'tel' && !isValidPhone(input.value)) {
        input.classList.add('error');
        isValid = false;
      }
    }
  });
  
  return isValid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(phone.replace(/\s/g, ''));
}

// Email Notification Simulation
function sendBookingEmail(booking) {
  const emailData = {
    to: booking.email,
    subject: `Booking Confirmed - ${booking.id}`,
    body: `
      Dear Customer,
      
      Your booking has been confirmed!
      
      Booking ID: ${booking.id}
      Movie: ${booking.movie}
      Theater: ${booking.theater}
      Showtime: ${booking.time}
      Date: ${booking.date}
      Seats: ${booking.seats.join(', ')}
      Tickets: ${booking.tickets}
      Amount: ₹${booking.amount}
      
      ${booking.isGift ? `This is a gift ticket for ${booking.giftInfo.recipientName}` : ''}
      
      Thank you for choosing BMS!
    `
  };
  
  // Store email in localStorage (simulation)
  let emails = JSON.parse(localStorage.getItem('sentEmails') || '[]');
  emails.push({
    ...emailData,
    sentAt: new Date().toISOString()
  });
  localStorage.setItem('sentEmails', JSON.stringify(emails));
  
  showNotification(`Booking confirmation sent to ${booking.email}`, 'success');
  
  // If gift ticket, send to recipient too
  if (booking.isGift && booking.giftInfo) {
    const giftEmail = {
      to: booking.giftInfo.recipientEmail,
      subject: `You received a gift ticket! - ${booking.id}`,
      body: `
        Dear ${booking.giftInfo.recipientName},
        
        You have received a gift ticket!
        
        ${booking.giftInfo.message ? `Message: ${booking.giftInfo.message}` : ''}
        
        Movie: ${booking.movie}
        Theater: ${booking.theater}
        Showtime: ${booking.time}
        Date: ${booking.date}
        Seats: ${booking.seats.join(', ')}
        
        Enjoy your movie!
      `,
      sentAt: new Date().toISOString()
    };
    emails.push(giftEmail);
    localStorage.setItem('sentEmails', JSON.stringify(emails));
    showNotification(`Gift ticket notification sent to ${booking.giftInfo.recipientEmail}`, 'success');
  }
}

// Gift Tickets Feature
function createGiftTicket(movieId, recipientName, recipientEmail, message) {
  const gift = {
    id: 'GIFT' + Date.now(),
    movieId: movieId,
    recipientName: recipientName,
    recipientEmail: recipientEmail,
    message: message,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  
  let gifts = JSON.parse(localStorage.getItem('giftTickets') || '[]');
  gifts.push(gift);
  localStorage.setItem('giftTickets', JSON.stringify(gifts));
  
  showNotification('Gift ticket created successfully!', 'success');
}

// Export functions
window.app = {
  toggleFavorite,
  applyPromoCode,
  cancelBooking,
  printTicket,
  shareBooking,
  validateForm,
  showNotification,
  displayMovieRatings,
  sendBookingEmail,
  createGiftTicket,
  moviesDatabase: (window.moviesDatabase || moviesDatabase),
  promoCodes
};

