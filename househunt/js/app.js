const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
    tab.classList.add('tab--active');
    renderListings(currentFilter);
  });
});

let currentFilter = 'all';
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    chip.classList.add('chip--active');
    currentFilter = chip.dataset.filter;
    renderListings(currentFilter);
  });
});

function renderListings(filter) {
  const container = document.getElementById('listings');
  if (!container) return;
  let data = filter === 'all' ? LISTINGS : LISTINGS.filter(l =>
    l.tags.includes(filter) || l.category === filter || (filter === 'tour' && l.hasTour)
  );
  if (!data.length) {
    container.innerHTML = '<p style="color:#999;font-size:14px;padding:20px 0;grid-column:1/-1;">No listings match this filter.</p>';
    return;
  }
  container.innerHTML = data.map(l => `
    <div class="card" onclick="window.location='pages/property.html?id=${l.id}'" role="article">
      <div class="card__img">
        <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="320" height="180" fill="${l.color}"/>
          <rect x="0" y="115" width="320" height="65" fill="${l.bgColor}" opacity="0.55"/>
          <rect x="80" y="42" width="160" height="138" fill="#fff" opacity="0.32"/>
          <polygon points="160,12 240,44 80,44" fill="${l.color}" opacity="0.85"/>
          <rect x="119" y="110" width="42" height="70" fill="${l.color}" opacity="0.65"/>
          <rect x="88" y="74" width="48" height="34" fill="#fff" opacity="0.28"/>
          <rect x="184" y="74" width="48" height="34" fill="#fff" opacity="0.28"/>
          <circle cx="276" cy="30" r="22" fill="#FAC775" opacity="0.28"/>
        </svg>
        <span class="badge badge--${l.type === 'rent' ? 'rent' : 'sale'}">${l.type === 'rent' ? 'For Rent' : 'For Sale'}</span>
        ${l.isNew ? '<span class="badge badge--new" style="left:auto;right:50px;">New</span>' : ''}
        <button class="fav-btn" onclick="toggleFav(event,this)" aria-label="Save to favourites">&#9825;</button>
      </div>
      <div class="card__body">
        <div class="card__price-row">
          <div><span class="card__price">${l.price}</span><span class="card__price-period">${l.period}</span></div>
          <div class="card__rating">&#9733; ${l.rating}</div>
        </div>
        <div class="card__addr">&#128205; ${l.address}</div>
        <div class="card__meta">
          <span class="card__meta-item">&#127963; ${l.beds} BHK</span>
          <span class="card__meta-item">&#128704; ${l.baths} Bath</span>
          <span class="card__meta-item">&#9632; ${l.sqft} sqft</span>
        </div>
      </div>
    </div>`).join('');
}

function toggleFav(e, btn) {
  e.stopPropagation();
  btn.classList.toggle('active');
  btn.innerHTML = btn.classList.contains('active') ? '&#9829;' : '&#9825;';
}

const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const loc = document.getElementById('searchLocation').value.trim();
    const type = document.getElementById('searchType').value;
    if (loc) window.location.href = `pages/${type}.html?q=${encodeURIComponent(loc)}`;
  });
}

renderListings('all');
