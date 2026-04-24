// ============================================================
// EXPERIMENT 10 — CRUD Operations Client
// Connects to Node.js + Express.js backend at localhost:5000
// ============================================================

const API_URL = "http://localhost:5000/api/students";

let allRecords = [];
let deleteTargetId = null;

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  checkConnection();
  fetchRecords();
});

// ===== CHECK SERVER CONNECTION =====
async function checkConnection() {
  const badge = document.getElementById("connection-badge");
  const dot = badge.querySelector(".conn-dot");
  const text = badge.querySelector(".conn-text");

  try {
    const res = await fetch("http://localhost:5000/");
    if (res.ok) {
      dot.className = "conn-dot connected";
      text.textContent = "MongoDB Connected";
    } else {
      throw new Error();
    }
  } catch {
    dot.className = "conn-dot error";
    text.textContent = "Server Offline";
  }
}

// ===== FETCH ALL RECORDS =====
async function fetchRecords() {
  showLoading(true);
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    allRecords = json.data || [];
    renderRecords(allRecords);
    updateStats();
  } catch (err) {
    showToast("Failed to fetch records — Is the server running?", "error");
    showLoading(false);
    showEmpty(true);
  }
}

// ===== RENDER RECORDS =====
function renderRecords(records) {
  showLoading(false);
  const tableWrap = document.getElementById("table-wrap");
  const emptyState = document.getElementById("empty-state");
  const tbody = document.getElementById("records-body");

  if (records.length === 0) {
    tableWrap.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  tableWrap.style.display = "block";

  tbody.innerHTML = records.map((s, i) => `
    <tr>
      <td class="td-index">${i + 1}</td>
      <td class="td-name">${escapeHtml(s.name)}</td>
      <td class="td-email">${escapeHtml(s.email)}</td>
      <td><span class="td-course">${escapeHtml(s.course)}</span></td>
      <td class="td-date">${formatDate(s.createdAt)}</td>
      <td>
        <div class="td-actions">
          <button class="action-btn view" onclick="viewRecord('${s._id}')" title="View">👁️ View</button>
          <button class="action-btn edit" onclick="editRecord('${s._id}')" title="Edit">✏️ Edit</button>
          <button class="action-btn delete" onclick="openDeleteModal('${s._id}')" title="Delete">🗑️ Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// ===== FORM SUBMIT (CREATE / UPDATE) =====
async function handleSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("edit-id").value;
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !email || !course) return;

  const submitBtn = document.getElementById("submit-btn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoader = submitBtn.querySelector(".btn-loader");
  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnLoader.style.display = "inline-block";

  try {
    const body = JSON.stringify({ name, email, course });
    const headers = { "Content-Type": "application/json" };

    if (id) {
      // UPDATE
      const res = await fetch(`${API_URL}/${id}`, { method: "PUT", headers, body });
      const json = await res.json();
      if (json.success) {
        showToast("✅ Record updated successfully!", "success");
        resetForm();
        fetchRecords();
      } else {
        showToast("Failed to update: " + (json.message || "Unknown error"), "error");
      }
    } else {
      // CREATE
      const res = await fetch(API_URL, { method: "POST", headers, body });
      const json = await res.json();
      if (json.success) {
        showToast("✅ Student record created successfully!", "success");
        resetForm();
        fetchRecords();
      } else {
        showToast("Failed to create: " + (json.message || "Unknown error"), "error");
      }
    }
  } catch (err) {
    showToast("Network error: " + err.message, "error");
  } finally {
    submitBtn.disabled = false;
    btnText.style.display = "inline";
    btnLoader.style.display = "none";
  }
}

// ===== VIEW SINGLE RECORD =====
async function viewRecord(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const json = await res.json();
    if (json.success) {
      const s = json.data;
      showToast(`📋 ${s.name} — ${s.email} — ${s.course}`, "info");
    }
  } catch (err) {
    showToast("Failed to fetch record", "error");
  }
}

// ===== EDIT RECORD =====
function editRecord(id) {
  const student = allRecords.find(s => s._id === id);
  if (!student) return;

  document.getElementById("edit-id").value = student._id;
  document.getElementById("name").value = student.name;
  document.getElementById("email").value = student.email;
  document.getElementById("course").value = student.course;

  document.getElementById("form-title").textContent = "✏️ Edit Student Record";
  document.getElementById("reset-btn").style.display = "inline-flex";

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.querySelector(".btn-text").textContent = "Update Record";
  submitBtn.classList.add("editing");

  document.getElementById("form-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ===== RESET FORM =====
function resetForm() {
  document.getElementById("student-form").reset();
  document.getElementById("edit-id").value = "";
  document.getElementById("form-title").textContent = "➕ Add New Student";
  document.getElementById("reset-btn").style.display = "none";

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.querySelector(".btn-text").textContent = "Create Record";
  submitBtn.classList.remove("editing");
}

// ===== DELETE =====
function openDeleteModal(id) {
  deleteTargetId = id;
  document.getElementById("delete-modal").style.display = "flex";
}

function closeDeleteModal() {
  deleteTargetId = null;
  document.getElementById("delete-modal").style.display = "none";
}

async function confirmDelete() {
  if (!deleteTargetId) return;

  try {
    const res = await fetch(`${API_URL}/${deleteTargetId}`, { method: "DELETE" });
    const json = await res.json();
    if (json.success) {
      showToast("🗑️ Record deleted successfully!", "success");
      fetchRecords();
    } else {
      showToast("Failed to delete", "error");
    }
  } catch (err) {
    showToast("Network error: " + err.message, "error");
  } finally {
    closeDeleteModal();
  }
}

// ===== SEARCH / FILTER =====
function filterRecords() {
  const query = document.getElementById("search-input").value.toLowerCase().trim();
  if (!query) {
    renderRecords(allRecords);
    return;
  }
  const filtered = allRecords.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.email.toLowerCase().includes(query) ||
    s.course.toLowerCase().includes(query)
  );
  renderRecords(filtered);
}

// ===== UPDATE STATS =====
function updateStats() {
  document.getElementById("total-count").textContent = allRecords.length;
  const courses = new Set(allRecords.map(s => s.course?.toUpperCase()));
  document.getElementById("courses-count").textContent = courses.size;
  document.getElementById("last-updated").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ===== HELPERS =====
function showLoading(show) {
  document.getElementById("loading-state").style.display = show ? "block" : "none";
  if (show) {
    document.getElementById("table-wrap").style.display = "none";
    document.getElementById("empty-state").style.display = "none";
  }
}

function showEmpty(show) {
  document.getElementById("empty-state").style.display = show ? "block" : "none";
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(40px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function escapeHtml(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
