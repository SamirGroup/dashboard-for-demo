// MedAdmin - Main JavaScript

// DOM Elements
const sidebarNav = document.querySelector('.sidebar-nav');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const dateDisplay = document.getElementById('currentDate');

// Set current date
function setCurrentDate() {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const today = new Date();
    const formattedDate = today.toLocaleDateString('uz-UZ', options);
    if (dateDisplay) {
        dateDisplay.textContent = formattedDate;
    }
}

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav li');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Get section to show
            const sectionId = item.getAttribute('data-section');
            showSection(sectionId);
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
}

// Show section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
        
        // Initialize chart if it's the dashboard section
        if (sectionId === 'dashboard') {
            initCharts();
        } else if (sectionId === 'reports') {
            initYearlyChart();
        }
    }
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
function initModalHandlers() {
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Make functions globally available
    window.openModal = openModal;
    window.closeModal = closeModal;
}

// Menu toggle for mobile
function initMenuToggle() {
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// Charts
let salesChartInstance = null;
let orderStatusChartInstance = null;
let yearlyChartInstance = null;

function initCharts() {
    // Destroy existing charts if any
    if (salesChartInstance) {
        salesChartInstance.destroy();
    }
    if (orderStatusChartInstance) {
        orderStatusChartInstance.destroy();
    }
    
    // Sales Chart
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        salesChartInstance = new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'],
                datasets: [{
                    label: 'Sotuvlar (ming so\'m)',
                    data: [1250, 1890, 1450, 2100, 1780, 2450, 1950],
                    borderColor: '#0d9488',
                    backgroundColor: 'rgba(13, 148, 136, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0d9488',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#64748b',
                            callback: (value) => value + 'K'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#64748b'
                        }
                    }
                }
            }
        });
    }
    
    // Order Status Chart
    const statusCtx = document.getElementById('orderStatusChart');
    if (statusCtx) {
        orderStatusChartInstance = new Chart(statusCtx, {
            type: 'doughnut',
            data: {
                labels: ['Yetkazildi', 'Jarayonda', 'Kutilmoqda', 'Bekor qilindi'],
                datasets: [{
                    data: [65, 20, 10, 5],
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6',
                        '#f59e0b',
                        '#ef4444'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 16,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            font: {
                                size: 12,
                                family: "'Inter', sans-serif"
                            }
                        }
                    }
                }
            }
        });
    }
}

function initYearlyChart() {
    // Destroy existing chart if any
    if (yearlyChartInstance) {
        yearlyChartInstance.destroy();
    }
    
    const yearlyCtx = document.getElementById('yearlyChart');
    if (yearlyCtx) {
        yearlyChartInstance = new Chart(yearlyCtx, {
            type: 'bar',
            data: {
                labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'],
                datasets: [{
                    label: '2026',
                    data: [9200, 10500, 11200, 12800, 13500, 14200, 15800, 16500, 17200, 18500, 19200, 21000],
                    backgroundColor: '#0d9488',
                    borderRadius: 6,
                    borderSkipped: false
                }, {
                    label: '2025',
                    data: [8500, 9200, 10500, 11200, 10800, 12500, 13200, 12800, 14500, 15200, 14800, 16500],
                    backgroundColor: '#94a3b8',
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2.5,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'rect',
                            font: {
                                size: 13,
                                family: "'Inter', sans-serif"
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => context.dataset.label + ': ' + context.parsed.y.toLocaleString() + 'K'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#64748b',
                            callback: (value) => value / 1000 + 'M'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#64748b'
                        }
                    }
                }
            }
        });
    }
}

// Form submission handler
function initFormHandlers() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show success message (in real app, would send to backend)
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Saqlandi! ✓';
            btn.style.background = '#10b981';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                form.reset();
                closeModal(form.closest('.modal')?.id);
            }, 1500);
        });
    });
}

// Search functionality (demo)
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-box input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            console.log('Search query:', query);
            // In real app, would filter table rows or make API call
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setCurrentDate();
    initNavigation();
    initModalHandlers();
    initMenuToggle();
    initFormHandlers();
    initSearch();
    initLogout();
    
    // Initialize dashboard charts on load
    initCharts();
    
    // Check if user is logged in
    checkAuth();
});

// Check authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('medAdminLoggedIn') === 'true';
    const remembered = localStorage.getItem('medAdminRemembered') === 'true';
    
    if (!isLoggedIn && !remembered) {
        window.location.href = 'login.html';
    }
}

// Logout functionality
function initLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Clear session
            sessionStorage.removeItem('medAdminLoggedIn');
            localStorage.removeItem('medAdminRemembered');
            localStorage.removeItem('medAdminUsername');
            
            // Redirect to login
            window.location.href = 'login.html';
        });
    }
}

// Utility: Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('uz-UZ').format(amount) + ' so\'m';
}

// Utility: Format date
function formatDate(dateString) {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('uz-UZ', options);
}

// Export functions for external use
window.MedAdmin = {
    formatCurrency,
    formatDate,
    openModal,
    closeModal
};
