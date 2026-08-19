(function() {
  // ─── data ───
  const events = [
    { id: 1, title: "Midnight at the Museum", category: "Art & Culture", date: "28 Aug", time: "8 PM", price: "₹1,200", description: "An immersive after-hours experience with art, music, and mystery.", venue: "City Museum" },
    { id: 2, title: "Sunset Jazz Session", category: "Music", date: "30 Aug", time: "6:30 PM", price: "₹850", description: "Smooth jazz with a view of the city skyline as the sun sets.", venue: "Rooftop Garden" },
    { id: 3, title: "Mindful Morning Yoga", category: "Wellness", date: "1 Sept", time: "7 AM", price: "₹500", description: "Start your day with guided meditation and yoga in the park.", venue: "Central Park" },
    { id: 4, title: "Wine & Dine Under Stars", category: "Food & Drink", date: "5 Sept", time: "8 PM", price: "₹2,500", description: "A curated tasting menu paired with fine wines under the stars.", venue: "Observatory Terrace" },
    { id: 5, title: "Urban Art Walk", category: "Art & Culture", date: "12 Sept", time: "11 AM", price: "Free", description: "Guided tour through the city's most vibrant street art districts.", venue: "Downtown Arts District" },
    { id: 6, title: "Electronic Music Festival", category: "Music", date: "20 Sept", time: "4 PM", price: "₹1,800", description: "A day of electronic beats, installations, and immersive experiences.", venue: "Warehouse 23" }
  ];

  const eventGrid = document.getElementById('eventGrid');
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const dateFilter = document.getElementById('dateFilter');
  const emptyState = document.getElementById('emptyState');
  const bookingEventSelect = document.getElementById('bookingEvent');
  const modal = document.getElementById('eventModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDescription = document.getElementById('modalDescription');
  const modalDetails = document.getElementById('modalDetails');
  const modalPrice = document.getElementById('modalPrice');
  const modalBook = document.getElementById('modalBook');
  const modalClose = document.querySelector('.modal-close');
  const toast = document.getElementById('toast');

  // ─── render events ───
  function renderEvents(filteredEvents) {
    eventGrid.innerHTML = '';
    if (filteredEvents.length === 0) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;
    filteredEvents.forEach(event => {
      const card = document.createElement('div');
      card.className = 'event-card';
      card.innerHTML = `
        <div class="cat">${event.category}</div>
        <h3>${event.title}</h3>
        <div class="meta">
          <span>${event.date} · ${event.time}</span>
          <span>${event.price}</span>
        </div>
      `;
      card.addEventListener('click', () => openModal(event));
      eventGrid.appendChild(card);
    });
  }

  // ─── filter events ───
  function filterEvents() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const date = dateFilter.value;

    let filtered = events.filter(e => {
      const matchSearch = e.title.toLowerCase().includes(search) || 
                          e.venue.toLowerCase().includes(search) ||
                          e.category.toLowerCase().includes(search);
      const matchCategory = category === 'all' || e.category === category;
      let matchDate = true;
      if (date === 'weekend') {
        matchDate = e.date.includes('28') || e.date.includes('30') || e.date.includes('1');
      } else if (date === 'september') {
        matchDate = e.date.includes('Sept') || e.date.includes('1') || e.date.includes('5') || e.date.includes('12') || e.date.includes('20');
      } else if (date === 'october') {
        matchDate = e.date.includes('Oct');
      }
      return matchSearch && matchCategory && matchDate;
    });
    renderEvents(filtered);
    updateBookingOptions(filtered);
  }

  // ─── update booking select ───
  function updateBookingOptions(eventsList) {
    bookingEventSelect.innerHTML = '<option value="">Select an event</option>';
    eventsList.forEach(e => {
      const opt = document.createElement('option');
      opt.value = e.id;
      opt.textContent = `${e.title} - ${e.date}`;
      bookingEventSelect.appendChild(opt);
    });
  }

  // ─── modal ───
  function openModal(event) {
    modalTitle.textContent = event.title;
    modalCategory.textContent = event.category;
    modalDescription.textContent = event.description;
    modalPrice.textContent = event.price;
    modalDetails.innerHTML = `
      <span>📅 ${event.date}</span>
      <span>⏰ ${event.time}</span>
      <span>📍 ${event.venue}</span>
    `;
    modal.classList.add('open');
    modalBook.onclick = () => {
      closeModal();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      bookingEventSelect.value = event.id;
    };
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // ─── toast ───
  function showToast() {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ─── booking form ───
  document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('[name="name"]').value.trim();
    const email = this.querySelector('[name="email"]').value.trim();
    const phone = this.querySelector('[name="phone"]').value.trim();
    const eventId = bookingEventSelect.value;
    const error = document.getElementById('formError');

    if (!name || !email || !phone || !eventId) {
      error.textContent = 'Please fill in all fields and select an event.';
      return;
    }
    if (!this.querySelector('[name="terms"]').checked) {
      error.textContent = 'Please agree to the terms.';
      return;
    }
    error.textContent = '';
    showToast();
    this.reset();
    updateBookingOptions(events);
  });

  // ─── scroll buttons ───
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ─── category cards ───
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      categoryFilter.value = card.dataset.category;
      filterEvents();
      document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ─── init ───
  filterEvents();
  searchInput.addEventListener('input', filterEvents);
  categoryFilter.addEventListener('change', filterEvents);
  dateFilter.addEventListener('change', filterEvents);
})();