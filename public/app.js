const stays = [
  {
    id: 'coast', title: 'Saltwind Cottage', location: 'Bolinas, California', rating: '4.92', count: 128, price: '$184', art: 'coast',
    tags: ['quiet', 'walkable'],
    reviews: [
      { id: 'R-014', text: 'We slept with the windows open and barely heard a thing after sunset. The little market and beach path were both an easy walk.' },
      { id: 'R-021', text: 'Bright, calm space with a great desk by the window. The Wi-Fi was reliable for calls, though the desk chair is more charming than comfortable.' },
      { id: 'R-036', text: 'Loved the local bakery nearby and how peaceful the street felt. Bring groceries if you arrive late; the market closes early.' },
      { id: 'R-049', text: 'Perfect for a slow weekend. The cottage is small, but the garden and beach walk made it feel roomy.' }
    ],
    insight: {
      summary: 'Guests often describe a peaceful, walkable coastal base with a bright work spot. A few practical details matter for planning: the market closes early, and the desk chair is basic.',
      positives: ['Quiet street and restful nights', 'Beach path, market, and bakery nearby'],
      considerations: ['Market closes early; plan groceries ahead', 'Desk chair may not suit long workdays'],
      evidence: [{ reviewId: 'R-014', quote: 'barely heard a thing after sunset' }, { reviewId: 'R-021', quote: 'Wi-Fi was reliable for calls' }, { reviewId: 'R-036', quote: 'the market closes early' }]
    }
  },
  {
    id: 'city', title: 'Juniper Loft', location: 'Oakland, California', rating: '4.86', count: 94, price: '$156', art: 'city',
    tags: ['work', 'walkable'],
    reviews: [
      { id: 'R-103', text: 'Fast Wi-Fi and an actual desk made it easy to work between exploring. Great coffee is just around the corner.' },
      { id: 'R-111', text: 'We walked to dinner every night. The neighborhood felt lively and convenient, but street noise carried into the bedroom on Friday.' },
      { id: 'R-120', text: 'The kitchen had everything for breakfast and the transit stop was close. Stairs are steep, so pack light if that is a concern.' },
      { id: 'R-128', text: 'Lovely light and thoughtful setup. We could hear the city, but it quieted down after the weekend crowd left.' }
    ],
    insight: {
      summary: 'Reviewers appreciate the dedicated desk, nearby coffee, and easy access to food and transit. Weekend street noise and steep stairs are the main trade-offs to consider.',
      positives: ['Dedicated desk and dependable Wi-Fi', 'Coffee, dining, and transit close by'],
      considerations: ['Street noise can carry on Friday nights', 'Steep stairs may be inconvenient with heavy bags'],
      evidence: [{ reviewId: 'R-103', quote: 'Fast Wi-Fi and an actual desk' }, { reviewId: 'R-111', quote: 'street noise carried into the bedroom on Friday' }, { reviewId: 'R-120', quote: 'Stairs are steep' }]
    }
  },
  {
    id: 'forest', title: 'Moss & Morning', location: 'Mendocino, California', rating: '4.97', count: 76, price: '$212', art: 'forest',
    tags: ['quiet', 'family'],
    reviews: [
      { id: 'R-204', text: 'The whole family loved the garden and the short trail behind the house. It was quiet enough for the baby to nap.' },
      { id: 'R-217', text: 'Warm hosts left a helpful local guide. The kitchen is well equipped, and the nearest large grocery store is a 20-minute drive.' },
      { id: 'R-225', text: 'Beautifully calm mornings and plenty of space to spread out. We needed a car for almost everything.' },
      { id: 'R-231', text: 'The kids spent hours outside. Cell service was spotty, which was a plus for us but worth planning around.' }
    ],
    insight: {
      summary: 'Guests value the quiet garden, family-friendly outdoor space, and room to spread out. This rural stay works best if you have a car and can plan around patchy cell service.',
      positives: ['Quiet setting with a garden and nearby trail', 'Room for families to spread out'],
      considerations: ['A car is useful for groceries and errands', 'Cell service may be spotty'],
      evidence: [{ reviewId: 'R-204', quote: 'quiet enough for the baby to nap' }, { reviewId: 'R-225', quote: 'We needed a car for almost everything' }, { reviewId: 'R-231', quote: 'Cell service was spotty' }]
    }
  },
  {
    id: 'mountain', title: 'Blue Hour Cabin', location: 'Arnold, California', rating: '4.89', count: 63, price: '$198', art: 'mountain',
    tags: ['quiet', 'family'],
    reviews: [
      { id: 'R-301', text: 'A peaceful place for family board games and slow dinners. The kitchen table comfortably fit all five of us.' },
      { id: 'R-316', text: 'Loved the forest walks nearby. We arrived after dark and wished the driveway lighting was brighter.' },
      { id: 'R-328', text: 'The cabin stayed cozy during chilly nights. The last stretch of road was winding, so take it slowly.' },
      { id: 'R-337', text: 'Quiet mornings, lots of blankets, and a short drive to a small grocery store. Great place to unplug.' }
    ],
    insight: {
      summary: 'Reviewers mention peaceful family time, cozy evenings, and nearby forest walks. Arriving in daylight may feel easier because the driveway is dim and the final road is winding.',
      positives: ['Quiet setting for family time', 'Cozy interiors and nearby forest walks'],
      considerations: ['Driveway lighting is dim after dark', 'Road is winding; allow extra travel time'],
      evidence: [{ reviewId: 'R-301', quote: 'A peaceful place for family board games' }, { reviewId: 'R-316', quote: 'wished the driveway lighting was brighter' }, { reviewId: 'R-328', quote: 'last stretch of road was winding' }]
    }
  }
];

let selectedId = stays[0].id;
let visibleStays = [...stays];
let toastTimer;
const listElement = document.querySelector('#listing-list');
const detailElement = document.querySelector('#detail-panel');
const searchInput = document.querySelector('#search-input');
const toast = document.querySelector('#toast');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function renderListings() {
  if (!visibleStays.length) {
    listElement.innerHTML = '<div class="empty-state">No sample stays match that search yet.<br>Try a broader phrase or choose a popular filter.</div>';
    detailElement.innerHTML = '<div class="empty-state">Choose a stay to see review patterns and source quotes.</div>';
    return;
  }
  if (!visibleStays.some((stay) => stay.id === selectedId)) selectedId = visibleStays[0].id;
  listElement.innerHTML = visibleStays.map((stay) => `
    <button class="stay-card ${stay.id === selectedId ? 'selected' : ''}" data-stay="${stay.id}" aria-pressed="${stay.id === selectedId}">
      <span class="stay-image ${stay.art}"><span aria-hidden="true">✦</span></span>
      <span class="stay-copy"><h3>${escapeHtml(stay.title)}</h3><p>${escapeHtml(stay.location)} · ${stay.count} reviews</p><span class="rating"><b>★</b> ${stay.rating} · from ${stay.price}</span></span>
    </button>`).join('');
  listElement.querySelectorAll('[data-stay]').forEach((button) => button.addEventListener('click', () => {
    selectedId = button.dataset.stay;
    renderListings();
    renderDetail();
  }));
  renderDetail();
}

function renderDetail(override = null) {
  const stay = stays.find((item) => item.id === selectedId);
  if (!stay) return;
  const insight = override || stay.insight;
  const reviewById = new Map(stay.reviews.map((review) => [review.id, review]));
  const quotes = insight.evidence.slice(0, 3).map(({ reviewId, quote }) => `
    <div class="quote-row"><span class="quote-mark">“</span><blockquote>${escapeHtml(quote)}<small>${escapeHtml(reviewId)} · fictional sample review</small></blockquote></div>`).join('');
  const positives = insight.positives.map((point) => `<li>${escapeHtml(point)}</li>`).join('');
  const considerations = insight.considerations.map((point) => `<li>${escapeHtml(point)}</li>`).join('');
  detailElement.innerHTML = `
    <div class="detail-header"><div><div class="detail-label">${stay.reviews.length} SAMPLE REVIEWS · REVIEWED RECENTLY</div><h3>${escapeHtml(stay.title)}</h3><p class="detail-location">${escapeHtml(stay.location)}</p></div><span class="rating-pill"><b>★</b> ${stay.rating} · ${stay.count} reviews</span></div>
    <div class="insight-title-row"><h4>What guests tend to mention</h4><span class="ai-badge">${override?.mode === 'ai' ? 'AI SUMMARY' : 'SAMPLE INSIGHTS'}</span></div>
    <p class="summary">${escapeHtml(insight.summary)}</p>
    <div class="signal-grid"><div class="signal"><h5>What guests love</h5><ul>${positives}</ul></div><div class="signal consider"><h5>Good to know</h5><ul>${considerations}</ul></div></div>
    <div class="evidence"><h5>Takeaways, with receipts</h5>${quotes || '<div class="empty-state">No matching source quotes returned.</div>'}</div>
    <div class="panel-actions"><button class="analyze-button" id="analyze-button">✳ &nbsp; Generate AI summary</button><span class="mode-note">${override?.mode === 'ai' ? 'Model generated · compare against source reviews' : 'Transparent demo summary · no AI key required'}</span></div>`;
  document.querySelector('#analyze-button').addEventListener('click', analyzeSelectedStay);
}

function searchStays(query) {
  const normalized = query.trim().toLowerCase();
  document.querySelectorAll('.chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.query === normalized));
  visibleStays = stays.filter((stay) => {
    if (!normalized) return true;
    const haystack = [stay.title, stay.location, ...stay.tags, ...stay.reviews.map((review) => review.text)].join(' ').toLowerCase();
    return normalized.split(/\s+/).some((term) => haystack.includes(term));
  });
  renderListings();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 4200);
}

async function analyzeSelectedStay() {
  const stay = stays.find((item) => item.id === selectedId);
  const button = document.querySelector('#analyze-button');
  button.disabled = true;
  button.textContent = 'Analyzing sample reviews…';
  detailElement.classList.add('loading');
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ reviews: stay.reviews })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not generate an AI summary.');
    renderDetail(result);
  } catch (error) {
    showToast(error.message.includes('not configured') ? 'AI mode needs a server-side OPENAI_API_KEY. The sample insights are still available.' : error.message);
    button.disabled = false;
    button.textContent = '✳  Generate AI summary';
  } finally {
    detailElement.classList.remove('loading');
  }
}

document.querySelector('#search-button').addEventListener('click', () => searchStays(searchInput.value));
searchInput.addEventListener('keydown', (event) => { if (event.key === 'Enter') searchStays(searchInput.value); });
document.querySelectorAll('.chip').forEach((chip) => chip.addEventListener('click', () => {
  searchInput.value = chip.dataset.query;
  searchStays(chip.dataset.query);
}));

renderListings();
