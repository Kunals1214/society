// Society Management System - Main JavaScript

// Global variables
let notificationCount = 0
const currentUser = null

// Declare bootstrap and DataTable variables
const bootstrap = window.bootstrap
const DataTable = window.DataTable

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupEventListeners()
  checkNotifications()
})

// Initialize application
function initializeApp() {
  // Add fade-in animation to cards
  const cards = document.querySelectorAll(".card")
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("fade-in-up")
    }, index * 100)
  })

  // Initialize tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.map((tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl))

  // Initialize popovers
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
  popoverTriggerList.map((popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl))
}

// Setup event listeners
function setupEventListeners() {
  // Form validation
  const forms = document.querySelectorAll(".needs-validation")
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      form.classList.add("was-validated")
    })
  })

  // Auto-hide alerts after 5 seconds
  const alerts = document.querySelectorAll(".alert:not(.alert-permanent)")
  alerts.forEach((alert) => {
    setTimeout(() => {
      const bsAlert = new bootstrap.Alert(alert)
      bsAlert.close()
    }, 5000)
  })

  // Search functionality
  const searchInputs = document.querySelectorAll(".search-input")
  searchInputs.forEach((input) => {
    input.addEventListener("input", debounce(handleSearch, 300))
  })

  // File upload preview
  const fileInputs = document.querySelectorAll('input[type="file"]')
  fileInputs.forEach((input) => {
    input.addEventListener("change", handleFilePreview)
  })
}

// Utility Functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function showAlert(message, type = "info", duration = 5000) {
  const alertContainer = document.getElementById("alert-container") || createAlertContainer()

  const alertDiv = document.createElement("div")
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `

  alertContainer.appendChild(alertDiv)

  if (duration > 0) {
    setTimeout(() => {
      const bsAlert = new bootstrap.Alert(alertDiv)
      bsAlert.close()
    }, duration)
  }
}

function createAlertContainer() {
  const container = document.createElement("div")
  container.id = "alert-container"
  container.className = "position-fixed top-0 end-0 p-3"
  container.style.zIndex = "9999"
  document.body.appendChild(container)
  return container
}

// API Functions
async function apiCall(url, options = {}) {
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCsrfToken(),
    },
  }

  const config = { ...defaultOptions, ...options }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "API request failed")
    }

    return data
  } catch (error) {
    console.error("API Error:", error)
    showAlert(error.message, "danger")
    throw error
  }
}

function getCsrfToken() {
  const token = document.querySelector("[name=csrfmiddlewaretoken]")
  return token ? token.value : ""
}

// Notification Functions
async function checkNotifications() {
  try {
    const data = await apiCall("/api/notifications/unread-count/")
    updateNotificationBadge(data.count)
    notificationCount = data.count
  } catch (error) {
    console.error("Failed to check notifications:", error)
  }
}

function updateNotificationBadge(count) {
  const badge = document.getElementById("notification-badge")
  if (badge) {
    if (count > 0) {
      badge.textContent = count > 99 ? "99+" : count
      badge.style.display = "inline"
    } else {
      badge.style.display = "none"
    }
  }

  // Update page title
  if (count > 0) {
    document.title = `(${count}) ${document.title.replace(/^$$\d+$$\s/, "")}`
  } else {
    document.title = document.title.replace(/^$$\d+$$\s/, "")
  }
}

// Search Functions
function handleSearch(event) {
  const query = event.target.value.toLowerCase()
  const searchableElements = document.querySelectorAll(".searchable")

  searchableElements.forEach((element) => {
    const text = element.textContent.toLowerCase()
    const isVisible = text.includes(query)
    element.style.display = isVisible ? "" : "none"
  })
}

// File Upload Functions
function handleFilePreview(event) {
  const file = event.target.files[0]
  const previewContainer = event.target.parentNode.querySelector(".file-preview")

  if (!previewContainer) return

  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader()
    reader.onload = (e) => {
      previewContainer.innerHTML = `
                <img src="${e.target.result}" class="img-thumbnail" style="max-width: 200px; max-height: 200px;">
            `
    }
    reader.readAsDataURL(file)
  } else {
    previewContainer.innerHTML = `
            <div class="alert alert-info">
                <i class="fas fa-file"></i> ${file ? file.name : "No file selected"}
            </div>
        `
  }
}

// Form Functions
function submitForm(formId, successCallback) {
  const form = document.getElementById(formId)
  if (!form) return

  const formData = new FormData(form)
  const submitBtn = form.querySelector('button[type="submit"]')
  const originalText = submitBtn.innerHTML

  // Show loading state
  submitBtn.disabled = true
  submitBtn.innerHTML = '<span class="spinner"></span> Processing...'

  fetch(form.action, {
    method: "POST",
    body: formData,
    headers: {
      "X-CSRFToken": getCsrfToken(),
    },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        showAlert(data.message || "Operation completed successfully", "success")
        if (successCallback) successCallback(data)
      } else {
        showAlert(data.message || "Operation failed", "danger")
      }
    })
    .catch((error) => {
      showAlert("An error occurred. Please try again.", "danger")
      console.error("Form submission error:", error)
    })
    .finally(() => {
      submitBtn.disabled = false
      submitBtn.innerHTML = originalText
    })
}

// Modal Functions
function openModal(modalId, data = {}) {
  const modal = document.getElementById(modalId)
  if (!modal) return

  // Populate modal with data
  Object.keys(data).forEach((key) => {
    const element = modal.querySelector(`[name="${key}"]`)
    if (element) {
      element.value = data[key]
    }
  })

  const bsModal = new bootstrap.Modal(modal)
  bsModal.show()
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    const bsModal = bootstrap.Modal.getInstance(modal)
    if (bsModal) bsModal.hide()
  }
}

// Data Table Functions
function initializeDataTable(tableId, options = {}) {
  const table = document.getElementById(tableId)
  if (!table) return

  const defaultOptions = {
    responsive: true,
    pageLength: 25,
    order: [[0, "desc"]],
    language: {
      search: "Search records:",
      lengthMenu: "Show _MENU_ records per page",
      info: "Showing _START_ to _END_ of _TOTAL_ records",
      paginate: {
        first: "First",
        last: "Last",
        next: "Next",
        previous: "Previous",
      },
    },
  }

  const config = { ...defaultOptions, ...options }

  // Initialize DataTable if available
  if (typeof DataTable !== "undefined") {
    return new DataTable(table, config)
  }
}

// Utility Functions for specific features
function generateQRCode(text, containerId) {
  const container = document.getElementById(containerId)
  if (!container) return

  // Simple QR code generation (you might want to use a library like qrcode.js)
  container.innerHTML = `
        <div class="text-center">
            <div class="qr-code-placeholder bg-light p-4 border">
                <i class="fas fa-qrcode fa-3x text-muted"></i>
                <p class="mt-2 small text-muted">QR Code: ${text}</p>
            </div>
        </div>
    `
}

function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
  }).format(amount)
}

function formatDate(dateString, options = {}) {
  const defaultOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  }

  const config = { ...defaultOptions, ...options }
  return new Date(dateString).toLocaleDateString("en-IN", config)
}

// Auto-refresh functionality
function startAutoRefresh(interval = 300000) {
  // 5 minutes default
  setInterval(() => {
    checkNotifications()
    // Add other refresh functions here
  }, interval)
}

// Initialize auto-refresh
startAutoRefresh()

// Export functions for global use
window.SocietyManagement = {
  showAlert,
  apiCall,
  submitForm,
  openModal,
  closeModal,
  generateQRCode,
  formatCurrency,
  formatDate,
  checkNotifications,
}
