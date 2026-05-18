// MedAdmin - Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = sessionStorage.getItem('medAdminLoggedIn') === 'true';
    const remembered = localStorage.getItem('medAdminRemembered') === 'true';
    
    if (!isLoggedIn && !remembered) {
        window.location.href = 'login.html';
        return;
    }

    // Elements
    const mainContainer = document.getElementById('mainContainer');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminName = document.getElementById('adminName');
    const currentDate = document.getElementById('currentDate');
    const pageTitle = document.getElementById('pageTitle');
    const navLinks = document.querySelectorAll('.sidebar-nav li a');
    const sections = document.querySelectorAll('.content-section');

    // Set admin name
    const savedUsername = localStorage.getItem('medAdminUsername') || 'Admin';
    if (adminName) adminName.textContent = savedUsername;

    // Current date
    function updateDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        if (currentDate) currentDate.textContent = now.toLocaleDateString('uz-UZ', options);
    }
    updateDate();

    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            
            // Update active nav
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            link.parentElement.classList.add('active');
            
            // Show section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
            
            // Update title
            const titles = {
                dashboard: 'Dashboard',
                products: 'Dorilar',
                orders: 'Buyurtmalar',
                customers: 'Mijozlar',
                operators: 'Operatorlar',
                reports: 'Hisobotlar'
            };
            if (pageTitle) pageTitle.textContent = titles[sectionId] || 'Dashboard';
            
            // Close mobile menu
            if (sidebar) sidebar.classList.remove('open');
        });
    });

    // Mobile menu toggle
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Rostdan ham chiqmoqchimisiz?')) {
                sessionStorage.removeItem('medAdminLoggedIn');
                localStorage.removeItem('medAdminRemembered');
                localStorage.removeItem('medAdminUsername');
                window.location.href = 'login.html';
            }
        });
    }

    // Charts
    initCharts();

    // Populate tables
    populateTables();
});

// Initialize Charts
function initCharts() {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['Iyun', 'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr'],
                datasets: [{
                    label: 'Sotuv (Mln so\'m)',
                    data: [18.5, 22.3, 19.8, 25.6, 28.4, 24.5],
                    borderColor: '#0891b2',
                    backgroundColor: 'rgba(8, 145, 178, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // Products Chart
    const productsCtx = document.getElementById('productsChart');
    if (productsCtx) {
        new Chart(productsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Dorilar', 'Kosmetika', 'Vitaminlar', 'Jihozlar'],
                datasets: [{
                    data: [120, 65, 40, 20],
                    backgroundColor: ['#0891b2', '#8b5cf6', '#f59e0b', '#10b981'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // Monthly Chart
    const monthlyCtx = document.getElementById('monthlyChart');
    if (monthlyCtx) {
        new Chart(monthlyCtx, {
            type: 'bar',
            data: {
                labels: ['1-10', '11-20', '21-30'],
                datasets: [{
                    label: 'Oylik sotuv',
                    data: [8.2, 9.5, 6.8],
                    backgroundColor: '#0891b2',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }
}

// Populate Tables
function populateTables() {
    // Recent Orders
    const recentOrders = document.getElementById('recentOrders');
    if (recentOrders) {
        const orders = [
            { id: '#1284', client: 'Azizova M.', product: 'Botox 100U', amount: '1,200,000', status: 'completed', date: 'Bugun' },
            { id: '#1283', client: 'Karimov A.', product: 'Hialuron kislotasi', amount: '850,000', status: 'processing', date: 'Bugun' },
            { id: '#1282', client: 'Saidova D.', product: 'Vitamin C kompleks', amount: '320,000', status: 'pending', date: 'Kecha' },
            { id: '#1281', client: 'Rahimov B.', product: 'Kolagen poroshok', amount: '450,000', status: 'completed', date: 'Kecha' },
            { id: '#1280', client: 'Aliyeva N.', product: 'Botox 50U', amount: '680,000', status: 'completed', date: '2 kun oldin' }
        ];
        
        recentOrders.innerHTML = orders.map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.client}</td>
                <td>${order.product}</td>
                <td><strong>${order.amount} so'm</strong></td>
                <td><span class="status ${order.status}">${order.status === 'completed' ? 'Tugallangan' : order.status === 'processing' ? 'Jarayonda' : 'Kutilmoqda'}</span></td>
                <td>${order.date}</td>
            </tr>
        `).join('');
    }

    // Products Table
    const productsTable = document.getElementById('productsTable');
    if (productsTable) {
        const products = [
            { name: 'Botox 100U', category: 'Dorilar', price: '1,200,000', stock: 45, status: 'high' },
            { name: 'Hialuron kislotasi', category: 'Kosmetika', price: '850,000', stock: 28, status: 'medium' },
            { name: 'Vitamin C', category: 'Vitaminlar', price: '320,000', stock: 120, status: 'high' },
            { name: 'Kolagen', category: 'Vitaminlar', price: '450,000', stock: 8, status: 'low' },
            { name: 'Lidokain', category: 'Dorilar', price: '180,000', stock: 3, status: 'critical' }
        ];
        
        productsTable.innerHTML = products.map(product => `
            <tr>
                <td><strong>${product.name}</strong></td>
                <td>${product.category}</td>
                <td>${product.price} so'm</td>
                <td><span class="stock ${product.status}">${product.stock} dona</span></td>
                <td><span class="status active">Faol</span></td>
                <td>
                    <button class="btn-text"><i class="fas fa-edit"></i></button>
                    <button class="btn-text"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    // Orders Table
    const ordersTable = document.getElementById('ordersTable');
    if (ordersTable) {
        const orders = [
            { id: '#1284', client: 'Azizova M.', products: 'Botox 100U x2', amount: '2,400,000', status: 'completed', date: '2026-01-15' },
            { id: '#1283', client: 'Karimov A.', products: 'Hialuron kislotasi x3', amount: '2,550,000', status: 'processing', date: '2026-01-15' },
            { id: '#1282', client: 'Saidova D.', products: 'Vitamin C x5', amount: '1,600,000', status: 'pending', date: '2026-01-14' },
            { id: '#1281', client: 'Rahimov B.', products: 'Kolagen x10', amount: '4,500,000', status: 'completed', date: '2026-01-14' },
            { id: '#1280', client: 'Aliyeva N.', products: 'Botox 50U x4', amount: '2,720,000', status: 'completed', date: '2026-01-13' }
        ];
        
        ordersTable.innerHTML = orders.map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.client}</td>
                <td>${order.products}</td>
                <td><strong>${order.amount} so'm</strong></td>
                <td><span class="status ${order.status}">${order.status === 'completed' ? 'Tugallangan' : order.status === 'processing' ? 'Jarayonda' : 'Kutilmoqda'}</span></td>
                <td>${order.date}</td>
            </tr>
        `).join('');
    }

    // Customers Table
    const customersTable = document.getElementById('customersTable');
    if (customersTable) {
        const customers = [
            { id: 1, name: 'Azizova Malika', phone: '+998 90 123 45 67', email: 'malika@email.com', orders: 12, date: '2025-06-15' },
            { id: 2, name: 'Karimov Anvar', phone: '+998 91 234 56 78', email: 'anvar@email.com', orders: 8, date: '2025-07-20' },
            { id: 3, name: 'Saidova Dilnoza', phone: '+998 93 345 67 89', email: 'dilnoza@email.com', orders: 15, date: '2025-05-10' },
            { id: 4, name: 'Rahimov Bobur', phone: '+998 97 456 78 90', email: 'bobur@email.com', orders: 6, date: '2025-08-25' },
            { id: 5, name: 'Aliyeva Nargiza', phone: '+998 99 567 89 01', email: 'nargiza@email.com', orders: 20, date: '2025-04-18' }
        ];
        
        customersTable.innerHTML = customers.map(customer => `
            <tr>
                <td><strong>#${customer.id}</strong></td>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email}</td>
                <td>${customer.orders} ta</td>
                <td>${customer.date}</td>
            </tr>
        `).join('');
    }

    // Operators Table
    const operatorsTable = document.getElementById('operatorsTable');
    if (operatorsTable) {
        const operators = [
            { name: 'Tursunova Sevara', position: 'Bosh operator', phone: '+998 90 111 22 33', status: 'active', orders: 156 },
            { name: 'Yusupova Dildora', position: 'Operator', phone: '+998 91 222 33 44', status: 'active', orders: 98 },
            { name: 'Rahimov Jamshid', position: 'Operator', phone: '+998 93 333 44 55', status: 'inactive', orders: 45 },
            { name: 'Karimova Shahnoza', position: 'Senior operator', phone: '+998 97 444 55 66', status: 'active', orders: 134 }
        ];
        
        operatorsTable.innerHTML = operators.map(operator => `
            <tr>
                <td><strong>${operator.name}</strong></td>
                <td>${operator.position}</td>
                <td>${operator.phone}</td>
                <td><span class="status ${operator.status}">${operator.status === 'active' ? 'Faol' : 'Nofaol'}</span></td>
                <td>${operator.orders} ta</td>
            </tr>
        `).join('');
    }
}
