/**
 * main.js
 * -----------------------------------------------------------
 * Handles fetching data from the backend API and rendering it
 * dynamically on the Homepage, Scenic Spots page, and Local
 * Food page. This is what makes the site "dynamic" rather than
 * static HTML - all content comes from the MySQL database via
 * the Express REST API.
 * -----------------------------------------------------------
 */

const API_BASE = '/api';

/* --------------------------- Helpers --------------------------- */

// Escape any user-entered text before inserting into HTML (basic XSS guard)
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function placeholderImage(seed) {
  return `https://images.unsplash.com/photo-1548013146-72479768bada?w=800&sig=${encodeURIComponent(seed)}`;
}

// Build one scenic-spot card
function sceneryCardHTML(item) {
  const img = item.image_url || placeholderImage(item.id);
  return `
  <div class="col-md-6 col-lg-4">
    <div class="nc-card">
      <img src="${escapeHtml(img)}" alt="${escapeHtml(item.name)}" loading="lazy">
      <div class="card-body">
        <h3>${escapeHtml(item.name)}</h3>
        <p class="text-muted small mb-0">${escapeHtml(truncate(item.introduction, 130))}</p>
        <div class="meta">
          <span><i class="bi bi-geo-alt"></i> ${escapeHtml(truncate(item.address, 28))}</span>
          <span><i class="bi bi-clock"></i> ${escapeHtml(item.opening_time)}</span>
          <span><i class="bi bi-ticket-perforated"></i> ${escapeHtml(item.ticket_price)}</span>
        </div>
      </div>
    </div>
  </div>`;
}

// Build one food card
function foodCardHTML(item) {
  const img = item.image_url || placeholderImage(item.id + 100);
  return `
  <div class="col-md-6 col-lg-4">
    <div class="nc-card">
      <img src="${escapeHtml(img)}" alt="${escapeHtml(item.name)}" loading="lazy">
      <div class="card-body">
        <span class="tag-pill">${escapeHtml(item.feature)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="text-muted small mb-0">${escapeHtml(truncate(item.introduction, 130))}</p>
        <div class="meta">
          <span><i class="bi bi-egg-fried"></i> ${escapeHtml(item.taste)}</span>
          ${item.recommend_shop ? `<span><i class="bi bi-shop"></i> ${escapeHtml(item.recommend_shop)}</span>` : ''}
        </div>
      </div>
    </div>
  </div>`;
}

function truncate(str, len) {
  if (!str) return '';
  return str.length > len ? str.slice(0, len).trim() + '…' : str;
}

function renderEmptyState(container, label) {
  container.innerHTML = `
    <div class="col-12">
      <div class="loading-placeholder">
        <i class="bi bi-inbox fs-1"></i>
        <p class="mt-2">No ${label} found yet. Please check back soon.</p>
      </div>
    </div>`;
}

function renderErrorState(container, label) {
  container.innerHTML = `
    <div class="col-12">
      <div class="loading-placeholder text-danger">
        <i class="bi bi-exclamation-triangle fs-1"></i>
        <p class="mt-2">Could not load ${label}. Make sure the server and database are running.</p>
      </div>
    </div>`;
}

/* --------------------------- API calls --------------------------- */

async function fetchScenery() {
  const res = await fetch(`${API_BASE}/scenery`);
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json.data;
}

async function fetchFood() {
  const res = await fetch(`${API_BASE}/food`);
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json.data;
}

/* --------------------------- Page renderers --------------------------- */

// Homepage: show first 3 of each
async function renderHomepage() {
  const sceneryRow = document.getElementById('homeSceneryRow');
  const foodRow = document.getElementById('homeFoodRow');
  if (!sceneryRow && !foodRow) return;

  if (sceneryRow) {
    try {
      const data = await fetchScenery();
      sceneryRow.innerHTML = data.length
        ? data.slice(0, 3).map(sceneryCardHTML).join('')
        : '';
      if (!data.length) renderEmptyState(sceneryRow, 'scenic spots');
    } catch (e) {
      renderErrorState(sceneryRow, 'scenic spots');
    }
  }

  if (foodRow) {
    try {
      const data = await fetchFood();
      foodRow.innerHTML = data.length
        ? data.slice(0, 3).map(foodCardHTML).join('')
        : '';
      if (!data.length) renderEmptyState(foodRow, 'local food');
    } catch (e) {
      renderErrorState(foodRow, 'local food');
    }
  }
}

// Scenic Spots page: show all
async function renderSceneryPage() {
  const row = document.getElementById('sceneryRow');
  if (!row) return;
  try {
    const data = await fetchScenery();
    const countEl = document.getElementById('sceneryCount');
    if (countEl) countEl.textContent = `${data.length} spot${data.length !== 1 ? 's' : ''} found`;
    row.innerHTML = data.length ? data.map(sceneryCardHTML).join('') : '';
    if (!data.length) renderEmptyState(row, 'scenic spots');
  } catch (e) {
    renderErrorState(row, 'scenic spots');
  }
}

// Local Food page: show all
async function renderFoodPage() {
  const row = document.getElementById('foodRow');
  if (!row) return;
  try {
    const data = await fetchFood();
    const countEl = document.getElementById('foodCount');
    if (countEl) countEl.textContent = `${data.length} item${data.length !== 1 ? 's' : ''} found`;
    row.innerHTML = data.length ? data.map(foodCardHTML).join('') : '';
    if (!data.length) renderEmptyState(row, 'local food');
  } catch (e) {
    renderErrorState(row, 'local food');
  }
}

/* --------------------------- Init --------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  renderHomepage();
  renderSceneryPage();
  renderFoodPage();
});
