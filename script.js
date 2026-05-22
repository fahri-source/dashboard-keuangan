// Category mapping berdasarkan jenis transaksi
const categories = {
    income: ['Gaji', 'Bonus', 'Freelance', 'Penjualan', 'Hadiah', 'Lainnya'],
    expense: ['Makan', 'Kontrakan', 'Transport', 'Belanja', 'Hiburan', 'Kesehatan', 'Listrik', 'Internet', 'Lainnya'],
    saving: ['Arisan Mba Reni', 'Emas', 'Tabungan Rencana', 'Tabungan Mba Reni', 'Deposito', 'Saham' ,'Lainnya']
};

// Target total
const TARGET_AMOUNT = 100000000; // Rp100 juta

// DOM Elements
const transactionForm = document.getElementById('transactionForm');
const transactionTypeSelect = document.getElementById('transactionType');
const categorySelect = document.getElementById('category');
const nominalInput = document.getElementById('nominal');
const dateInput = document.getElementById('date');
const descriptionInput = document.getElementById('description');
const transactionList = document.getElementById('transactionList');
const clearBtn = document.getElementById('clearBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const totalSavingEl = document.getElementById('totalSaving');
const balanceEl = document.getElementById('balance');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');

// Data transactions
let transactions = [];

// Initialize app
function init() {
    loadFromLocalStorage();
    setupEventListeners();
    setTodayDate();
    updateCategoryOptions();
    render();
}

// Set today's date as default
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Setup event listeners
function setupEventListeners() {
    transactionForm.addEventListener('submit', handleAddTransaction);
    transactionTypeSelect.addEventListener('change', updateCategoryOptions);
    clearBtn.addEventListener('click', handleClearAll);
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
}

// Update category options based on transaction type
function updateCategoryOptions() {
    const type = transactionTypeSelect.value;
    categorySelect.innerHTML = '<option value="">-- Pilih Kategori --</option>';
    
    if (type && categories[type]) {
        categories[type].forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categorySelect.appendChild(option);
        });
    }
}

// Handle adding transaction
function handleAddTransaction(e) {
    e.preventDefault();

    const type = transactionTypeSelect.value;
    const category = categorySelect.value;
    const nominal = parseInt(nominalInput.value);
    const date = dateInput.value;
    const description = descriptionInput.value;

    if (!type || !category || !nominal || !date) {
        alert('Semua field harus diisi!');
        return;
    }

    const transaction = {
        id: Date.now(),
        type,
        category,
        nominal,
        date,
        description
    };

    transactions.push(transaction);
    saveToLocalStorage();
    render();
    transactionForm.reset();
    setTodayDate();
}

// Handle delete transaction
function handleDeleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveToLocalStorage();
    render();
}

// Handle clear all transactions
function handleClearAll() {
    if (confirm('Apakah Anda yakin ingin menghapus semua transaksi? Tindakan ini tidak dapat dibatalkan.')) {
        transactions = [];
        saveToLocalStorage();
        render();
    }
}

// Handle filter
function handleFilter(e) {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    render();
}

// Get active filter
function getActiveFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

// Get filtered transactions
function getFilteredTransactions() {
    const filter = getActiveFilter();
    if (filter === 'all') return transactions;
    return transactions.filter(t => t.type === filter);
}

// Render all data
function render() {
    renderTransactions();
    updateSummary();
    updateProgress();
}

// Render transactions list
function renderTransactions() {
    const filtered = getFilteredTransactions();
    
    if (filtered.length === 0) {
        transactionList.innerHTML = '<p class="empty-message">Tidak ada transaksi. Mulai dengan menambah transaksi baru!</p>';
        return;
    }

    // Sort by date (newest first)
    const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

    transactionList.innerHTML = sorted.map(t => `
        <div class="transaction-item ${t.type}">
            <div class="transaction-date">${formatDate(t.date)}</div>
            <div class="transaction-type ${t.type}">${getTypeLabel(t.type)}</div>
            <div class="transaction-category">${t.category}</div>
            <div class="transaction-nominal">${formatCurrency(t.nominal)}</div>
            <div class="transaction-description">${t.description || '-'}</div>
            <button class="btn-delete" onclick="handleDeleteTransaction(${t.id})">Hapus</button>
        </div>
    `).join('');
}

// Update summary
function updateSummary() {
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.nominal, 0);

    const totalExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.nominal, 0);

    const totalSaving = transactions
        .filter(t => t.type === 'saving')
        .reduce((sum, t) => sum + t.nominal, 0);

    const balance = totalIncome - totalExpense - totalSaving;

    totalIncomeEl.textContent = formatCurrency(totalIncome);
    totalExpenseEl.textContent = formatCurrency(totalExpense);
    totalSavingEl.textContent = formatCurrency(totalSaving);
    balanceEl.textContent = formatCurrency(balance);

    // Color balance based on positive/negative
    if (balance > 0) {
        balanceEl.style.color = '#10b981';
    } else if (balance < 0) {
        balanceEl.style.color = '#ef4444';
    } else {
        balanceEl.style.color = 'white';
    }
}

// Update progress to target
function updateProgress() {
    const totalSaving = transactions
        .filter(t => t.type === 'saving')
        .reduce((sum, t) => sum + t.nominal, 0);

    const percentage = Math.min((totalSaving / TARGET_AMOUNT) * 100, 100);
    const decimalPercent = ((totalSaving / TARGET_AMOUNT) * 100).toFixed(1);

    // Calculate estimation
    const estimateText = calculateEstimate(totalSaving);

    progressFill.style.width = percentage + '%';
    progressPercent.textContent = `${decimalPercent}% menuju target • ${formatCurrency(totalSaving)} / ${formatCurrency(TARGET_AMOUNT)} • ${estimateText}`;
}

// Calculate estimated time to reach target
function calculateEstimate(currentSaving) {
    if (currentSaving === 0) return 'Mulai tabungan sekarang';
    
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    
    if (incomeTransactions.length === 0) return 'Data tidak cukup';
    
    // Calculate average monthly saving
    const today = new Date();
    const firstTransaction = new Date(Math.min(...transactions.map(t => new Date(t.date))));
    const monthsElapsed = Math.max(1, (today - firstTransaction) / (1000 * 60 * 60 * 24 * 30));
    
    const avgMonthlySaving = currentSaving / monthsElapsed;
    
    if (avgMonthlySaving <= 0) return 'Belum ada saving';
    
    const remainingAmount = TARGET_AMOUNT - currentSaving;
    const monthsNeeded = remainingAmount / avgMonthlySaving;
    
    if (monthsNeeded <= 0) return 'Target sudah tercapai!';
    
    const years = Math.floor(monthsNeeded / 12);
    const months = Math.round(monthsNeeded % 12);
    
    if (years === 0) {
        return `Estimasi ${months} bulan lagi`;
    } else if (months === 0) {
        return `Estimasi ${years} tahun lagi`;
    } else {
        return `Estimasi ${years} tahun ${months} bulan lagi`;
    }
}

// Format currency to IDR
function formatCurrency(value) {
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    });
    return formatter.format(value);
}

// Format date to DD/MM format
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}`;
}

// Get type label
function getTypeLabel(type) {
    const labels = {
        income: 'Masuk',
        expense: 'Keluar',
        saving: 'Tabungan'
    };
    return labels[type] || type;
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('dashboard-keuangan-transactions', JSON.stringify(transactions));
}

// Load from localStorage
function loadFromLocalStorage() {
    const stored = localStorage.getItem('dashboard-keuangan-transactions');
    if (stored) {
        try {
            transactions = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            transactions = [];
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
