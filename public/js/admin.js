/**
 * admin.js
 * -----------------------------------------------------------
 * Powers the Admin Panel (admin.html).
 * Implements full CRUD against the backend REST API for both
 * the nanchang_scenery and nanchang_food tables:
 *   - Create : form submit (POST)
 *   - Read   : table listing (GET)
 *   - Update : "Edit" button loads row into form, submit (PUT)
 *   - Delete : "Delete" button + confirmation modal (DELETE)
 * -----------------------------------------------------------
 */

const API_BASE = '/api';

/* --------------------------- Helpers --------------------------- */

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showAlert(message, type = 'success') {
  const el = document.getElementById('adminAlert');
  el.className = `alert alert-${type} shadow`;
  el.textContent = message;
  el.classList.remove('d-none');
  setTimeout(() => el.classList.add('d-none'), 3000);
}

// Tracks which item (type + id) is pending deletion via the modal
let pendingDelete = { type: null, id: null };
let deleteModal;

/* =========================================================
   SCENERY CRUD
   ========================================================= */

const sceneryForm = document.getElementById('sceneryForm');
const sceneryFormTitle = document.getElementById('sceneryFormTitle');
const sceneryFormCancel = document.getElementById('sceneryFormCancel');
const sceneryTableBody = document.getElementById('sceneryTableBody');

async function loadScenery() {
  try {
    const res = await fetch(`${API_BASE}/scenery`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    renderSceneryTable(json.data);
    document.getElementById('sceneryTabCount').textContent = json.data.length;
  } catch (err) {
    sceneryTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-danger py-4">Failed to load data. Is the server / database running?</td></tr>`;
  }
}

function renderSceneryTable(rows) {
  if (!rows.length) {
    sceneryTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">No scenic spots yet. Add one using the form.</td></tr>`;
    return;
  }
  sceneryTableBody.innerHTML = rows.map(item => `
    <tr>
      <td><img class="thumb" src="${escapeHtml(item.image_url || 'https://images.unsplash.com/photo-1548013146-72479768bada?w=200')}" alt=""></td>
      <td><strong>${escapeHtml(item.name)}</strong><div class="text-muted small">${escapeHtml(item.ticket_price)}</div></td>
      <td class="small">${escapeHtml(item.address)}</td>
      <td class="small">${escapeHtml(item.ticket_price)}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-secondary me-1" onclick="editScenery(${item.id})"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger" onclick="askDeleteScenery(${item.id}, '${escapeHtml(item.name).replace(/'/g, "\\'")}')"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

// CREATE / UPDATE (same form, based on whether hidden id is set)
sceneryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('scenery_id').value;
  const payload = {
    name: document.getElementById('scenery_name').value.trim(),
    introduction: document.getElementById('scenery_introduction').value.trim(),
    address: document.getElementById('scenery_address').value.trim(),
    opening_time: document.getElementById('scenery_opening_time').value.trim(),
    ticket_price: document.getElementById('scenery_ticket_price').value.trim(),
    image_url: document.getElementById('scenery_image_url').value.trim()
  };

  try {
    const url = id ? `${API_BASE}/scenery/${id}` : `${API_BASE}/scenery`;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);

    showAlert(id ? 'Scenic spot updated successfully.' : 'Scenic spot added successfully.');
    resetSceneryForm();
    loadScenery();
  } catch (err) {
    showAlert(err.message || 'Something went wrong.', 'danger');
  }
});

// Load a row into the form for editing
window.editScenery = async function (id) {
  try {
    const res = await fetch(`${API_BASE}/scenery/${id}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    const item = json.data;

    document.getElementById('scenery_id').value = item.id;
    document.getElementById('scenery_name').value = item.name;
    document.getElementById('scenery_introduction').value = item.introduction;
    document.getElementById('scenery_address').value = item.address;
    document.getElementById('scenery_opening_time').value = item.opening_time;
    document.getElementById('scenery_ticket_price').value = item.ticket_price;
    document.getElementById('scenery_image_url').value = item.image_url || '';

    sceneryFormTitle.innerHTML = '<i class="bi bi-pencil-square me-1"></i> Edit Scenic Spot';
    document.getElementById('sceneryFormSubmit').innerHTML = '<i class="bi bi-check-lg"></i> Update';
    sceneryFormCancel.classList.remove('d-none');
    sceneryForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    showAlert(err.message || 'Could not load record.', 'danger');
  }
};

function resetSceneryForm() {
  sceneryForm.reset();
  document.getElementById('scenery_id').value = '';
  sceneryFormTitle.innerHTML = '<i class="bi bi-plus-circle me-1"></i> Add New Scenic Spot';
  document.getElementById('sceneryFormSubmit').innerHTML = '<i class="bi bi-check-lg"></i> Save';
  sceneryFormCancel.classList.add('d-none');
}
sceneryFormCancel.addEventListener('click', resetSceneryForm);

// DELETE
window.askDeleteScenery = function (id, name) {
  pendingDelete = { type: 'scenery', id };
  document.getElementById('deleteItemName').textContent = name;
  deleteModal.show();
};

/* =========================================================
   FOOD CRUD
   ========================================================= */

const foodForm = document.getElementById('foodForm');
const foodFormTitle = document.getElementById('foodFormTitle');
const foodFormCancel = document.getElementById('foodFormCancel');
const foodTableBody = document.getElementById('foodTableBody');

async function loadFood() {
  try {
    const res = await fetch(`${API_BASE}/food`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    renderFoodTable(json.data);
    document.getElementById('foodTabCount').textContent = json.data.length;
  } catch (err) {
    foodTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-danger py-4">Failed to load data. Is the server / database running?</td></tr>`;
  }
}

function renderFoodTable(rows) {
  if (!rows.length) {
    foodTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">No food items yet. Add one using the form.</td></tr>`;
    return;
  }
  foodTableBody.innerHTML = rows.map(item => `
    <tr>
      <td><img class="thumb" src="${escapeHtml(item.image_url || 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200')}" alt=""></td>
      <td><strong>${escapeHtml(item.name)}</strong><div class="text-muted small">${escapeHtml(item.taste)}</div></td>
      <td class="small">${escapeHtml(item.feature)}</td>
      <td class="small">${escapeHtml(item.recommend_shop || '—')}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-secondary me-1" onclick="editFood(${item.id})"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger" onclick="askDeleteFood(${item.id}, '${escapeHtml(item.name).replace(/'/g, "\\'")}')"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

foodForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('food_id').value;
  const payload = {
    name: document.getElementById('food_name').value.trim(),
    feature: document.getElementById('food_feature').value.trim(),
    taste: document.getElementById('food_taste').value.trim(),
    introduction: document.getElementById('food_introduction').value.trim(),
    recommend_shop: document.getElementById('food_recommend_shop').value.trim(),
    image_url: document.getElementById('food_image_url').value.trim()
  };

  try {
    const url = id ? `${API_BASE}/food/${id}` : `${API_BASE}/food`;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);

    showAlert(id ? 'Food item updated successfully.' : 'Food item added successfully.');
    resetFoodForm();
    loadFood();
  } catch (err) {
    showAlert(err.message || 'Something went wrong.', 'danger');
  }
});

window.editFood = async function (id) {
  try {
    const res = await fetch(`${API_BASE}/food/${id}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    const item = json.data;

    document.getElementById('food_id').value = item.id;
    document.getElementById('food_name').value = item.name;
    document.getElementById('food_feature').value = item.feature;
    document.getElementById('food_taste').value = item.taste;
    document.getElementById('food_introduction').value = item.introduction;
    document.getElementById('food_recommend_shop').value = item.recommend_shop || '';
    document.getElementById('food_image_url').value = item.image_url || '';

    foodFormTitle.innerHTML = '<i class="bi bi-pencil-square me-1"></i> Edit Food Item';
    document.getElementById('foodFormSubmit').innerHTML = '<i class="bi bi-check-lg"></i> Update';
    foodFormCancel.classList.remove('d-none');
    foodForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    showAlert(err.message || 'Could not load record.', 'danger');
  }
};

function resetFoodForm() {
  foodForm.reset();
  document.getElementById('food_id').value = '';
  foodFormTitle.innerHTML = '<i class="bi bi-plus-circle me-1"></i> Add New Food Item';
  document.getElementById('foodFormSubmit').innerHTML = '<i class="bi bi-check-lg"></i> Save';
  foodFormCancel.classList.add('d-none');
}
foodFormCancel.addEventListener('click', resetFoodForm);

window.askDeleteFood = function (id, name) {
  pendingDelete = { type: 'food', id };
  document.getElementById('deleteItemName').textContent = name;
  deleteModal.show();
};

/* =========================================================
   Shared delete confirmation
   ========================================================= */

document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
  const { type, id } = pendingDelete;
  if (!type || !id) return;
  try {
    const res = await fetch(`${API_BASE}/${type}/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);

    showAlert(`${type === 'scenery' ? 'Scenic spot' : 'Food item'} deleted successfully.`);
    deleteModal.hide();
    type === 'scenery' ? loadScenery() : loadFood();
  } catch (err) {
    showAlert(err.message || 'Delete failed.', 'danger');
  } finally {
    pendingDelete = { type: null, id: null };
  }
});

/* --------------------------- Init --------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
  loadScenery();
  loadFood();
});
