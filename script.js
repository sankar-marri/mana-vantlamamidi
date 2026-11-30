/* ============================================================
   MANA VANTLAMAMIDI — Dynamic UI JavaScript
   ============================================================ */

'use strict';

// ============================================================
// LOADER
// ============================================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger hero animations after load
    startTypewriter();
    startCounters();
  }, 2200);
});

// ============================================================
// CUSTOM CURSOR
// ============================================================
const cursor     = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trail
(function animateTrail() {
  trailX += (mouseX - trailX) * 0.14;
  trailY += (mouseY - trailY) * 0.14;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
})();

// Hover effect on interactive elements
document.querySelectorAll('a, button, select, .v-card, .o-card, .h-card, .svc-card, .em-btn').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hovering'); cursorTrail.classList.add('hovering'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hovering'); cursorTrail.classList.remove('hovering'); });
});
document.querySelector('.map-frame-wrap')?.addEventListener('mouseenter', () => {
  cursor.style.opacity = '0'; cursorTrail.style.opacity = '0';
});
document.querySelector('.map-frame-wrap')?.addEventListener('mouseleave', () => {
  cursor.style.opacity = '1'; cursorTrail.style.opacity = '1';
});

// ============================================================
// NAV — scroll behaviour & mobile toggle
// ============================================================
const nav        = document.getElementById('nav');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('btt').classList.toggle('show', window.scrollY > 500);
  highlightNavLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function highlightNavLink() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const links    = document.querySelectorAll('.nav-links a');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 90) current = s.getAttribute('id');
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ============================================================
// HERO CANVAS — animated particles/stars
// ============================================================
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 12000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.6 + 0.1,
      pulse: Math.random() * Math.PI * 2
    });
  }
}
createParticles();
window.addEventListener('resize', createParticles);

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.pulse += 0.025;
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    const alpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fill();
  });

  // Draw connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
      if (dist < 90) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 90) * 0.12})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ============================================================
// HERO BACKGROUND SLIDESHOW
// ============================================================
(function initHeroSlideshow() {
  const slides = document.querySelectorAll('#heroSlides .hero-slide');
  const dots   = document.querySelectorAll('#slideDots .slide-dot');
  const prev   = document.getElementById('prevSlide');
  const next   = document.getElementById('nextSlide');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function resetAutoPlay() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5000);
  }

  prev?.addEventListener('click', () => { showSlide(current - 1); resetAutoPlay(); });
  next?.addEventListener('click', () => { showSlide(current + 1); resetAutoPlay(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showSlide(parseInt(dot.dataset.slide, 10));
      resetAutoPlay();
    });
  });

  resetAutoPlay();
})();

// ============================================================
// TYPEWRITER EFFECT
// ============================================================
function startTypewriter() {
  const el     = document.getElementById('typewriterTelugu');
  const text   = 'మన వంట్లమమిడి';
  let i = 0;
  el.textContent = '';
  const timer = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) {
      clearInterval(timer);
      setTimeout(() => {
        document.getElementById('typeCursor').style.display = 'none';
      }, 1500);
    }
  }, 90);
}

// ============================================================
// COUNTER ANIMATION
// ============================================================
function startCounters() {
  document.querySelectorAll('.count').forEach((el, idx) => {
    const target = parseInt(el.dataset.target);
    const delay  = parseInt(el.closest('.stat-box')?.dataset.delay || 0);
    setTimeout(() => {
      let start = 0;
      const duration = 1600;
      const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
    }, 400 + delay);
  });
}

// ============================================================
// BACK TO TOP
// ============================================================
document.getElementById('btt').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal-card').forEach(el => revealObserver.observe(el));

// ============================================================
// VILLAGE FILTER TABS
// ============================================================
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterVillages();
  });
});

// ============================================================
// VILLAGE SEARCH
// ============================================================
const searchInput  = document.getElementById('villageSearch');
const clearBtn     = document.getElementById('clearSearch');
const noResults    = document.getElementById('noResults');

searchInput.addEventListener('input', filterVillages);
clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  filterVillages();
  searchInput.focus();
});

function filterVillages() {
  const query      = searchInput.value.trim().toLowerCase();
  const activeType = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  const cards      = document.querySelectorAll('#villageGrid .v-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const type    = card.dataset.type;
    const name    = card.dataset.name || '';
    const telText = card.querySelector('.v-name')?.textContent.toLowerCase() || '';
    const enText  = card.querySelector('.v-name-en')?.textContent.toLowerCase() || '';

    const matchType = activeType === 'all' || type === activeType;
    const matchSearch = !query || name.includes(query) || telText.includes(query) || enText.includes(query);

    if (matchType && matchSearch) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  noResults.style.display = visibleCount === 0 ? 'block' : 'none';
}

// ============================================================
// VILLAGE DIRECTORY DATA & INTERACTIVE MAP / WEATHER STUDIO
// ============================================================
const VILLAGE_DATA = {
  vanthalamamidi: { name: 'Vanthalamamidi', tel: 'వంట్లమమిడి', type: 'Revenue Village (GP HQ)', census: '584731', emoji: '🏡', badge: 'HQ', lat: 17.97423, lng: 82.73386, approx: false, desc: 'Census Code: 584731 | Secretariat Code: 10390568 | Mandal: Paderu | District: Alluri Sitharama Raju | PIN: 531024' },
  kummarithumu:   { name: 'Kummarithumu',   tel: 'కుమ్మరితుము', type: 'Revenue Village', census: '584761', emoji: '🏘️', lat: 18.0100,  lng: 82.7300,  approx: true,  desc: 'Census Code: 584761 | Mandal: Paderu | District: Alluri Sitharama Raju | Cluster coordinates' },
  malakapolam:    { name: 'Malakapolam',    tel: 'మలకపొలం',    type: 'Revenue Village', census: '584707', emoji: '🏘️', lat: 18.0074,  lng: 82.7396,  approx: false, desc: 'Census Code: 584707 | Mandal: Paderu | District: Alluri Sitharama Raju' },
  chintada:       { name: 'Chintada',       tel: 'చింతడ',       type: 'Revenue Village', census: '', emoji: '🏡', lat: 17.9977,  lng: 82.7423,  approx: false, desc: 'Mandal: Paderu | District: Alluri Sitharama Raju' },
  chodepalle:     { name: 'Chodepalle',     tel: 'చోడేపల్లి',    type: 'Revenue Village', census: '', emoji: '🏡', lat: 17.9823,  lng: 82.7210,  approx: false, desc: 'Also called Chodapalli | Mandal: Paderu | District: Alluri Sitharama Raju' },
  ganjigedda:     { name: 'Ganjigedda',     tel: 'గంజిగెడ్డ',    type: 'Revenue Village', census: '', emoji: '🏡', lat: 17.9685,  lng: 82.7460,  approx: true,  desc: 'Mandal: Paderu | District: Alluri Sitharama Raju | Approx. village cluster pin' },
  kandulapalem:   { name: 'Kandulapalem',   tel: 'కందులపాలెం',   type: 'Revenue Village', census: '', emoji: '🏡', lat: 17.98564, lng: 82.77158, approx: false, desc: 'Mandal: Paderu | District: Alluri Sitharama Raju' },
  vanajaparthi:   { name: 'Vanajaparthi',   tel: 'వనజపర్తి',    type: 'Revenue Village', census: '', emoji: '🏡', lat: 17.9640,  lng: 82.7260,  approx: true,  desc: 'Also called Vanjaparthi | Mandal: Paderu | District: Alluri Sitharama Raju | Approx. cluster pin' },
  chantada:       { name: 'Chantada',       tel: 'చంతడ',       type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9935, lng: 82.7365, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  joduru:         { name: 'Joduru',         tel: 'జోడురు',      type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9790, lng: 82.7485, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  kothapolam:     { name: 'Kothapolam',     tel: 'కొత్తపొలం',   type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 18.0030, lng: 82.7445, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  mittalapadu:    { name: 'Mittalapadu',    tel: 'మిట్టలపాడు',  type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9675, lng: 82.7195, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  nandigaruvu:    { name: 'Nandigaruvu',    tel: 'నందిగరువు',   type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9921, lng: 82.7411, approx: false, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation' },
  obarthi:        { name: 'Obarthi',        tel: 'ఒబర్తి',     type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9775, lng: 82.7145, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  ontipaka:       { name: 'Ontipaka',       tel: 'ఒంటిపాక',    type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9705, lng: 82.7250, approx: true, desc: 'Also known as Vantipaka | Grouped under Vanthalamamidi GP | Approx. cluster pin' },
  onuru:          { name: 'Onuru',          tel: 'ఒనురు',      type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 18.002272, lng: 82.702897, approx: false, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation' },
  poolabanda:     { name: 'Poolabanda',     tel: 'పూలబండ',     type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9845, lng: 82.7540, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  thotagunnalu:   { name: 'Thotagunnalu',   tel: 'తోటగున్నాలు', type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9615, lng: 82.7390, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  bandalu:        { name: 'Bandalu',        tel: 'బండాలు',     type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 17.9788, lng: 82.7615, approx: true, desc: 'Grouped under Vanthalamamidi GP | Tribal habitation | Approx. cluster pin' },
  modapalle:      { name: 'Modapalle',      tel: 'మోదపల్లి',   type: 'Non-Revenue Hamlet', census: '', emoji: '🛖', lat: 18.0139, lng: 82.7600, approx: false, desc: 'Grouped under Vanthalamamidi Sachivalayam | Tribal habitation' }
};

const DEFAULT_ORIGIN = { lat: 18.0833, lng: 82.6670, label: 'Paderu Mandal HQ', isGPS: false };

const mapState = {
  map: null,
  baseLayers: {},
  activeBase: 'street',
  trafficLayer: null,
  radarLayer: null,
  trafficOn: false,
  radarOn: false,
  windyOn: false,
  markers: {},
  originMarker: null,
  destMarker: null,
  routeLine: null,
  origin: { ...DEFAULT_ORIGIN },
  selectedKey: 'vanthalamamidi',
  travelMode: 'driving',
  pickingStart: false,
  gpsAttempted: false
};

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = d => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDuration(seconds) {
  const mins = Math.max(1, Math.round(seconds / 60));
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

function degToCardinal(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(((deg % 360) / 22.5)) % 16];
}

function wmoToWeather(code, isDay = 1) {
  if (code === 0) return { icon: isDay ? '☀️' : '🌙', label: 'Clear Sky' };
  if (code <= 2)  return { icon: isDay ? '⛅' : '☁️', label: 'Partly Cloudy' };
  if (code === 3) return { icon: '☁️', label: 'Overcast' };
  if (code === 45 || code === 48) return { icon: '🌫️', label: 'Mountain Mist / Fog' };
  if (code >= 51 && code <= 57) return { icon: '🌦️', label: 'Light Drizzle' };
  if (code >= 61 && code <= 67) return { icon: '🌧️', label: 'Rainy' };
  if (code >= 80 && code <= 82) return { icon: '🌦️', label: 'Rain Showers' };
  if (code >= 95) return { icon: '⛈️', label: 'Thunderstorm' };
  return { icon: '🌤️', label: 'Mild Hill Weather' };
}

function getWindQuality(kmh) {
  if (kmh < 6)  return { text: 'Calm', cls: '' };
  if (kmh < 16) return { text: 'Pleasant Breeze', cls: '' };
  if (kmh < 28) return { text: 'Fresh Breeze', cls: '' };
  if (kmh < 45) return { text: 'Windy', cls: 'warn' };
  return { text: 'Strong Gusts', cls: 'bad' };
}

function getAqiRating(aqi) {
  if (aqi == null) return { text: 'N/A', cls: '' };
  if (aqi <= 50)   return { text: 'Good · Fresh Air', cls: '' };
  if (aqi <= 100)  return { text: 'Moderate', cls: 'warn' };
  if (aqi <= 150)  return { text: 'Sensitive', cls: 'warn' };
  return { text: 'Unhealthy', cls: 'bad' };
}

function initVillageMapStudio() {
  const mapEl = document.getElementById('villageMap');
  const selectEl = document.getElementById('mapVillageSelect');
  if (!mapEl || !selectEl) return;

  // Populate selector dropdown
  Object.entries(VILLAGE_DATA).forEach(([key, v]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${v.emoji} ${v.name} (${v.tel})`;
    selectEl.appendChild(opt);
  });

  // Bind Village Cards click -> Select on Map & Weather HUD
  document.querySelectorAll('#villageGrid .v-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.name;
      if (VILLAGE_DATA[key]) {
        selectVillage(key, true);
        if (!mapState.gpsAttempted && !mapState.origin.isGPS) {
          requestUserLocation(true);
        }
      }
    });
  });

  selectEl.addEventListener('change', e => selectVillage(e.target.value, false));

  // Details button opens census info modal
  document.getElementById('btnVillageDetails')?.addEventListener('click', () => {
    const v = VILLAGE_DATA[mapState.selectedKey];
    if (v) openVillageModal(v.name, v.type, v.desc, v.emoji, v.badge);
  });

  // Refresh weather button
  document.getElementById('btnRefreshWeather')?.addEventListener('click', () => {
    const v = VILLAGE_DATA[mapState.selectedKey];
    if (v) {
      fetchLiveWeatherAndAir(v);
      showToast('🔄 Refreshing live weather & AQI…');
    }
  });

  // GPS button
  document.getElementById('btnUseGPS')?.addEventListener('click', () => requestUserLocation(false));

  // Pick Start on Map toggle
  const pickBtn = document.getElementById('btnPickStart');
  const pickHint = document.getElementById('pickHint');
  pickBtn?.addEventListener('click', () => {
    mapState.pickingStart = !mapState.pickingStart;
    pickBtn.classList.toggle('active', mapState.pickingStart);
    if (pickHint) pickHint.style.display = mapState.pickingStart ? 'block' : 'none';
    if (mapState.pickingStart) showToast('👆 Click anywhere on the map to set your starting point');
  });

  // Travel Mode switch
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mapState.travelMode = btn.dataset.mode;
      updateRoute();
    });
  });

  // Initialize Leaflet if library loaded
  if (typeof L === 'undefined') {
    document.getElementById('routeMetricsText').textContent = 'Map tiles require internet connection';
    selectVillage('vanthalamamidi', false);
    return;
  }

  const map = L.map('villageMap', { zoomControl: true }).setView([17.985, 82.735], 12);
  mapState.map = map;

  // Google Maps layers + OSM fallback
  const createGoogleLayer = (lyrs, fallbackUrl, fallbackAttr) => {
    const layer = L.tileLayer(`https://mt{s}.google.com/vt/lyrs=${lyrs}&x={x}&y={y}&z={z}`, {
      subdomains: ['0', '1', '2', '3'],
      maxZoom: 20,
      attribution: 'Map data © Google'
    });
    let switchedFallback = false;
    layer.on('tileerror', () => {
      if (!switchedFallback && fallbackUrl) {
        switchedFallback = true;
        layer.setUrl(fallbackUrl);
      }
    });
    return layer;
  };

  mapState.baseLayers = {
    street:    createGoogleLayer('m', 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
    satellite: createGoogleLayer('y', 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'),
    terrain:   createGoogleLayer('p', 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
  };
  mapState.baseLayers.street.addTo(map);

  // Google Live Traffic Overlay
  mapState.trafficLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=h,traffic&x={x}&y={y}&z={z}', {
    subdomains: ['0', '1', '2', '3'],
    maxZoom: 20,
    opacity: 0.85
  });

  // Base layer switcher buttons
  document.querySelectorAll('.layer-btn[data-layer]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.layer;
      if (!mapState.baseLayers[target]) return;
      // Turn off Windy view when clicking a standard map view
      setWindyMode(false);
      Object.values(mapState.baseLayers).forEach(l => map.removeLayer(l));
      mapState.baseLayers[target].addTo(map);
      mapState.activeBase = target;
      document.querySelectorAll('.layer-btn[data-layer]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Traffic layer toggle
  document.getElementById('btnTrafficLayer')?.addEventListener('click', function () {
    setWindyMode(false);
    mapState.trafficOn = !mapState.trafficOn;
    this.classList.toggle('active', mapState.trafficOn);
    if (mapState.trafficOn) {
      mapState.trafficLayer.addTo(map);
      showToast('🚦 Live Traffic layer enabled');
    } else {
      map.removeLayer(mapState.trafficLayer);
    }
  });

  // Live RainViewer Radar overlay toggle
  document.getElementById('btnRadarLayer')?.addEventListener('click', async function () {
    setWindyMode(false);
    mapState.radarOn = !mapState.radarOn;
    this.classList.toggle('active', mapState.radarOn);
    if (mapState.radarOn) {
      try {
        const res = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        const data = await res.json();
        const latest = data?.radar?.past?.slice(-1)[0];
        if (latest?.path) {
          if (mapState.radarLayer) map.removeLayer(mapState.radarLayer);
          mapState.radarLayer = L.tileLayer(`${data.host}${latest.path}/256/{z}/{x}/{y}/2/1_1.png`, {
            opacity: 0.65,
            zIndex: 350,
            attribution: 'RainViewer Live Radar'
          }).addTo(map);
          showToast('🌧️ Live precipitation radar enabled');
        }
      } catch {
        mapState.radarOn = false;
        this.classList.remove('active');
        showToast('⚠️ Could not load live rain radar');
      }
    } else if (mapState.radarLayer) {
      map.removeLayer(mapState.radarLayer);
    }
  });

  // Windy Live Animated Wind Streamlines toggle
  document.getElementById('btnWindyToggle')?.addEventListener('click', () => {
    setWindyMode(!mapState.windyOn);
  });

  // Plot all 20 villages
  Object.entries(VILLAGE_DATA).forEach(([key, v]) => {
    const isRev = v.type.toLowerCase().includes('revenue');
    const marker = L.circleMarker([v.lat, v.lng], {
      radius: v.badge ? 9 : (isRev ? 7 : 6),
      color: '#ffffff',
      weight: 2,
      fillColor: isRev ? '#16a34a' : '#eab308',
      fillOpacity: 0.92
    }).addTo(map);

    marker.bindTooltip(`${v.emoji} ${v.name}`, { direction: 'top', offset: [0, -6] });
    marker.on('click', () => {
      if (!mapState.pickingStart) {
        selectVillage(key, false);
      }
    });
    mapState.markers[key] = marker;
  });

  // Map click handler for Pick Start mode
  map.on('click', e => {
    if (!mapState.pickingStart) return;
    mapState.pickingStart = false;
    document.getElementById('btnPickStart')?.classList.remove('active');
    if (pickHint) pickHint.style.display = 'none';
    setOrigin(e.latlng.lat, e.latlng.lng, 'Custom Map Start', false);
    showToast('📌 Starting location updated!');
  });

  // Auto-use GPS silently if permission was already granted
  if (navigator.permissions?.query) {
    navigator.permissions.query({ name: 'geolocation' }).then(perm => {
      if (perm.state === 'granted') requestUserLocation(true);
    }).catch(() => {});
  }

  // Select HQ initially
  selectVillage('vanthalamamidi', false);
}

function setWindyMode(enabled) {
  mapState.windyOn = enabled;
  const wrap = document.getElementById('windyEmbedWrap');
  const iframe = document.getElementById('windyIframe');
  const btn = document.getElementById('btnWindyToggle');
  btn?.classList.toggle('active', enabled);
  if (!wrap || !iframe) return;

  if (enabled) {
    const v = VILLAGE_DATA[mapState.selectedKey] || VILLAGE_DATA.vanthalamamidi;
    iframe.src = `https://embed.windy.com/embed2.html?lat=${v.lat}&lon=${v.lng}&detailLat=${v.lat}&detailLon=${v.lng}&zoom=11&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=true&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1`;
    wrap.style.display = 'block';
    showToast('💨 Live Windy map enabled');
  } else {
    wrap.style.display = 'none';
  }
}

function setOrigin(lat, lng, label, isGPS) {
  mapState.origin = { lat, lng, label, isGPS };
  if (mapState.map && typeof L !== 'undefined') {
    if (mapState.originMarker) mapState.map.removeLayer(mapState.originMarker);
    const youIcon = L.divIcon({
      className: '',
      html: '<div class="custom-pin-dot pin-you" style="width:16px;height:16px;"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
    mapState.originMarker = L.marker([lat, lng], { icon: youIcon, zIndexOffset: 900 })
      .addTo(mapState.map)
      .bindPopup(`<b>🔵 ${label}</b><br><small>${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E</small>`);
  }
  updateRoute();
}

function requestUserLocation(silent) {
  mapState.gpsAttempted = true;
  if (!navigator.geolocation) {
    if (!silent) showToast('⚠️ Geolocation is not supported by your browser');
    setOrigin(DEFAULT_ORIGIN.lat, DEFAULT_ORIGIN.lng, DEFAULT_ORIGIN.label, false);
    return;
  }
  if (!silent) showToast('🛰️ Detecting your live GPS location…');
  navigator.geolocation.getCurrentPosition(
    pos => {
      setOrigin(pos.coords.latitude, pos.coords.longitude, 'Your GPS Location', true);
      if (!silent) showToast('🧭 Live GPS location set!');
    },
    () => {
      if (!silent) showToast('ℹ️ GPS unavailable — using Paderu HQ (or click Pick Start)');
      if (!mapState.originMarker) {
        setOrigin(DEFAULT_ORIGIN.lat, DEFAULT_ORIGIN.lng, DEFAULT_ORIGIN.label, false);
      }
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

function selectVillage(key, shouldScroll) {
  const v = VILLAGE_DATA[key];
  if (!v) return;
  mapState.selectedKey = key;

  // Highlight selected card & sync dropdown
  document.querySelectorAll('#villageGrid .v-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.name === key);
  });
  const sel = document.getElementById('mapVillageSelect');
  if (sel) sel.value = key;

  // Update Studio Header
  document.getElementById('destTitle').textContent = `${v.tel} · ${v.name}`;
  document.getElementById('destCoordTag').textContent =
    `${v.lat.toFixed(4)}° N, ${v.lng.toFixed(4)}° E${v.approx ? ' (Approx.)' : ''}`;
  document.getElementById('whVillageName').textContent = `${v.name} (${v.tel})`;

  // Place/Move pulsing destination marker
  if (mapState.map && typeof L !== 'undefined') {
    if (mapState.destMarker) mapState.map.removeLayer(mapState.destMarker);
    const destIcon = L.divIcon({
      className: '',
      html: '<div class="custom-pin-dot pin-dest" style="width:20px;height:20px;"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
    mapState.destMarker = L.marker([v.lat, v.lng], { icon: destIcon, zIndexOffset: 1000 })
      .addTo(mapState.map)
      .bindPopup(
        `<div style="font-family:Poppins,sans-serif;min-width:170px;">
          <b style="font-size:14px;">${v.emoji} ${v.name}</b><br>
          <span style="color:#1a6b3c;font-weight:600;">${v.tel}</span><br>
          <small style="color:#555;">${v.type}${v.approx ? ' · Approx. cluster pin' : ''}</small>
        </div>`
      )
      .openPopup();

    if (!mapState.originMarker) {
      setOrigin(mapState.origin.lat, mapState.origin.lng, mapState.origin.label, mapState.origin.isGPS);
    } else {
      updateRoute();
    }
  } else {
    updateExternalMapLinks(v);
  }

  if (mapState.windyOn) setWindyMode(true);
  fetchLiveWeatherAndAir(v);

  if (shouldScroll) {
    document.getElementById('villageMapStudio')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function updateExternalMapLinks(v) {
  const o = mapState.origin;
  const gMode = mapState.travelMode === 'walking' ? 'walking' : 'driving';
  const dirUrl = o.isGPS || mapState.originMarker
    ? `https://www.google.com/maps/dir/?api=1&origin=${o.lat},${o.lng}&destination=${v.lat},${v.lng}&travelmode=${gMode}`
    : `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}&travelmode=${gMode}`;
  const svUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${v.lat},${v.lng}`;
  const gBtn = document.getElementById('btnGoogleMaps');
  const sBtn = document.getElementById('btnStreetView');
  if (gBtn) gBtn.href = dirUrl;
  if (sBtn) sBtn.href = svUrl;
}

async function updateRoute() {
  const v = VILLAGE_DATA[mapState.selectedKey];
  if (!v) return;
  updateExternalMapLinks(v);

  const o = mapState.origin;
  document.getElementById('routeOriginText').textContent = `Start: ${o.label}`;
  const metricsEl = document.getElementById('routeMetricsText');
  metricsEl.textContent = 'Calculating route…';

  if (mapState.routeLine && mapState.map) {
    mapState.map.removeLayer(mapState.routeLine);
    mapState.routeLine = null;
  }

  const profile = mapState.travelMode === 'walking' ? 'foot' : 'driving';
  try {
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/${profile}/${o.lng},${o.lat};${v.lng},${v.lat}?overview=full&geometries=geojson`
    );
    const data = await res.json();
    const route = data?.routes?.[0];
    if (route && mapState.map && typeof L !== 'undefined') {
      const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      mapState.routeLine = L.polyline(coords, {
        color: mapState.travelMode === 'walking' ? '#059669' : '#2563eb',
        weight: 5,
        opacity: 0.88
      }).addTo(mapState.map);

      mapState.map.fitBounds(mapState.routeLine.getBounds(), { padding: [45, 45], maxZoom: 14 });
      const km = (route.distance / 1000).toFixed(1);
      const speedEta = mapState.travelMode === 'walking'
        ? formatDuration((route.distance / 1000 / 4.2) * 3600)
        : formatDuration(route.duration);
      metricsEl.textContent = `${v.name}: ${km} km · ~${speedEta} (${mapState.travelMode === 'walking' ? 'Walk' : 'Road'})`;
      return;
    }
  } catch {
    // Fall back to direct hill distance below
  }

  // Fallback direct geodesic line if OSRM cannot snap interior mountain trail
  const directKm = haversineKm(o.lat, o.lng, v.lat, v.lng);
  const estHours = directKm / (mapState.travelMode === 'walking' ? 3.5 : 22);
  metricsEl.textContent = `${v.name}: ~${directKm.toFixed(1)} km direct · ~${formatDuration(estHours * 3600)}`;

  if (mapState.map && typeof L !== 'undefined') {
    mapState.routeLine = L.polyline([[o.lat, o.lng], [v.lat, v.lng]], {
      color: '#2563eb',
      weight: 4,
      dashArray: '8 8',
      opacity: 0.85
    }).addTo(mapState.map);
    mapState.map.fitBounds(mapState.routeLine.getBounds(), { padding: [45, 45], maxZoom: 14 });
  }
}

async function fetchLiveWeatherAndAir(v) {
  const updatedEl = document.getElementById('whUpdated');
  if (updatedEl) updatedEl.textContent = 'Updating live weather & AQI…';

  try {
    const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${v.lat}&longitude=${v.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&hourly=temperature_2m,weather_code,precipitation_probability,visibility,uv_index&daily=sunrise,sunset&forecast_days=2&timezone=Asia%2FKolkata`;
    const aUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${v.lat}&longitude=${v.lng}&current=european_aqi,us_aqi,pm10,pm2_5,ozone&timezone=Asia%2FKolkata`;

    const [wRes, aRes] = await Promise.all([fetch(wUrl), fetch(aUrl)]);
    const wData = await wRes.json();
    const aData = await aRes.json().catch(() => null);

    const cur = wData?.current;
    if (!cur) throw new Error('No weather payload');

    const wInfo = wmoToWeather(cur.weather_code, cur.is_day);
    document.getElementById('whIcon').textContent = wInfo.icon;
    document.getElementById('whTemp').textContent = Math.round(cur.temperature_2m);
    document.getElementById('whCond').textContent = wInfo.label;
    document.getElementById('whFeels').textContent = `${Math.round(cur.apparent_temperature)}°C`;
    document.getElementById('whElev').textContent = `${Math.round(wData.elevation || 900)} m`;

    const sunrise = wData?.daily?.sunrise?.[0]?.split('T')[1] || '--:--';
    document.getElementById('whSun').textContent = sunrise;

    // Wind Speed, Direction & Quality
    const windSpd = Math.round(cur.wind_speed_10m);
    const windGst = Math.round(cur.wind_gusts_10m ?? cur.wind_speed_10m);
    const windDeg = Math.round(cur.wind_direction_10m);
    const wQual   = getWindQuality(windSpd);

    document.getElementById('whWindSpeed').textContent = `${windSpd} km/h`;
    document.getElementById('whWindGusts').textContent = `${windGst} km/h`;
    document.getElementById('whWindDir').textContent   = `From ${degToCardinal(windDeg)} (${windDeg}°)`;
    const arrowEl = document.getElementById('windArrow');
    if (arrowEl) arrowEl.style.transform = `rotate(${(windDeg + 90) % 360}deg)`;

    const wBadge = document.getElementById('windQualityBadge');
    if (wBadge) {
      wBadge.textContent = wQual.text;
      wBadge.className = `wh-badge ${wQual.cls}`;
    }

    // Atmosphere metrics (find current hourly index)
    const nowIsoPrefix = cur.time ? cur.time.slice(0, 13) : '';
    const times = wData?.hourly?.time || [];
    let idx = times.findIndex(t => t.startsWith(nowIsoPrefix));
    if (idx < 0) idx = 0;

    const visMeters = wData?.hourly?.visibility?.[idx];
    const uvVal     = wData?.hourly?.uv_index?.[idx];

    document.getElementById('whHumidity').textContent = `${Math.round(cur.relative_humidity_2m)}%`;
    document.getElementById('whRain').textContent     = `${cur.precipitation ?? 0} mm`;
    document.getElementById('whClouds').textContent   = `${Math.round(cur.cloud_cover)}%`;
    document.getElementById('whVis').textContent      = visMeters != null ? `${(visMeters / 1000).toFixed(1)} km` : '--';
    document.getElementById('whUv').textContent       = uvVal != null ? uvVal.toFixed(1) : '--';
    document.getElementById('whPressure').textContent = `${Math.round(cur.surface_pressure)} hPa`;

    // Hourly Strip (next 6 hours)
    const hourlyEl = document.getElementById('whHourly');
    if (hourlyEl) {
      hourlyEl.innerHTML = '';
      for (let h = idx + 1; h <= idx + 6 && h < times.length; h++) {
        const hh = times[h].split('T')[1].slice(0, 5);
        const hrNum = parseInt(hh.slice(0, 2), 10);
        const hInfo = wmoToWeather(wData.hourly.weather_code[h], hrNum >= 6 && hrNum < 18 ? 1 : 0);
        const pop   = wData.hourly.precipitation_probability?.[h] ?? 0;
        const item  = document.createElement('div');
        item.className = 'wh-hr-item';
        item.innerHTML = `<span>${hh}</span><span class="hr-ico">${hInfo.icon}</span><span class="hr-tmp">${Math.round(wData.hourly.temperature_2m[h])}°</span><span class="hr-pop">💧${pop}%</span>`;
        hourlyEl.appendChild(item);
      }
    }

    // Air Quality (AQI)
    const aq = aData?.current;
    const aqiVal = aq?.us_aqi;
    const aqiRate = getAqiRating(aqiVal);
    document.getElementById('whUsAqi').textContent = aqiVal != null ? aqiVal : '--';
    document.getElementById('whPm25').textContent  = aq?.pm2_5 != null ? `${aq.pm2_5.toFixed(1)} µg` : '--';
    document.getElementById('whPm10').textContent  = aq?.pm10 != null ? `${aq.pm10.toFixed(1)} µg` : '--';
    document.getElementById('whO3').textContent    = aq?.ozone != null ? `${Math.round(aq.ozone)} µg` : '--';

    const aBadge = document.getElementById('aqiBadge');
    if (aBadge) {
      aBadge.textContent = aqiRate.text;
      aBadge.className = `wh-badge ${aqiRate.cls}`;
    }

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (updatedEl) updatedEl.textContent = `Live Open-Meteo data · Updated ${nowTime}`;
  } catch {
    if (updatedEl) updatedEl.textContent = '⚠️ Live weather unavailable offline — check internet connection';
  }
}

initVillageMapStudio();

// ============================================================
// VANTHALAMAMIDI (10390568) SACHIVALAYAM CITIZEN DIRECTORY
// ============================================================
const SACHIVALAYAM_OFFICERS = [
  { emoji: '🗺️', role: 'Village Revenue Officer (VRO)', name: 'Putu Satyanarayana', id: '10390568VRO', phone: '******9761', verified: true, services: 'Land records (1-B / Adangal), Caste, Income & Residence certificates, passbook verification' },
  { emoji: '💻', role: 'Panchayat Secretary Gr-IV / Digital Asst. (PDA)', name: 'Bonangi Madhavilatha', id: '10390568PDA', phone: '******1898', verified: true, services: 'Online applications, Meeseva / GSWS e-certificates, birth/death registration & citizen receipts' },
  { emoji: '🎓', role: 'Welfare & Education Assistant (WEA)', name: 'Kimudu Poojitha', id: '10390568WEA', phone: '******0478', verified: true, services: 'Pensions, ration / rice cards, student scholarships & tribal welfare schemes' },
  { emoji: '📋', role: 'Panchayat Secretary (PS)', name: 'Check at Sachivalayam Desk', id: '10390568PS', phone: 'In-office / GSWS', verified: false, services: 'Gram Panchayat administration, house tax, sanitation, streetlights, Gram Sabha & GP funds' },
  { emoji: '📐', role: 'Village Surveyor (VS)', name: 'Check at Sachivalayam Desk', id: '10390568VS', phone: 'In-office / GSWS', verified: false, services: 'Land boundary surveys, FMB copy, subdivision & land resurvey verification' },
  { emoji: '🌾', role: 'Village Agriculture / Horticulture Asst.', name: 'Check at Sachivalayam / RBK', id: '10390568VAA', phone: 'In-office / GSWS', verified: false, services: 'e-Crop registration, crop insurance, soil testing, seeds & farmer input subsidies' },
  { emoji: '🐄', role: 'Animal Husbandry Assistant', name: 'Check at Sachivalayam / RBK', id: '10390568AHA', phone: 'In-office / GSWS', verified: false, services: 'Livestock vaccination, veterinary first aid, dairy & goat/sheep scheme support' },
  { emoji: '🏗️', role: 'Village Engineering Assistant', name: 'Check at Sachivalayam Desk', id: '10390568EA', phone: 'In-office / GSWS', verified: false, services: 'Drinking water pipelines, CC roads, drainage, housing layout & rural works' },
  { emoji: '⚡', role: 'Energy Assistant (Lineman)', name: 'Check at Sachivalayam / APEPDCL', id: '10390568ENA', phone: 'In-office / 1912', verified: false, services: 'New electricity connections, meter issues, transformer/line faults & power grievances' },
  { emoji: '🏥', role: 'ANM / Village Health Secretary', name: 'Check at Sub-Center / Sachivalayam', id: '10390568ANM', phone: 'In-office / 104', verified: false, services: 'Immunization, maternal & newborn care, health camps & Aarogyasri support' },
  { emoji: '👮‍♀️', role: 'Mahila Police & Women Protection', name: 'Check at Sachivalayam Desk', id: '10390568MP', phone: 'In-office / 181', verified: false, services: 'Women & child safety, Disha/Abhaya helpline support & local grievance coordination' }
];

const SACHIVALAYAM_VOLUNTEERS = [
  { cluster: 3,  name: 'Korra Balanna',              phone: '******7763' },
  { cluster: 4,  name: 'Solama Rajeswari',           phone: '******2167' },
  { cluster: 5,  name: 'Marri Sadanandarao',         phone: '******2530' },
  { cluster: 6,  name: 'Kirsani Rajya Laxmi',        phone: '******7499' },
  { cluster: 7,  name: 'Putu Baburao',               phone: '******1955' },
  { cluster: 8,  name: 'Janapareddi Sri Harsha',     phone: '******9268' },
  { cluster: 9,  name: 'Boyina Sivakumari',          phone: '******6074' },
  { cluster: 10, name: 'Chintada Vijayabhaskar Naidu', phone: '******9121' },
  { cluster: 11, name: 'Pangi Arjunarao',            phone: '******4734' },
  { cluster: 12, name: 'Locheli Ravindra Naidu',     phone: '******7762' },
  { cluster: 13, name: 'Vanthala Venkata Rao',       phone: '******9475' },
  { cluster: 14, name: 'Kondapalli Ramesh',          phone: '******7383' },
  { cluster: 15, name: 'Karugonda Sumitra',          phone: '******3805' },
  { cluster: 16, name: 'Dippala Raj Kumar',          phone: '******7782' },
  { cluster: 17, name: 'Vanthala Somulamma',         phone: '******6081' },
  { cluster: 18, name: 'Paliki Vijaya Laxmi',        phone: '******5375' },
  { cluster: 19, name: 'Korra Suryanarayana',        phone: '******0439' },
  { cluster: 20, name: 'Korra Ramalakshmi',          phone: '******4391' },
  { cluster: 21, name: 'Pangi Sannibabu',            phone: '******9117' }
];

const CITIZEN_SERVICE_GUIDE = [
  { title: '📜 Caste, Income & Residence Certificate', who: 'Meet: Bonangi Madhavilatha (PDA) & Putu Satyanarayana (VRO)', docs: 'Bring Aadhaar Card, Ration/Rice Card, Passport Photo, School Study Certificate (for Caste), and Application Form.' },
  { title: '🏠 Land Passbook, Mutation (1-B) & Survey', who: 'Meet: Putu Satyanarayana (VRO) & Village Surveyor', docs: 'Bring Registered Sale Deed / Patta, Old Pattadar Passbook, Aadhaar Card, and Encumbrance/Tax receipt.' },
  { title: '💰 Pensions & Student Welfare Schemes', who: 'Meet: Kimudu Poojitha (WEA)', docs: 'Bring Aadhaar Card, Bank Passbook, Ration Card, Age/Disability/Widow Certificate (as applicable).' },
  { title: '🍚 New Ration / Rice Card & e-KYC', who: 'Meet: Kimudu Poojitha (WEA) & Bonangi Madhavilatha (PDA)', docs: 'Bring Aadhaar Cards of all family members, Marriage/Birth Certificate for additions, and mobile for OTP.' },
  { title: '🛠️ MGNREGA Job Card & Work Muster', who: 'Meet: MGNREGA Field Assistant & Panchayat Secretary', docs: 'Bring Family Aadhaar Cards, Bank/Post Office Passbook, and 2 Passport Photos.' },
  { title: '💧 Drinking Water, Streetlights & Sanitation', who: 'Meet: Panchayat Secretary & Engineering Assistant', docs: 'Submit complaint with Ward/Hamlet name & Cluster number at Sachivalayam desk or Spandana/PGRS.' }
];

function initSachivalayamDirectory() {
  const offGrid = document.getElementById('sachiOfficersGrid');
  const volGrid = document.getElementById('sachiVolunteersGrid');
  const guideGrid = document.getElementById('sachiGuideGrid');
  const searchEl = document.getElementById('sachiSearch');
  if (!offGrid || !volGrid || !guideGrid) return;

  function renderDirectory(filter = '') {
    const q = filter.trim().toLowerCase();

    const filteredOff = SACHIVALAYAM_OFFICERS.filter(o =>
      !q || `${o.role} ${o.name} ${o.id} ${o.services}`.toLowerCase().includes(q)
    );
    offGrid.innerHTML = filteredOff.length ? filteredOff.map(o => `
      <div class="sachi-officer-card ${o.verified ? 'verified' : ''}">
        <div class="so-top">
          <span class="so-role">${o.emoji} ${o.role}</span>
          <span class="so-badge ${o.verified ? '' : 'pending'}">${o.verified ? '✓ Posted' : 'Desk Role'}</span>
        </div>
        <div class="so-name">${o.name}</div>
        <div class="so-meta">ID: ${o.id} · Phone: ${o.phone}</div>
        <div class="so-services">${o.services}</div>
      </div>
    `).join('') : '<p class="so-services">No matching officers found.</p>';

    const filteredVol = SACHIVALAYAM_VOLUNTEERS.filter(v =>
      !q || `cluster ${v.cluster} ${v.name} ${v.phone}`.toLowerCase().includes(q)
    );
    volGrid.innerHTML = filteredVol.length ? filteredVol.map(v => `
      <div class="sv-card">
        <span class="sv-cluster">Cluster ${v.cluster}</span>
        <div class="sv-name">${v.name}</div>
        <div class="sv-phone">📞 ${v.phone}</div>
      </div>
    `).join('') : '<p class="so-services">No matching volunteers found.</p>';

    const filteredGuide = CITIZEN_SERVICE_GUIDE.filter(g =>
      !q || `${g.title} ${g.who} ${g.docs}`.toLowerCase().includes(q)
    );
    guideGrid.innerHTML = filteredGuide.length ? filteredGuide.map(g => `
      <div class="sg-card">
        <h5>${g.title}</h5>
        <div class="sg-who">${g.who}</div>
        <div class="sg-docs">${g.docs}</div>
      </div>
    `).join('') : '<p class="so-services">No matching service guides found.</p>';
  }

  document.querySelectorAll('.sachi-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sachi-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.sachi-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('sachi-pane-' + tab.dataset.sachiTab)?.classList.add('active');
    });
  });

  searchEl?.addEventListener('input', e => renderDirectory(e.target.value));
  renderDirectory();
}

initSachivalayamDirectory();

// ============================================================
// HIGHLIGHTS SECTION ANIMATED 13-IMAGE BACKGROUND
// ============================================================
(function initHighlightsBgSlideshow() {
  const host = document.getElementById('hlBgSlideshow');
  if (!host) return;

  const total = 13;
  const slides = [];
  for (let i = 1; i <= total; i++) {
    const div = document.createElement('div');
    div.className = 'hl-bg-slide' + (i === 1 ? ' active' : '');
    div.style.backgroundImage = `url('hl-bg-${i}.jpg')`;
    host.appendChild(div);
    slides.push(div);
  }

  let idx = 0;
  let timer = null;

  function nextBg() {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }

  const section = document.getElementById('highlights');
  const startTimer = () => {
    if (!timer) timer = setInterval(nextBg, 4000);
  };
  const stopTimer = () => {
    clearInterval(timer);
    timer = null;
  };

  if (section && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => (e.isIntersecting ? startTimer() : stopTimer()));
    }, { threshold: 0.05 }).observe(section);
  } else {
    startTimer();
  }
})();

// ============================================================
// OFFICER TABS
// ============================================================
document.querySelectorAll('.o-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.o-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.officer-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panelId = 'panel-' + tab.dataset.category;
    const panel   = document.getElementById(panelId);
    if (panel) panel.classList.add('active');
    // Re-trigger reveal for newly shown cards
    panel.querySelectorAll('.reveal-card').forEach(el => {
      if (!el.classList.contains('visible')) {
        revealObserver.observe(el);
      }
    });
  });
});

// ============================================================
// VILLAGE MODAL
// ============================================================
function openVillageModal(name, type, info, emoji, badge) {
  document.getElementById('vm-emoji').textContent = emoji || '🏡';
  document.getElementById('vm-title').textContent = name;

  const badgeEl = document.getElementById('vm-badge');
  badgeEl.textContent = type;
  badgeEl.className   = 'modal-badge ' + (type.toLowerCase().includes('hamlet') ? 'hamlet' : 'revenue');

  // Remove any previous HQ pill before inserting a fresh one
  document.querySelectorAll('#villageModal .hq-temp-badge').forEach(el => el.remove());

  // Format info as chips
  const infoEl = document.getElementById('vm-info');
  const parts  = info.split('|').map(s => s.trim()).filter(Boolean);
  infoEl.innerHTML = parts.map(p => `<span>${p}</span>`).join(' ');

  if (badge) {
    const hq = document.createElement('div');
    hq.className = 'hq-temp-badge';
    hq.style.cssText = 'display:inline-block;padding:4px 14px;border-radius:50px;background:#e53e3e;color:white;font-size:.75rem;font-weight:700;margin-bottom:14px;margin-left:6px;';
    hq.textContent = '★ ' + badge;
    document.getElementById('vm-badge').after(hq);
  }

  document.getElementById('villageModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ============================================================
// OFFICER MODAL
// ============================================================
function openOfficerModal(name, telName, emoji, subtitle, dutiesStr) {
  document.getElementById('om-emoji').textContent  = emoji;
  document.getElementById('om-title').textContent  = name;
  document.getElementById('om-tel').textContent    = telName;
  document.getElementById('om-subtitle').textContent = subtitle;

  const ul = document.getElementById('om-duties');
  ul.innerHTML = '';
  if (dutiesStr) {
    dutiesStr.split('\n').forEach(d => {
      d = d.trim().replace(/^•\s*/, '');
      if (d) { const li = document.createElement('li'); li.textContent = d; ul.appendChild(li); }
    });
  }

  document.getElementById('officerModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ============================================================
// PHOTO LIGHTBOX MODAL
// ============================================================
function openPhotoModal(src, title, telTitle, desc) {
  const img = document.getElementById('pm-img');
  img.src = src;
  img.alt = title;
  document.getElementById('pm-title').textContent = title;
  document.getElementById('pm-tel').textContent   = telTitle;
  document.getElementById('pm-desc').textContent  = desc;
  document.getElementById('photoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ============================================================
// CLOSE MODAL
// ============================================================
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('villageModal');
    closeModal('officerModal');
    closeModal('photoModal');
  }
});

// ============================================================
// EMERGENCY NUMBER COPY (1 TAP) & DIRECT CALL (DOUBLE-TAP)
// ============================================================
function copyNumber(num) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(num)
      .then(() => showToast(`📋 ${num} copied! Double-tap to call 📞`))
      .catch(() => showToast(`📞 ${num} — double-tap to call`));
  } else {
    showToast(`📞 ${num} — double-tap to call`);
  }
}

function dialNumber(num) {
  showToast(`📞 Calling ${num}…`);
  const a = document.createElement('a');
  a.href = `tel:${num}`;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

(function initEmergencyButtons() {
  const buttons = document.querySelectorAll('#emergencyGrid .em-btn[data-tel]');
  if (!buttons.length) return;

  let armedBtn = null;
  let armedTimer = null;
  let lastDialAt = 0;

  function clearArmed() {
    if (armedBtn) armedBtn.classList.remove('armed');
    armedBtn = null;
    clearTimeout(armedTimer);
  }

  function handleTap(btn) {
    const num = btn.dataset.tel;
    const now = Date.now();
    if (!num) return;

    if (armedBtn === btn) {
      clearArmed();
      if (now - lastDialAt > 600) {
        lastDialAt = now;
        dialNumber(num);
      }
      return;
    }

    clearArmed();
    armedBtn = btn;
    btn.classList.add('armed');
    copyNumber(num);
    armedTimer = setTimeout(clearArmed, 1500);
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => handleTap(btn));
    btn.addEventListener('dblclick', e => {
      e.preventDefault();
      const num = btn.dataset.tel;
      const now = Date.now();
      clearArmed();
      if (num && now - lastDialAt > 600) {
        lastDialAt = now;
        dialNumber(num);
      }
    });
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTap(btn);
      }
    });
  });
})();

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================
// PARALLAX on hero shapes
// ============================================================
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const shapes   = document.querySelectorAll('.bg-shape');
  shapes.forEach((s, i) => {
    const speed = [0.3, 0.2, 0.15][i] || 0.2;
    s.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ============================================================
// Make global functions accessible from inline onclick
// ============================================================
window.openVillageModal  = openVillageModal;
window.openOfficerModal  = openOfficerModal;
window.openPhotoModal    = openPhotoModal;
window.closeModal        = closeModal;
window.copyNumber        = copyNumber;

console.log('🏘️ Mana Vantlamamidi — Dynamic UI loaded!');
