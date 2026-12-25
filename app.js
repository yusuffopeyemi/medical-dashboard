const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const themeToggle = $("#themeToggle");
const updateButton = $("#updateButton");
const addPrescription = $("#addPrescription");
const toast = $("#toast");
const patientName = $("#patientName");
const modalBackdrop = $("#modalBackdrop");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function openModal(modal) {
  modalBackdrop.classList.add("open");
  $$(".modal").forEach((item) => item.classList.remove("open"));
  modal.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  $$(".modal").forEach((item) => item.classList.remove("open"));
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark mode enabled" : "Light mode enabled");
});

updateButton?.addEventListener("click", () => openModal($("#patientModal")));
$("#editPatient")?.addEventListener("click", () => openModal($("#patientModal")));
addPrescription?.addEventListener("click", () => openModal($("#prescriptionModal")));
$("#modalBackdrop")?.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});
$$(".modal-close").forEach((button) => button.addEventListener("click", closeModal));

$("#patientForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  patientName.textContent = data.get("name");
  $("#patientGender").textContent = data.get("gender");
  closeModal();
  showToast("Patient information updated");
});

$("#prescriptionForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const medication = data.get("medication");
  const duration = data.get("duration") || "Not specified";
  const today = new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });

  const row = document.createElement("div");
  row.className = "table-row";
  row.innerHTML = `<span class="medicine"><i class="medicine-dot purple"></i><strong>${medication}</strong></span><span>${today}</span><span class="duration">${duration}</span>`;
  $("#prescriptionTable").appendChild(row);
  event.currentTarget.reset();
  closeModal();
  showToast("Prescription added");
});

$$(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    $$(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    $("#viewTitle").textContent = item.dataset.view;
    $("#pageHeading").textContent = item.dataset.view === "Dashboard" ? "Current Appointment" : item.dataset.view;
    showToast(`${item.dataset.view} view selected`);
  });
});

$("#notificationButton")?.addEventListener("click", (event) => {
  event.stopPropagation();
  $("#profilePopover").classList.remove("open");
  $("#notificationPopover").classList.toggle("open");
});

$("#profileButton")?.addEventListener("click", (event) => {
  event.stopPropagation();
  $("#notificationPopover").classList.remove("open");
  $("#profilePopover").classList.toggle("open");
});

$("#markRead")?.addEventListener("click", () => {
  $(".notification-dot")?.remove();
  showToast("Notifications marked as read");
});

$("#globalSearch")?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    showToast(`Searching for "${event.currentTarget.value}"`);
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#globalSearch")?.focus();
  }
  if (event.key === "Escape") {
    closeModal();
    $$(".popover").forEach((popover) => popover.classList.remove("open"));
  }
});

document.addEventListener("click", () => {
  $$(".popover").forEach((popover) => popover.classList.remove("open"));
});

$$(".report-row").forEach((row) => {
  row.addEventListener("click", () => showToast(`${row.dataset.report} opened`));
});

$("#viewReports")?.addEventListener("click", () => {
  $$(".nav-item").forEach((nav) => nav.classList.toggle("active", nav.dataset.view === "Reports"));
  $("#viewTitle").textContent = "Reports";
  showToast("All reports displayed");
});
