// ==================== MAIN APPLICATION LOGIC (FULL) ====================
// File: js/app.js
// Version: 2.0 - Complete Application Logic

class BayarBayarApp {
    constructor() {
        this.currentUser = null;
        this.currentView = 'dashboard';
        this.currentBillType = 'pln';
        this.selectedProvider = null;
        this.selectedNominal = null;
        this.selectedPackage = null;
        this.selectedPaymentMethod = null;
        this.currentBillData = null;
        this.currentCustomerId = null;
        this.currentFilter = 'all';
        this.currentPage = 1;
        this.itemsPerPage = 10;
        
        this.init();
    }

    // ==================== INITIALIZATION ====================
    init() {
        // Check authentication
        this.currentUser = AppUtils.getUser();
        
        // Initialize theme
        AppUtils.initTheme();
        
        // Check if current page requires authentication
        if (this.requiresAuth() && !this.currentUser) {
            window.location.href = 'login.html';
            return;
        }

        // Initialize based on current page
        this.initCurrentPage();
        this.initGlobalEvents();
        this.initParticleBackground();
    }

    requiresAuth() {
        const publicPages = ['login.html', 'index.html', ''];
        const currentPage = this.getCurrentPage();
        return !publicPages.includes(currentPage);
    }

    getCurrentPage() {
        const path = window.location.pathname;
        return path.split('/').pop() || 'index.html';
    }

    // ==================== PARTICLE BACKGROUND ====================
    initParticleBackground() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#22d3ee', '#2563eb', '#9333ea'];

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.3;
                this.speedX = Math.random() * 0.3 - 0.15;
                this.speedY = Math.random() * 0.3 - 0.15;
                this.opacity = Math.random() * 0.3 + 0.1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.fill();
                ctx.shadowBlur = 6;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(34, 211, 238, ${0.05 * (1 - distance / 120)})`;
                        ctx.lineWidth = 0.3;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        animate();
    }

    // ==================== GLOBAL EVENTS ====================
    initGlobalEvents() {
        // Logout handler
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Update user info in sidebar
        this.updateUserInfo();
        
        // Update balance display
        this.updateBalanceDisplay();
    }

    updateUserInfo() {
        if (!this.currentUser) return;

        const avatarEl = document.getElementById('userAvatar');
        const nameEl = document.getElementById('userName');
        const emailEl = document.getElementById('userEmail');

        if (avatarEl) avatarEl.textContent = this.currentUser.avatar || 'U';
        if (nameEl) nameEl.textContent = this.currentUser.name;
        if (emailEl) emailEl.textContent = this.currentUser.email;
    }

    updateBalanceDisplay() {
        const balanceElements = document.querySelectorAll('.user-balance');
        if (this.currentUser && balanceElements.length > 0) {
            balanceElements.forEach(el => {
                el.textContent = AppUtils.formatCurrency(this.currentUser.balance);
            });
        }
    }

    logout() {
        AppUtils.logout();
    }

    toggleTheme() {
        const newTheme = AppUtils.toggleTheme();
        this.updateThemeIcon();
        AppUtils.showToast(`Tema ${newTheme === 'dark' ? 'Gelap' : 'Terang'} diaktifkan`, 'info');
    }

    updateThemeIcon() {
        const icon = document.getElementById('themeIcon');
        if (icon) {
            const theme = AppUtils.getTheme();
            icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }

    // ==================== PAGE INITIALIZATION ====================
    initCurrentPage() {
        const page = this.getCurrentPage().replace('.html', '');

        switch(page) {
            case 'dashboard':
                this.initDashboard();
                break;
            case 'bayar-tagihan':
                this.initBillPayment();
                break;
            case 'biaya-kuliah':
                this.initTuitionFee();
                break;
            case 'isi-pulsa':
                this.initTopUp();
                break;
            case 'riwayat':
                this.initTransactionHistory();
                break;
            case 'profil':
                this.initProfile();
                break;
            case 'bantuan':
                this.initHelp();
                break;
            case 'login':
                this.initLogin();
                break;
        }
    }

    // ==================== DASHBOARD ====================
    initDashboard() {
        this.renderQuickAccess();
        this.renderRecentTransactions();
        this.renderPromoBanner();
        this.updateDashboardStats();
        this.updateBalanceDisplay();
    }

    renderQuickAccess() {
        const container = document.getElementById('quickAccess');
        if (!container) return;

        const services = [
            { 
                name: 'Listrik PLN', 
                icon: 'fa-bolt', 
                color: '#22d3ee', 
                bg: 'rgba(34, 211, 238, 0.15)',
                link: 'bayar-tagihan.html?type=pln' 
            },
            { 
                name: 'PDAM', 
                icon: 'fa-water', 
                color: '#2563eb', 
                bg: 'rgba(37, 99, 235, 0.15)',
                link: 'bayar-tagihan.html?type=pdam' 
            },
            { 
                name: 'Internet', 
                icon: 'fa-wifi', 
                color: '#9333ea', 
                bg: 'rgba(147, 51, 234, 0.15)',
                link: 'bayar-tagihan.html?type=internet' 
            },
            { 
                name: 'Pulsa & Data', 
                icon: 'fa-mobile-alt', 
                color: '#10b981', 
                bg: 'rgba(16, 185, 129, 0.15)',
                link: 'isi-pulsa.html' 
            },
            { 
                name: 'Biaya Kuliah', 
                icon: 'fa-graduation-cap', 
                color: '#f59e0b', 
                bg: 'rgba(245, 158, 11, 0.15)',
                link: 'biaya-kuliah.html' 
            },
            { 
                name: 'Seminar/Event', 
                icon: 'fa-calendar-check', 
                color: '#ef4444', 
                bg: 'rgba(239, 68, 68, 0.15)',
                link: 'bayar-tagihan.html?type=seminar' 
            }
        ];

        container.innerHTML = services.map(service => `
            <a href="${service.link}" class="quick-access-card">
                <div class="quick-access-icon" style="background: ${service.bg}; color: ${service.color};">
                    <i class="fas ${service.icon}"></i>
                </div>
                <div class="quick-access-name">${service.name}</div>
            </a>
        `).join('');
    }

    renderRecentTransactions() {
        const container = document.getElementById('recentTransactions');
        if (!container) return;

        const transactions = AppUtils.getTransactions().slice(0, 5);

        if (transactions.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <i class="fas fa-receipt" style="font-size: 3rem; margin-bottom: 16px; display: block;"></i>
                    <p>Belum ada transaksi</p>
                    <p style="font-size: 0.85rem;">Mulai lakukan pembayaran sekarang!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = transactions.map(trx => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <h4>${trx.description}</h4>
                    <span>${AppUtils.formatDateTime(trx.date)}</span>
                </div>
                <div class="transaction-amount">
                    ${AppUtils.formatCurrency(trx.amount)}
                </div>
            </div>
        `).join('');
    }

    renderPromoBanner() {
        const container = document.getElementById('promoBanner');
        if (!container) return;

        container.innerHTML = `
            <i class="fas fa-gift"></i>
            <h4>Promo Spesial!</h4>
            <p>Cashback 10% untuk pembayaran pertama Anda bulan ini!</p>
        `;
    }

    updateDashboardStats() {
        const transactions = AppUtils.getTransactions();
        const now = new Date();

        const thisMonthTx = transactions.filter(t => {
            const date = new Date(t.date);
            return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        });

        const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
        const successCount = transactions.filter(t => t.status === 'success').length;
        const rate = transactions.length > 0 ? Math.round((successCount / transactions.length) * 100) : 100;

        const statsElements = {
            'totalTransactions': transactions.length,
            'totalSpent': AppUtils.formatCurrency(totalSpent),
            'thisMonth': thisMonthTx.length,
            'successRate': rate + '%'
        };

        Object.entries(statsElements).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        });
    }

    // ==================== BILL PAYMENT ====================
    initBillPayment() {
        const urlParams = new URLSearchParams(window.location.search);
        const billType = urlParams.get('type') || 'pln';
        
        this.currentBillType = billType;
        this.setupBillForm(billType);
    }

    setupBillForm(type) {
        const typeConfig = {
            pln: { 
                label: 'Nomor Pelanggan PLN', 
                placeholder: 'Masukkan 12 digit nomor pelanggan (contoh: 123456789012)', 
                icon: 'fa-bolt',
                title: 'Listrik PLN'
            },
            pdam: { 
                label: 'Nomor Pelanggan PDAM', 
                placeholder: 'Masukkan 12 digit nomor pelanggan (contoh: 987654321001)', 
                icon: 'fa-water',
                title: 'PDAM'
            },
            internet: { 
                label: 'Nomor Pelanggan Internet', 
                placeholder: 'Masukkan nomor pelanggan (contoh: INET2026001)', 
                icon: 'fa-wifi',
                title: 'Internet'
            },
            seminar: { 
                label: 'Kode Referensi Seminar', 
                placeholder: 'Masukkan kode referensi (contoh: SEM-2026-001)', 
                icon: 'fa-calendar-check',
                title: 'Seminar/Event'
            }
        };

        const config = typeConfig[type];
        const inputLabel = document.getElementById('inputLabel');
        const customerInput = document.getElementById('customerId');

        if (inputLabel) {
            inputLabel.innerHTML = `<i class="fas ${config.icon}"></i> ${config.label}`;
        }
        if (customerInput) {
            customerInput.placeholder = config.placeholder;
        }

        // Setup category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.type === type) {
                btn.classList.add('active');
            }
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const newType = btn.dataset.type;
                window.history.pushState({}, '', `?type=${newType}`);
                this.setupBillForm(newType);
                this.currentBillType = newType;
                this.resetBillForm();
            });
        });

        // Form submission
        const form = document.getElementById('billForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.checkBill();
            });
        }
    }

    resetBillForm() {
        const customerInput = document.getElementById('customerId');
        const errorDiv = document.getElementById('errorMessage');
        const billDetails = document.getElementById('billDetails');

        if (customerInput) customerInput.value = '';
        if (errorDiv) errorDiv.classList.remove('show');
        if (billDetails) {
            billDetails.style.display = 'none';
            billDetails.innerHTML = '';
        }
        this.selectedPaymentMethod = null;
        this.currentBillData = null;
    }

    async checkBill() {
        const customerId = document.getElementById('customerId')?.value.trim();
        const errorDiv = document.getElementById('errorMessage');
        const input = document.getElementById('customerId');

        if (!customerId) {
            this.showFieldError(errorDiv, input, 'Nomor pelanggan tidak boleh kosong');
            return;
        }

        // Validate
        const validation = AppUtils.validateCustomerId(customerId, this.currentBillType);
        if (!validation.valid) {
            this.showFieldError(errorDiv, input, validation.message);
            return;
        }

        // Clear previous errors
        this.clearFieldError(errorDiv, input);

        // Show loading
        const loading = AppUtils.showLoading('Mengecek tagihan...');

        // Simulate API call
        await this.delay(1500);

        // Get bill data
        const cleanId = validation.id;
        let billDetails = null;

        switch(this.currentBillType) {
            case 'pln':
                billDetails = billData.pln[cleanId];
                break;
            case 'pdam':
                billDetails = billData.pdam[cleanId];
                break;
            case 'internet':
                billDetails = billData.internet[cleanId];
                break;
            case 'seminar':
                billDetails = billData.seminar[cleanId];
                break;
        }

        AppUtils.hideLoading(loading);

        if (billDetails) {
            this.currentBillData = billDetails;
            this.currentCustomerId = cleanId;
            this.displayBillDetails(billDetails);
            AppUtils.showToast('Tagihan ditemukan!', 'success');
        } else {
            this.showFieldError(errorDiv, input, 'Nomor pelanggan tidak ditemukan');
            AppUtils.showToast('Nomor pelanggan tidak ditemukan', 'error');
        }
    }

    showFieldError(errorDiv, input, message) {
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.add('show');
        }
        if (input) {
            input.classList.add('error');
        }
    }

    clearFieldError(errorDiv, input) {
        if (errorDiv) errorDiv.classList.remove('show');
        if (input) input.classList.remove('error');
    }

    displayBillDetails(details) {
        const container = document.getElementById('billDetails');
        if (!container) return;

        container.style.display = 'block';
        this.selectedPaymentMethod = null;

        const typeConfig = {
            pln: { icon: 'fa-bolt', title: 'Listrik PLN' },
            pdam: { icon: 'fa-water', title: 'PDAM' },
            internet: { icon: 'fa-wifi', title: 'Internet' },
            seminar: { icon: 'fa-calendar-check', title: 'Seminar/Event' }
        };

        const config = typeConfig[this.currentBillType];
        const hasPenalty = details.penalty > 0;
        const customerName = details.customerName || details.eventName || 
                            details.participantName || 'N/A';

        container.innerHTML = `
            <div class="bill-card">
                <div class="bill-header">
                    <h3 class="bill-title">
                        <i class="fas ${config.icon} me-2" style="color: #22d3ee;"></i>
                        Detail Tagihan ${config.title}
                    </h3>
                    <span class="bill-badge ${hasPenalty ? 'penalty' : 'ontime'}">
                        ${hasPenalty ? '⚠ Ada Denda' : '✓ Tepat Waktu'}
                    </span>
                </div>

                <div class="bill-info">
                    <div class="bill-info-row">
                        <span class="bill-info-label">Nama</span>
                        <span class="bill-info-value"><strong>${customerName}</strong></span>
                    </div>
                    ${details.address ? `
                    <div class="bill-info-row">
                        <span class="bill-info-label">Alamat</span>
                        <span class="bill-info-value">${details.address}</span>
                    </div>` : ''}
                    ${details.period ? `
                    <div class="bill-info-row">
                        <span class="bill-info-label">Periode</span>
                        <span class="bill-info-value">${details.period}</span>
                    </div>` : ''}
                    ${details.powerCapacity ? `
                    <div class="bill-info-row">
                        <span class="bill-info-label">Daya</span>
                        <span class="bill-info-value">${details.powerCapacity}</span>
                    </div>` : ''}
                    <div class="bill-info-row">
                        <span class="bill-info-label">Jatuh Tempo</span>
                        <span class="bill-info-value" style="color: #f59e0b;">
                            <i class="fas fa-calendar-alt me-1"></i>
                            ${AppUtils.formatDate(details.dueDate)}
                        </span>
                    </div>
                </div>

                <div class="bill-amount-box">
                    <div class="bill-amount-row">
                        <span class="text-muted">Tagihan Pokok</span>
                        <span class="text-white">${AppUtils.formatCurrency(details.billAmount)}</span>
                    </div>
                    ${hasPenalty ? `
                    <div class="bill-amount-row">
                        <span class="text-danger">Denda Keterlambatan</span>
                        <span class="text-danger">${AppUtils.formatCurrency(details.penalty)}</span>
                    </div>` : ''}
                    ${details.adminFee ? `
                    <div class="bill-amount-row">
                        <span class="text-muted">Biaya Admin</span>
                        <span class="text-white">${AppUtils.formatCurrency(details.adminFee)}</span>
                    </div>` : ''}
                    <div class="bill-amount-row total">
                        <span class="text-white">Total Pembayaran</span>
                        <span class="text-cyan">${AppUtils.formatCurrency(details.totalAmount)}</span>
                    </div>
                </div>

                <div class="payment-section">
                    <h4 class="payment-title">
                        <i class="fas fa-credit-card me-2" style="color: #22d3ee;"></i>
                        Pilih Metode Pembayaran
                    </h4>
                    <div class="payment-grid">
                        ${this.renderPaymentMethods()}
                    </div>
                    <button class="btn-pay" id="payBtn" disabled onclick="app.processBillPayment()">
                        <i class="fas fa-lock"></i> Bayar Sekarang
                    </button>
                </div>
            </div>
        `;

        // Add payment method click handlers
        container.querySelectorAll('.payment-option').forEach(opt => {
            opt.addEventListener('click', () => {
                container.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                this.selectedPaymentMethod = opt.dataset.method;
                document.getElementById('payBtn').disabled = false;
            });
        });

        container.scrollIntoView({ behavior: 'smooth' });
    }

    renderPaymentMethods() {
        const methods = {
            virtualAccount: { icon: 'fa-university', label: 'Virtual Account' },
            qris: { icon: 'fa-qrcode', label: 'QRIS' },
            teller: { icon: 'fa-store', label: 'Bayar di Teller' }
        };

        return Object.entries(methods).map(([key, m]) => `
            <div class="payment-option" data-method="${key}">
                <i class="fas ${m.icon}"></i>
                <span>${m.label}</span>
            </div>
        `).join('');
    }

    async processBillPayment() {
        if (!this.selectedPaymentMethod) {
            AppUtils.showToast('Pilih metode pembayaran terlebih dahulu', 'warning');
            return;
        }

        if (!this.currentBillData || !this.currentCustomerId) {
            AppUtils.showToast('Data tagihan tidak valid', 'error');
            return;
        }

        const loading = AppUtils.showLoading('Memproses pembayaran...');
        await this.delay(2000);

        const transaction = {
            id: AppUtils.generateTransactionId(this.currentBillType.toUpperCase()),
            type: this.currentBillType,
            customerId: this.currentCustomerId,
            amount: this.currentBillData.totalAmount,
            date: new Date().toISOString(),
            status: 'success',
            paymentMethod: this.selectedPaymentMethod,
            description: `Pembayaran ${this.getBillTypeLabel()} - ${this.currentCustomerId}`,
            details: this.currentBillData
        };

        // Generate payment details
        switch(this.selectedPaymentMethod) {
            case 'virtualAccount':
                transaction.vaNumber = AppUtils.generateVANumber('BCA', this.currentCustomerId);
                transaction.bankName = 'BCA';
                break;
            case 'qris':
                transaction.qrCode = `BAYARBAYAR-${transaction.id}-${this.currentBillData.totalAmount}`;
                transaction.qrExpiry = new Date(Date.now() + 5 * 60000).toISOString();
                break;
            case 'teller':
                transaction.tellerCode = AppUtils.generateTellerCode();
                break;
        }

        AppUtils.saveTransaction(transaction);
        AppUtils.hideLoading(loading);

        this.showSuccessModal(transaction);
        AppUtils.showToast('Pembayaran berhasil!', 'success');
        this.resetBillForm();
    }

    getBillTypeLabel() {
        const labels = {
            pln: 'Listrik PLN',
            pdam: 'PDAM',
            internet: 'Internet',
            seminar: 'Seminar/Event'
        };
        return labels[this.currentBillType] || this.currentBillType.toUpperCase();
    }

    // ==================== TUITION FEE ====================
    initTuitionFee() {
        this.currentTab = 'nim';
        this.setupTuitionForm();
    }

    setupTuitionForm() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentTab = btn.dataset.tab;
                
                document.getElementById('nimForm').style.display = this.currentTab === 'nim' ? 'block' : 'none';
                document.getElementById('codeForm').style.display = this.currentTab === 'code' ? 'block' : 'none';
                document.getElementById('resultsContainer').style.display = 'none';
            });
        });

        // NIM form
        const nimForm = document.getElementById('tuitionForm');
        if (nimForm) {
            nimForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.checkTuitionByNIM();
            });
        }

        // Code form
        const codeForm = document.getElementById('codeFormInner');
        if (codeForm) {
            codeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.checkTuitionByCode();
            });
        }
    }

    async checkTuitionByNIM() {
        const nim = document.getElementById('nimInput')?.value.trim();
        const errorDiv = document.getElementById('nimError');

        if (!nim) {
            this.showFieldError(errorDiv, document.getElementById('nimInput'), 'NIM tidak boleh kosong');
            return;
        }

        const validation = AppUtils.validateNIM(nim);
        if (!validation.valid) {
            this.showFieldError(errorDiv, document.getElementById('nimInput'), validation.message);
            return;
        }

        this.clearFieldError(errorDiv, document.getElementById('nimInput'));

        const loading = AppUtils.showLoading('Mengecek data mahasiswa...');
        await this.delay(1500);

        const studentData = billData.spp[validation.nim];
        AppUtils.hideLoading(loading);

        if (studentData) {
            this.displayTuitionDetails(studentData, validation.nim);
            AppUtils.showToast('Data mahasiswa ditemukan!', 'success');
        } else {
            this.showFieldError(errorDiv, document.getElementById('nimInput'), 'NIM tidak terdaftar');
            AppUtils.showToast('NIM tidak ditemukan', 'error');
        }
    }

    async checkTuitionByCode() {
        const code = document.getElementById('codeInput')?.value.trim();
        const errorDiv = document.getElementById('codeError');

        if (!code) {
            this.showFieldError(errorDiv, document.getElementById('codeInput'), 'Kode tagihan tidak boleh kosong');
            return;
        }

        this.clearFieldError(errorDiv, document.getElementById('codeInput'));

        const loading = AppUtils.showLoading('Mengecek tagihan...');
        await this.delay(1500);

        let foundBill = null;
        let foundStudent = null;
        let foundNIM = null;

        for (const [nim, data] of Object.entries(billData.spp)) {
            if (data.bills && data.bills[code]) {
                foundBill = data.bills[code];
                foundStudent = data;
                foundNIM = nim;
                break;
            }
        }

        AppUtils.hideLoading(loading);

        if (foundBill) {
            this.displaySingleBill(foundBill, foundStudent, foundNIM);
            AppUtils.showToast('Tagihan ditemukan!', 'success');
        } else {
            this.showFieldError(errorDiv, document.getElementById('codeInput'), 'Kode tagihan tidak ditemukan');
            AppUtils.showToast('Kode tagihan tidak ditemukan', 'error');
        }
    }

    displayTuitionDetails(data, nim) {
        const container = document.getElementById('resultsContainer');
        if (!container) return;

        container.style.display = 'block';

        const paidCount = data.installments.filter(i => i.status === 'paid').length;
        const unpaidCount = data.installments.filter(i => i.status === 'unpaid').length;
        const totalUnpaid = data.installments.filter(i => i.status === 'unpaid')
            .reduce((s, i) => s + i.amount, 0);

        container.innerHTML = `
            <div class="student-card">
                <h3 style="color: white; margin-bottom: 20px;">
                    <i class="fas fa-user-graduate me-2" style="color: #f59e0b;"></i>
                    Informasi Mahasiswa
                </h3>
                
                <div class="student-info-grid">
                    <div class="info-item">
                        <div class="info-label">Nama Mahasiswa</div>
                        <div class="info-value">${data.studentName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">NIM</div>
                        <div class="info-value">${nim}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Fakultas</div>
                        <div class="info-value">${data.faculty}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Jurusan</div>
                        <div class="info-value">${data.department}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Semester</div>
                        <div class="info-value">${data.semester}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Tahun Akademik</div>
                        <div class="info-value">${data.academicYear}</div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 20px 0;">
                    <div class="stat-mini">
                        <div style="color: #22d3ee; font-size: 1.2rem; font-weight: 700;">${data.installments.length}</div>
                        <div style="color: var(--text-muted); font-size: 0.8rem;">Total Cicilan</div>
                    </div>
                    <div class="stat-mini">
                        <div style="color: #10b981; font-size: 1.2rem; font-weight: 700;">${paidCount}</div>
                        <div style="color: var(--text-muted); font-size: 0.8rem;">Lunas</div>
                    </div>
                    <div class="stat-mini">
                        <div style="color: #f59e0b; font-size: 1.2rem; font-weight: 700;">${unpaidCount}</div>
                        <div style="color: var(--text-muted); font-size: 0.8rem;">Belum Lunas</div>
                    </div>
                    <div class="stat-mini">
                        <div style="color: #ef4444; font-size: 1.2rem; font-weight: 700;">${AppUtils.formatCurrency(totalUnpaid)}</div>
                        <div style="color: var(--text-muted); font-size: 0.8rem;">Sisa Tagihan</div>
                    </div>
                </div>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Deskripsi</th>
                                <th>Jumlah</th>
                                <th>Jatuh Tempo</th>
                                <th>Status</th>
                                <th>Pilih</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.installments.map(i => `
                                <tr>
                                    <td>${i.id}</td>
                                    <td>${i.description}</td>
                                    <td style="font-weight: 600;">${AppUtils.formatCurrency(i.amount)}</td>
                                    <td>${AppUtils.formatDate(i.dueDate)}</td>
                                    <td>
                                        <span class="status-badge ${i.status}">
                                            ${i.status === 'paid' ? '✓ Lunas' : '⏳ Belum Lunas'}
                                        </span>
                                    </td>
                                    <td>
                                        ${i.status === 'unpaid' ? 
                                            `<input type="checkbox" class="tuition-checkbox" 
                                                data-id="${i.id}" data-amount="${i.amount}"
                                                onchange="app.updateTuitionTotal()">` : 
                                            '-'}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="summary-box">
                    <span class="summary-label">Total Terpilih</span>
                    <span class="summary-amount" id="totalSelected">Rp 0</span>
                </div>

                <button class="btn-pay" id="payTuitionBtn" disabled onclick="app.processTuitionPayment('${nim}')">
                    <i class="fas fa-lock"></i> Bayar Cicilan Terpilih
                </button>
            </div>
        `;

        container.scrollIntoView({ behavior: 'smooth' });
    }

    displaySingleBill(bill, student, nim) {
        const container = document.getElementById('resultsContainer');
        if (!container) return;

        container.style.display = 'block';

        container.innerHTML = `
            <div class="student-card">
                <h3 style="color: white; margin-bottom: 20px;">
                    <i class="fas fa-receipt me-2" style="color: #f59e0b;"></i>
                    Detail Tagihan
                </h3>

                <div class="student-info-grid">
                    <div class="info-item">
                        <div class="info-label">Nama Mahasiswa</div>
                        <div class="info-value">${student.studentName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">NIM</div>
                        <div class="info-value">${nim}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Deskripsi</div>
                        <div class="info-value">${bill.description}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Jenis Tagihan</div>
                        <div class="info-value">${bill.billType || 'SPP'}</div>
                    </div>
                </div>

                <div class="summary-box">
                    <span class="summary-label">Total Tagihan</span>
                    <span class="summary-amount">${AppUtils.formatCurrency(bill.amount)}</span>
                </div>

                <div class="bill-info-row">
                    <span class="bill-info-label">Jatuh Tempo</span>
                    <span style="color: #f59e0b;">${AppUtils.formatDate(bill.dueDate)}</span>
                </div>
                <div class="bill-info-row">
                    <span class="bill-info-label">Status</span>
                    <span class="status-badge ${bill.status}">
                        ${bill.status === 'paid' ? '✓ Lunas' : '⏳ Belum Lunas'}
                    </span>
                </div>

                ${bill.status === 'unpaid' ? `
                    <button class="btn-pay" onclick="app.processSingleTuitionPayment('${nim}', ${bill.id}, ${bill.amount})">
                        <i class="fas fa-lock"></i> Bayar Tagihan Ini
                    </button>
                ` : ''}
            </div>
        `;
    }

    updateTuitionTotal() {
        const checkboxes = document.querySelectorAll('.tuition-checkbox:checked');
        let total = 0;
        checkboxes.forEach(cb => {
            total += parseInt(cb.dataset.amount);
        });
        
        const totalDisplay = document.getElementById('totalSelected');
        const payBtn = document.getElementById('payTuitionBtn');
        
        if (totalDisplay) totalDisplay.textContent = AppUtils.formatCurrency(total);
        if (payBtn) payBtn.disabled = checkboxes.length === 0;
    }

    async processTuitionPayment(nim) {
        const checkboxes = document.querySelectorAll('.tuition-checkbox:checked');
        if (checkboxes.length === 0) {
            AppUtils.showToast('Pilih cicilan yang ingin dibayar', 'warning');
            return;
        }

        const selectedIds = Array.from(checkboxes).map(cb => parseInt(cb.dataset.id));
        const total = Array.from(checkboxes).reduce((sum, cb) => sum + parseInt(cb.dataset.amount), 0);

        const loading = AppUtils.showLoading('Memproses pembayaran SPP...');
        await this.delay(2000);

        const transaction = {
            id: AppUtils.generateTransactionId('SPP'),
            type: 'spp',
            customerId: nim,
            amount: total,
            date: new Date().toISOString(),
            status: 'success',
            paymentMethod: 'virtualAccount',
            vaNumber: AppUtils.generateVANumber('Mandiri', nim),
            bankName: 'Mandiri',
            description: `Pembayaran SPP - ${selectedIds.length} cicilan`,
            installments: selectedIds
        };

        AppUtils.saveTransaction(transaction);
        AppUtils.hideLoading(loading);
        this.showSimpleSuccessModal(transaction);
        AppUtils.showToast('Pembayaran SPP berhasil!', 'success');
    }

    async processSingleTuitionPayment(nim, billId, amount) {
        const loading = AppUtils.showLoading('Memproses pembayaran...');
        await this.delay(2000);

        const transaction = {
            id: AppUtils.generateTransactionId('SPP'),
            type: 'spp',
            customerId: nim,
            amount: amount,
            date: new Date().toISOString(),
            status: 'success',
            paymentMethod: 'virtualAccount',
            vaNumber: AppUtils.generateVANumber('Mandiri', nim),
            bankName: 'Mandiri',
            description: `Pembayaran SPP - Cicilan #${billId}`
        };

        AppUtils.saveTransaction(transaction);
        AppUtils.hideLoading(loading);
        this.showSimpleSuccessModal(transaction);
        AppUtils.showToast('Pembayaran berhasil!', 'success');
    }

    // ==================== TOP UP ====================
    initTopUp() {
        this.currentTab = 'pulsa';
        this.renderProviderGrid();
        this.renderNominalButtons();
        this.setupTopUpForm();
    }

    renderProviderGrid() {
        const container = document.getElementById('providerGrid');
        if (!container) return;

        container.innerHTML = Object.entries(billData.providers).map(([key, provider]) => `
            <div class="provider-card" data-provider="${key}" onclick="app.selectProvider('${key}')">
                <span class="provider-icon" style="color: ${provider.color};">
                    <i class="fas ${provider.logo}"></i>
                </span>
                <span class="provider-name">${provider.name}</span>
            </div>
        `).join('');
    }

    selectProvider(key) {
        this.selectedProvider = key;
        
        document.querySelectorAll('.provider-card').forEach(card => {
            card.classList.remove('selected');
            if (card.dataset.provider === key) {
                card.classList.add('selected');
            }
        });

        if (this.currentTab === 'data') {
            this.renderDataPackages();
        }

        this.updateTopUpPreview();
        this.updateTopUpSubmitButton();
    }

    renderNominalButtons() {
        const container = document.getElementById('nominalGrid');
        if (!container) return;

        container.innerHTML = billData.pulsaNominals.map(nominal => `
            <button type="button" class="nominal-btn" data-nominal="${nominal}" 
                onclick="app.selectNominal(${nominal}, this)">
                ${AppUtils.formatCurrency(nominal)}
            </button>
        `).join('');
    }

    selectNominal(nominal, element) {
        this.selectedNominal = nominal;
        document.getElementById('customNominal').value = '';
        
        document.querySelectorAll('.nominal-btn').forEach(b => b.classList.remove('selected'));
        element.classList.add('selected');
        
        this.updateTopUpPreview();
        this.updateTopUpSubmitButton();
    }

    renderDataPackages() {
        const container = document.getElementById('dataPackages');
        if (!container) return;

        if (!this.selectedProvider || !billData.dataPackages[this.selectedProvider]) {
            container.innerHTML = `
                <div style="text-align: center; padding: 30px; color: var(--text-muted);">
                    <i class="fas fa-info-circle" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>
                    <p>Pilih provider terlebih dahulu</p>
                </div>
            `;
            return;
        }

        const packages = billData.dataPackages[this.selectedProvider];
        const provider = billData.providers[this.selectedProvider];

        container.innerHTML = `
            <div class="section-label">
                <i class="fas fa-wifi me-2" style="color: #10b981;"></i>
                Paket Data ${provider.name}
            </div>
            <div class="package-grid">
                ${packages.map(pkg => `
                    <div class="package-card" onclick="app.selectPackage(this)" 
                        data-package='${JSON.stringify(pkg)}'>
                        <div class="package-info">
                            <h4>${pkg.name}</h4>
                            <span>${pkg.quota} • ${pkg.validity}</span>
                        </div>
                        <div class="package-price">${AppUtils.formatCurrency(pkg.price)}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    selectPackage(element) {
        document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
        element.classList.add('selected');
        
        this.selectedPackage = JSON.parse(element.dataset.package);
        this.updateTopUpPreview();
        this.updateTopUpSubmitButton();
    }

    setupTopUpForm() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentTab = btn.dataset.tab;
                
                document.getElementById('pulsaForm').style.display = this.currentTab === 'pulsa' ? 'block' : 'none';
                document.getElementById('dataForm').style.display = this.currentTab === 'data' ? 'block' : 'none';
                
                if (this.currentTab === 'data') {
                    this.renderDataPackages();
                }
            });
        });

        // Phone input listener
        const phoneInput = document.getElementById('phoneNumber');
        if (phoneInput) {
            phoneInput.addEventListener('input', () => {
                const phone = phoneInput.value.trim();
                if (phone.length >= 4) {
                    this.detectAndShowProvider(phone);
                }
                this.updateTopUpPreview();
                this.updateTopUpSubmitButton();
            });
        }

        // Custom nominal listener
        const customNominal = document.getElementById('customNominal');
        if (customNominal) {
            customNominal.addEventListener('input', () => {
                const value = parseInt(customNominal.value);
                if (value >= 5000) {
                    this.selectedNominal = value;
                    document.querySelectorAll('.nominal-btn').forEach(b => b.classList.remove('selected'));
                } else {
                    this.selectedNominal = null;
                }
                this.updateTopUpPreview();
                this.updateTopUpSubmitButton();
            });
        }

        // Form submission
        const form = document.getElementById('topUpForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.currentTab === 'pulsa') {
                    this.processTopUp();
                }
            });
        }
    }

    detectAndShowProvider(phone) {
        const detected = AppUtils.detectProvider(phone);
        const detectedDiv = document.getElementById('detectedProvider');
        
        if (detected && billData.providers[detected]) {
            const provider = billData.providers[detected];
            if (detectedDiv) {
                detectedDiv.style.display = 'flex';
                detectedDiv.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <span>Terdeteksi: <strong>${provider.name}</strong></span>
                    <button onclick="app.selectProvider('${detected}')" 
                        style="margin-left:auto;background:rgba(16,185,129,0.2);border:1px solid #10b981;color:#10b981;padding:4px 12px;border-radius:6px;cursor:pointer;font-size:0.8rem;">
                        Pilih
                    </button>
                `;
            }
            
            if (!this.selectedProvider) {
                this.selectProvider(detected);
            }
        }
    }

    updateTopUpPreview() {
        const phone = document.getElementById('phoneNumber')?.value.trim() || '';
        const providerName = this.selectedProvider ? billData.providers[this.selectedProvider].name : '-';
        
        if (this.currentTab === 'pulsa') {
            const previewCard = document.getElementById('previewCard');
            if (!previewCard) return;

            const adminFee = 1500;
            const nominal = this.selectedNominal || 0;
            const total = nominal + adminFee;

            document.getElementById('previewPhone').textContent = phone || '-';
            document.getElementById('previewProvider').textContent = providerName;
            document.getElementById('previewNominal').textContent = nominal > 0 ? AppUtils.formatCurrency(nominal) : '-';
            document.getElementById('previewTotal').textContent = nominal > 0 ? AppUtils.formatCurrency(total) : '-';

            if (phone && providerName !== '-' && nominal > 0) {
                previewCard.classList.add('show');
            } else {
                previewCard.classList.remove('show');
            }
        } else {
            const previewCard = document.getElementById('dataPreviewCard');
            if (!previewCard) return;

            document.getElementById('dataPreviewPhone').textContent = phone || '-';
            document.getElementById('dataPreviewProvider').textContent = providerName;
            document.getElementById('dataPreviewPackage').textContent = this.selectedPackage ? this.selectedPackage.name : '-';
            document.getElementById('dataPreviewQuota').textContent = this.selectedPackage ? this.selectedPackage.quota : '-';
            document.getElementById('dataPreviewValidity').textContent = this.selectedPackage ? this.selectedPackage.validity : '-';
            document.getElementById('dataPreviewPrice').textContent = this.selectedPackage ? AppUtils.formatCurrency(this.selectedPackage.price) : '-';

            if (phone && providerName !== '-' && this.selectedPackage) {
                previewCard.classList.add('show');
            } else {
                previewCard.classList.remove('show');
            }
        }
    }

    updateTopUpSubmitButton() {
        const phone = document.getElementById('phoneNumber')?.value.trim() || '';
        const validation = AppUtils.validatePhone(phone);
        
        if (this.currentTab === 'pulsa') {
            const btn = document.getElementById('submitBtn');
            if (btn) {
                btn.disabled = !(validation.valid && this.selectedProvider && this.selectedNominal && this.selectedNominal >= 5000);
            }
        } else {
            const btn = document.getElementById('dataSubmitBtn');
            if (btn) {
                btn.disabled = !(validation.valid && this.selectedProvider && this.selectedPackage);
            }
        }
    }

    async processTopUp() {
        const phone = document.getElementById('phoneNumber')?.value.trim();
        const validation = AppUtils.validatePhone(phone);
        
        if (!validation.valid) {
            AppUtils.showToast(validation.message, 'error');
            return;
        }
        
        if (!this.selectedProvider) {
            AppUtils.showToast('Pilih provider terlebih dahulu', 'warning');
            return;
        }
        
        if (!this.selectedNominal || this.selectedNominal < 5000) {
            AppUtils.showToast('Pilih nominal pulsa minimal Rp 5.000', 'warning');
            return;
        }

        const adminFee = 1500;
        const total = this.selectedNominal + adminFee;

        const loading = AppUtils.showLoading('Memproses pengisian pulsa...');
        await this.delay(2000);

        const transaction = {
            id: AppUtils.generateTransactionId('PULSA'),
            type: 'pulsa',
            customerId: phone,
            amount: total,
            date: new Date().toISOString(),
            status: 'success',
            paymentMethod: 'qris',
            description: `Pulsa ${billData.providers[this.selectedProvider].name} - ${phone}`,
            details: {
                phone: phone,
                provider: this.selectedProvider,
                providerName: billData.providers[this.selectedProvider].name,
                nominal: this.selectedNominal,
                adminFee: adminFee
            }
        };

        AppUtils.saveTransaction(transaction);
        AppUtils.hideLoading(loading);
        this.showSuccessModal(transaction);
        AppUtils.showToast('Pengisian pulsa berhasil!', 'success');
        this.resetTopUpForm();
    }

    async processDataPackage() {
        const phone = document.getElementById('phoneNumber')?.value.trim();
        const validation = AppUtils.validatePhone(phone);
        
        if (!validation.valid) {
            AppUtils.showToast(validation.message, 'error');
            return;
        }
        
        if (!this.selectedProvider) {
            AppUtils.showToast('Pilih provider terlebih dahulu', 'warning');
            return;
        }
        
        if (!this.selectedPackage) {
            AppUtils.showToast('Pilih paket data', 'warning');
            return;
        }

        const loading = AppUtils.showLoading('Memproses pembelian paket data...');
        await this.delay(2000);

        const transaction = {
            id: AppUtils.generateTransactionId('DATA'),
            type: 'data',
            customerId: phone,
            amount: this.selectedPackage.price,
            date: new Date().toISOString(),
            status: 'success',
            paymentMethod: 'qris',
            description: `Paket Data ${billData.providers[this.selectedProvider].name} - ${this.selectedPackage.name}`,
            details: {
                phone: phone,
                provider: this.selectedProvider,
                providerName: billData.providers[this.selectedProvider].name,
                package: this.selectedPackage.name,
                quota: this.selectedPackage.quota,
                validity: this.selectedPackage.validity,
                price: this.selectedPackage.price
            }
        };

        AppUtils.saveTransaction(transaction);
        AppUtils.hideLoading(loading);
        this.showSuccessModal(transaction);
        AppUtils.showToast('Pembelian paket data berhasil!', 'success');
        this.resetTopUpForm();
    }

    resetTopUpForm() {
        const phoneInput = document.getElementById('phoneNumber');
        const customNominal = document.getElementById('customNominal');
        const detectedDiv = document.getElementById('detectedProvider');
        
        if (phoneInput) phoneInput.value = '';
        if (customNominal) customNominal.value = '';
        if (detectedDiv) detectedDiv.style.display = 'none';
        
        this.selectedNominal = null;
        this.selectedPackage = null;
        
        document.querySelectorAll('.nominal-btn').forEach(b => b.classList.remove('selected'));
        document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
        
        const previewCard = document.getElementById('previewCard');
        const dataPreviewCard = document.getElementById('dataPreviewCard');
        if (previewCard) previewCard.classList.remove('show');
        if (dataPreviewCard) dataPreviewCard.classList.remove('show');
        
        this.updateTopUpSubmitButton();
    }

    // ==================== TRANSACTION HISTORY ====================
    initTransactionHistory() {
        this.renderTransactionHistory();
        this.setupHistoryFilters();
    }

    renderTransactionHistory() {
        const allTransactions = AppUtils.getTransactions();
        
        let filteredTransactions = allTransactions;
        if (this.currentFilter !== 'all') {
            filteredTransactions = allTransactions.filter(t => t.type === this.currentFilter);
        }

        filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

        const totalPages = Math.ceil(filteredTransactions.length / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + this.itemsPerPage);

        this.updateHistoryStats(allTransactions, filteredTransactions);

        const tbody = document.getElementById('transactionTableBody');
        const emptyState = document.getElementById('emptyState');
        const pagination = document.getElementById('pagination');

        if (filteredTransactions.length === 0) {
            if (tbody) tbody.innerHTML = '';
            if (emptyState) emptyState.style.display = 'block';
            if (pagination) pagination.innerHTML = '';
        } else {
            if (emptyState) emptyState.style.display = 'none';
            
            if (tbody) {
                tbody.innerHTML = paginatedTransactions.map(trx => `
                    <tr>
                        <td><span class="tx-id">${trx.id}</span></td>
                        <td>${AppUtils.formatDateTime(trx.date)}</td>
                        <td><span class="type-badge ${trx.type}">${trx.type.toUpperCase()}</span></td>
                        <td>${trx.description}</td>
                        <td><span class="tx-amount">${AppUtils.formatCurrency(trx.amount)}</span></td>
                        <td>${this.getPaymentMethodLabel(trx.paymentMethod)}</td>
                        <td><span class="status-badge ${trx.status}">${trx.status === 'success' ? 'Sukses' : 'Gagal'}</span></td>
                        <td>
                            <button class="btn-detail" onclick="app.showTransactionDetail('${trx.id}')">
                                <i class="fas fa-eye"></i> Detail
                            </button>
                        </td>
                    </tr>
                `).join('');
            }

            if (pagination && totalPages > 1) {
                pagination.innerHTML = this.renderPagination(totalPages);
            } else if (pagination) {
                pagination.innerHTML = '';
            }
        }
    }

    updateHistoryStats(allTransactions, filteredTransactions) {
        const now = new Date();
        const thisMonthTx = filteredTransactions.filter(t => {
            const date = new Date(t.date);
            return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        });

        const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
        const successCount = filteredTransactions.filter(t => t.status === 'success').length;

        const statElements = {
            'statTotalTx': filteredTransactions.length,
            'statSuccess': successCount,
            'statTotalAmount': AppUtils.formatCurrency(totalAmount),
            'statThisMonth': thisMonthTx.length
        };

        Object.entries(statElements).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        });
    }

    renderPagination(totalPages) {
        let html = `
            <button class="page-btn" onclick="app.changePage(${this.currentPage - 1})" 
                ${this.currentPage === 1 ? 'disabled' : ''}>
                <i class="fas fa-chevron-left"></i>
            </button>
        `;

        for (let i = 1; i <= totalPages; i++) {
            html += `
                <button class="page-btn ${i === this.currentPage ? 'active' : ''}" 
                    onclick="app.changePage(${i})">${i}</button>
            `;
        }

        html += `
            <button class="page-btn" onclick="app.changePage(${this.currentPage + 1})" 
                ${this.currentPage === totalPages ? 'disabled' : ''}>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

        return html;
    }

    setupHistoryFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.currentPage = 1;
                this.renderTransactionHistory();
            });
        });
    }

    changePage(page) {
        this.currentPage = page;
        this.renderTransactionHistory();
        document.querySelector('.table-card')?.scrollIntoView({ behavior: 'smooth' });
    }

    getPaymentMethodLabel(method) {
        const labels = {
            'virtualAccount': '🏦 VA',
            'qris': '📱 QRIS',
            'teller': '🏪 Teller'
        };
        return labels[method] || method;
    }

    showTransactionDetail(transactionId) {
        const transactions = AppUtils.getTransactions();
        const trx = transactions.find(t => t.id === transactionId);
        
        if (!trx) {
            AppUtils.showToast('Transaksi tidak ditemukan', 'error');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';

        let additionalDetails = '';
        if (trx.vaNumber) {
            additionalDetails += `
                <div class="detail-row">
                    <span class="detail-label">Nomor VA</span>
                    <span class="detail-value" style="font-family: monospace; color: #22d3ee;">${trx.vaNumber}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Bank</span>
                    <span class="detail-value">${trx.bankName || '-'}</span>
                </div>
            `;
        }
        
        if (trx.tellerCode) {
            additionalDetails += `
                <div class="detail-row">
                    <span class="detail-label">Kode Pembayaran</span>
                    <span class="detail-value" style="font-family: monospace; color: #22d3ee;">${trx.tellerCode}</span>
                </div>
            `;
        }

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">
                        <i class="fas fa-receipt me-2" style="color: #22d3ee;"></i>
                        Detail Transaksi
                    </h3>
                    <button class="btn-close-modal" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                
                <div class="detail-row">
                    <span class="detail-label">ID Transaksi</span>
                    <span class="detail-value" style="font-family: monospace;">${trx.id}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Tanggal</span>
                    <span class="detail-value">${AppUtils.formatDateTime(trx.date)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Tipe</span>
                    <span class="detail-value"><span class="type-badge ${trx.type}">${trx.type.toUpperCase()}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Deskripsi</span>
                    <span class="detail-value">${trx.description}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Jumlah</span>
                    <span class="detail-value" style="color: #22d3ee; font-weight: 600; font-size: 1.1rem;">
                        ${AppUtils.formatCurrency(trx.amount)}
                    </span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Metode</span>
                    <span class="detail-value">${this.getPaymentMethodLabel(trx.paymentMethod)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status</span>
                    <span class="detail-value">
                        <span class="status-badge ${trx.status}">${trx.status === 'success' ? 'Sukses' : 'Gagal'}</span>
                    </span>
                </div>
                ${additionalDetails}
                
                <button onclick="this.closest('.modal-overlay').remove(); window.print();" style="
                    width: 100%; padding: 12px; background: rgba(34,211,238,0.1);
                    border: 1px solid rgba(34,211,238,0.2); border-radius: 10px;
                    color: #22d3ee; cursor: pointer; margin-top: 20px; font-size: 0.9rem;">
                    <i class="fas fa-print me-2"></i> Cetak Detail
                </button>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    clearHistory() {
        if (confirm('Apakah Anda yakin ingin menghapus semua riwayat transaksi? Tindakan ini tidak dapat dibatalkan.')) {
            AppUtils.clearTransactions();
            this.currentFilter = 'all';
            this.currentPage = 1;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            const allBtn = document.querySelector('[data-filter="all"]');
            if (allBtn) allBtn.classList.add('active');
            this.renderTransactionHistory();
            AppUtils.showToast('Riwayat transaksi berhasil dihapus', 'success');
        }
    }

    exportTransactions() {
        const transactions = AppUtils.getTransactions();
        
        if (transactions.length === 0) {
            AppUtils.showToast('Tidak ada data untuk diexport', 'warning');
            return;
        }

        let csv = 'ID Transaksi,Tanggal,Tipe,Deskripsi,Jumlah,Metode,Status\n';
        transactions.forEach(trx => {
            csv += `"${trx.id}","${AppUtils.formatDateTime(trx.date)}","${trx.type}","${trx.description}","${trx.amount}","${trx.paymentMethod}","${trx.status}"\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `riwayat-transaksi-bayarbayar-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);

        AppUtils.showToast('Data berhasil diexport ke CSV', 'success');
    }

    // ==================== PROFILE ====================
    initProfile() {
        this.renderProfile();
        this.updateThemeIcon();
    }

    renderProfile() {
        const user = this.currentUser;
        const container = document.getElementById('profileCard');
        if (!container || !user) return;

        container.innerHTML = `
            <div class="profile-header">
                <div class="profile-avatar-large">${user.avatar}</div>
                <div>
                    <div class="profile-name">${user.name}</div>
                    <span class="profile-type ${user.memberType.toLowerCase()}">${user.memberType}</span>
                </div>
            </div>
            <div class="info-grid">
                <div class="info-item">
                    <div class="info-label">Email</div>
                    <div class="info-value">${user.email}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">No. Telepon</div>
                    <div class="info-value">${user.phone}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">NIM</div>
                    <div class="info-value">${user.nim || '-'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Fakultas</div>
                    <div class="info-value">${user.faculty || '-'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Jurusan</div>
                    <div class="info-value">${user.department || '-'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Alamat</div>
                    <div class="info-value">${user.address || '-'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Saldo</div>
                    <div class="info-value" style="color: #22d3ee;">${AppUtils.formatCurrency(user.balance)}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Member Sejak</div>
                    <div class="info-value">${AppUtils.formatDate(user.memberSince)}</div>
                </div>
            </div>
            <button class="btn-edit" onclick="app.showEditProfileModal()">
                <i class="fas fa-edit me-2"></i>Edit Profil
            </button>
        `;
    }

    showEditProfileModal() {
        const user = this.currentUser;
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <h3 style="color: white; margin-bottom: 20px;">
                    <i class="fas fa-edit me-2" style="color: #22d3ee;"></i>Edit Profil
                </h3>
                <div class="form-group">
                    <label class="form-label">Nama</label>
                    <input class="form-input" id="editName" value="${user.name}">
                </div>
                <div class="form-group">
                    <label class="form-label">Telepon</label>
                    <input class="form-input" id="editPhone" value="${user.phone}">
                </div>
                <div class="form-group">
                    <label class="form-label">Alamat</label>
                    <input class="form-input" id="editAddress" value="${user.address || ''}">
                </div>
                <button class="btn-login" onclick="app.saveProfile()" style="margin-bottom: 10px;">
                    Simpan Perubahan
                </button>
                <button onclick="this.closest('.modal-overlay').remove()" style="
                    width: 100%; padding: 10px; background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2); border-radius: 10px;
                    color: white; cursor: pointer;">
                    Batal
                </button>
            </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    saveProfile() {
        const updates = {
            name: document.getElementById('editName')?.value || this.currentUser.name,
            phone: document.getElementById('editPhone')?.value || this.currentUser.phone,
            address: document.getElementById('editAddress')?.value || this.currentUser.address
        };

        const result = AppUtils.updateProfile(this.currentUser.email, updates);
        if (result.success) {
            this.currentUser = result.user;
            this.renderProfile();
            this.updateUserInfo();
            document.querySelector('.modal-overlay')?.remove();
            AppUtils.showToast('Profil berhasil diperbarui!', 'success');
        } else {
            AppUtils.showToast('Gagal memperbarui profil', 'error');
        }
    }

    // ==================== HELP/FAQ ====================
    initHelp() {
        this.renderFAQ(billData.faq);
        this.updateThemeIcon();
    }

    renderFAQ(faqData) {
        const container = document.getElementById('faqList');
        if (!container) return;

        container.innerHTML = faqData.map((faq, index) => `
            <div class="faq-item" data-index="${index}">
                <div class="faq-question" onclick="app.toggleFAQ(${index})">
                    <span>${faq.question}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">
                    <div class="faq-answer-content">${faq.answer.replace(/\n/g, '<br>')}</div>
                </div>
            </div>
        `).join('');
    }

    toggleFAQ(index) {
        const items = document.querySelectorAll('.faq-item');
        items.forEach((item, i) => {
            if (i === index) {
                item.classList.toggle('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    filterFAQ() {
        const query = document.getElementById('faqSearch')?.value.toLowerCase() || '';
        const items = document.querySelectorAll('.faq-item');
        
        items.forEach(item => {
            const question = item.querySelector('.faq-question span')?.textContent.toLowerCase() || '';
            const answer = item.querySelector('.faq-answer-content')?.textContent.toLowerCase() || '';
            
            if (question.includes(query) || answer.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // ==================== LOGIN ====================
    initLogin() {
        if (AppUtils.isLoggedIn()) {
            window.location.href = 'dashboard.html';
            return;
        }

        const form = document.getElementById('loginForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Demo account quick login
        document.querySelectorAll('.demo-account').forEach(account => {
            account.addEventListener('click', () => {
                const email = account.dataset.email;
                const emailInput = document.getElementById('email');
                const passwordInput = document.getElementById('password');
                
                if (emailInput) emailInput.value = email;
                if (passwordInput) {
                    passwordInput.value = billData.users[email]?.password || '';
                }
                
                form?.dispatchEvent(new Event('submit'));
            });
        });

        // Password toggle
        const toggleBtn = document.getElementById('togglePassword');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const passwordInput = document.getElementById('password');
                if (passwordInput) {
                    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                    passwordInput.setAttribute('type', type);
                    toggleBtn.querySelector('i').classList.toggle('fa-eye');
                    toggleBtn.querySelector('i').classList.toggle('fa-eye-slash');
                }
            });
        }
    }

    handleLogin() {
        const email = document.getElementById('email')?.value.trim();
        const password = document.getElementById('password')?.value.trim();
        const rememberMe = document.getElementById('rememberMe')?.checked || false;

        if (!email) {
            AppUtils.showToast('Email tidak boleh kosong', 'error');
            return;
        }

        if (!password) {
            AppUtils.showToast('Password tidak boleh kosong', 'error');
            return;
        }

        const user = billData.users[email];
        
        if (user && user.password === password) {
            const userData = {
                ...user,
                lastLogin: new Date().toISOString(),
                rememberMe: rememberMe
            };
            
            // Remove password from stored data
            delete userData.password;
            
            AppUtils.saveUser(userData);
            AppUtils.showToast('Login berhasil!', 'success');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 500);
        } else {
            AppUtils.showToast('Email atau password salah', 'error');
        }
    }

    showForgotPasswordModal() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 400px;">
                <h3 style="color: white; margin-bottom: 20px;">
                    <i class="fas fa-key me-2" style="color: #22d3ee;"></i>
                    Lupa Password
                </h3>
                <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-bottom: 20px;">
                    Masukkan email terdaftar Anda. Password baru akan dikirimkan ke email tersebut.
                </p>
                <div class="form-group">
                    <label class="form-label">Email Terdaftar</label>
                    <input type="email" class="form-input" id="resetEmail" placeholder="Masukkan email Anda">
                </div>
                <div id="resetMessage" style="margin-bottom: 15px; display: none;"></div>
                <button class="btn-login" onclick="app.resetPassword()" style="margin-bottom: 10px;">
                    <i class="fas fa-paper-plane me-2"></i> Kirim Password Baru
                </button>
                <button onclick="this.closest('.modal-overlay').remove()" style="
                    width: 100%; padding: 10px; background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2); border-radius: 10px;
                    color: white; cursor: pointer;">
                    Batal
                </button>
            </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    resetPassword() {
        const email = document.getElementById('resetEmail')?.value.trim();
        const messageDiv = document.getElementById('resetMessage');
        
        if (!email) {
            if (messageDiv) {
                messageDiv.style.display = 'block';
                messageDiv.style.color = '#ef4444';
                messageDiv.textContent = 'Masukkan email terlebih dahulu';
            }
            return;
        }

        const btn = document.querySelector('.btn-login');
        if (btn) {
            btn.textContent = 'Mengirim...';
            btn.disabled = true;
        }

        setTimeout(() => {
            const result = AppUtils.resetPassword(email);
            
            if (messageDiv) {
                messageDiv.style.display = 'block';
                
                if (result.success) {
                    messageDiv.style.color = '#10b981';
                    messageDiv.innerHTML = `
                        <i class="fas fa-check-circle me-2"></i>
                        Password baru: <strong>${result.newPassword}</strong><br>
                        <small>Silakan gunakan password ini untuk login</small>
                    `;
                    document.getElementById('resetEmail').value = '';
                } else {
                    messageDiv.style.color = '#ef4444';
                    messageDiv.textContent = result.message;
                }
            }
            
            if (btn) {
                btn.textContent = 'Kirim Password Baru';
                btn.disabled = false;
            }
        }, 1500);
    }

    // ==================== SUCCESS MODALS ====================
    showSuccessModal(transaction) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';

        let paymentDetailsHTML = '';
        
        if (transaction.paymentMethod === 'virtualAccount') {
            paymentDetailsHTML = `
                <div class="va-box">
                    <div class="va-label">Nomor Virtual Account ${transaction.bankName}</div>
                    <div class="va-number">${transaction.vaNumber}</div>
                    <p style="color: rgba(255,255,255,0.5); font-size: 0.8rem; margin-top: 10px;">
                        Silakan transfer sebelum 24 jam
                    </p>
                </div>
            `;
        } else if (transaction.paymentMethod === 'qris') {
            paymentDetailsHTML = `
                <div class="qr-box">
                    <div id="qrcode"></div>
                </div>
                <p style="color: rgba(255,255,255,0.5); font-size: 0.85rem; margin-top: 10px;">
                    QR Code berlaku hingga: ${AppUtils.formatDateTime(transaction.qrExpiry)}
                </p>
            `;
        } else if (transaction.paymentMethod === 'teller') {
            paymentDetailsHTML = `
                <div class="teller-code">
                    <div class="va-label">Kode Pembayaran</div>
                    <div class="va-number">${transaction.tellerCode}</div>
                </div>
                <div style="text-align: left; color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-top: 10px;">
                    <p style="margin-bottom: 5px;"><strong>Lokasi Pembayaran:</strong></p>
                    <p>• Kantor Pos Jakarta Pusat (08:00-17:00)</p>
                    <p>• Seluruh gerai Indomaret (24 Jam)</p>
                    <p>• Seluruh gerai Alfamart (24 Jam)</p>
                </div>
            `;
        }

        const isTopUp = transaction.type === 'pulsa' || transaction.type === 'data';
        const successTitle = isTopUp ? 
            (transaction.type === 'pulsa' ? 'Pulsa Berhasil Dikirim!' : 'Paket Data Aktif!') : 
            'Pembayaran Berhasil!';

        modal.innerHTML = `
            <div class="modal-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                
                <h2 style="color: white; margin-bottom: 10px;">${successTitle}</h2>
                <p style="color: rgba(255,255,255,0.7); margin-bottom: 5px;">
                    ${transaction.description}
                </p>
                <h3 style="color: #22d3ee; font-size: 1.3rem; margin: 10px 0;">
                    ${AppUtils.formatCurrency(transaction.amount)}
                </h3>
                
                <p style="color: rgba(255,255,255,0.5); font-size: 0.85rem;">
                    ID Transaksi: ${transaction.id}
                </p>
                
                ${paymentDetailsHTML}
                
                <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                    <button onclick="window.print()" style="
                        padding: 12px 24px; background: rgba(255,255,255,0.1);
                        border: 1px solid rgba(255,255,255,0.2); border-radius: 10px;
                        color: white; cursor: pointer;">
                        <i class="fas fa-print me-2"></i> Cetak Struk
                    </button>
                    <button onclick="this.closest('.modal-overlay').remove()" style="
                        padding: 12px 24px; background: linear-gradient(135deg, #22d3ee, #2563eb);
                        border: none; border-radius: 10px; color: white; cursor: pointer;">
                        <i class="fas fa-check me-2"></i> Selesai
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    showSimpleSuccessModal(transaction) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2 style="color: white; margin-bottom: 10px;">Pembayaran Berhasil!</h2>
                <p style="color: rgba(255,255,255,0.7);">${transaction.description}</p>
                <h3 style="color: #22d3ee; margin: 15px 0;">${AppUtils.formatCurrency(transaction.amount)}</h3>
                <p style="color: rgba(255,255,255,0.5); font-size: 0.85rem;">ID: ${transaction.id}</p>
                <button onclick="this.closest('.modal-overlay').remove()" style="
                    padding: 12px 24px; background: linear-gradient(135deg, #22d3ee, #2563eb);
                    border: none; border-radius: 10px; color: white; cursor: pointer; margin-top: 15px;">
                    <i class="fas fa-check me-2"></i> Tutup
                </button>
            </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // ==================== UTILITY ====================
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ==================== GLOBAL APP INSTANCE ====================
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new BayarBayarApp();
});

// Make app globally accessible for onclick handlers
window.app = null;
document.addEventListener('DOMContentLoaded', () => {
    window.app = app;
});