// ==================== UTILITY FUNCTIONS (FULL) ====================
// File: js/utils.js
// Version: 2.0 - Complete Utility Functions

class AppUtils {
    
    // ==================== CURRENCY FORMATTING ====================
    
    /**
     * Format mata uang Rupiah
     * @param {number} amount - Jumlah uang
     * @returns {string} Format Rupiah (contoh: Rp 245.000)
     */
    static formatCurrency(amount) {
        if (amount === null || amount === undefined) return 'Rp 0';
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    /**
     * Format angka tanpa simbol mata uang
     * @param {number} amount - Jumlah uang
     * @returns {string} Format angka (contoh: 245.000)
     */
    static formatNumber(amount) {
        if (amount === null || amount === undefined) return '0';
        return new Intl.NumberFormat('id-ID').format(amount);
    }

    // ==================== DATE FORMATTING ====================
    
    /**
     * Format tanggal ke format Indonesia
     * @param {string} dateString - Tanggal dalam format YYYY-MM-DD atau ISO
     * @returns {string} Format tanggal Indonesia (contoh: 20 Februari 2026)
     */
    static formatDate(dateString) {
        if (!dateString) return '-';
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    /**
     * Format tanggal pendek
     * @param {string} dateString - Tanggal
     * @returns {string} Format pendek (contoh: 20/02/2026)
     */
    static formatDateShort(dateString) {
        if (!dateString) return '-';
        const options = { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit' 
        };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    /**
     * Format tanggal dan waktu lengkap
     * @param {string} dateString - Tanggal ISO
     * @returns {string} Format lengkap (contoh: 20 Februari 2026, 14:30)
     */
    static formatDateTime(dateString) {
        if (!dateString) return '-';
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    /**
     * Format waktu saja
     * @param {string} dateString - Tanggal ISO
     * @returns {string} Format waktu (contoh: 14:30)
     */
    static formatTime(dateString) {
        if (!dateString) return '-';
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        return new Date(dateString).toLocaleTimeString('id-ID', options);
    }

    /**
     * Format relative time (berapa lama yang lalu)
     * @param {string} dateString - Tanggal ISO
     * @returns {string} Relative time (contoh: 5 menit yang lalu)
     */
    static formatRelativeTime(dateString) {
        if (!dateString) return '-';
        
        const now = new Date();
        const date = new Date(dateString);
        const diff = now - date;
        
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);
        
        if (seconds < 60) return 'Baru saja';
        if (minutes < 60) return `${minutes} menit yang lalu`;
        if (hours < 24) return `${hours} jam yang lalu`;
        if (days < 30) return `${days} hari yang lalu`;
        if (months < 12) return `${months} bulan yang lalu`;
        return `${years} tahun yang lalu`;
    }

    /**
     * Dapatkan tanggal hari ini dalam format YYYY-MM-DD
     * @returns {string} Tanggal hari ini
     */
    static getToday() {
        return new Date().toISOString().split('T')[0];
    }

    /**
     * Dapatkan timestamp sekarang
     * @returns {string} ISO timestamp
     */
    static getNow() {
        return new Date().toISOString();
    }

    // ==================== ID GENERATION ====================
    
    /**
     * Generate ID Transaksi unik
     * @param {string} type - Jenis transaksi (PLN/PDAM/INET/PULSA/DATA/SPP/SEMINAR)
     * @returns {string} ID Transaksi (contoh: TRX-PLN-202602150001)
     */
    static generateTransactionId(type) {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        const timestamp = Date.now().toString().slice(-6);
        
        return `TRX-${type}-${year}${month}${day}${random}`;
    }

    /**
     * Generate Virtual Account Number
     * @param {string} bank - Nama bank
     * @param {string} customerId - ID Pelanggan
     * @returns {string} Nomor VA 16 digit
     */
    static generateVANumber(bank, customerId) {
        const bankCodes = {
            'BCA': '77888',
            'BNI': '88999',
            'Mandiri': '99000',
            'BRI': '66000',
            'CIMB Niaga': '55000',
            'Permata': '44000'
        };
        
        const bankCode = bankCodes[bank] || '00000';
        const timestamp = Date.now().toString().slice(-8);
        const randomCode = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        const cleanCustomerId = customerId.replace(/\D/g, '').slice(-6).padStart(6, '0');
        
        return `${bankCode}${cleanCustomerId}${timestamp}${randomCode}`;
    }

    /**
     * Generate kode pembayaran untuk teller
     * @returns {string} Kode pembayaran 16 karakter (format: XXXX-XXXX-XXXX-XXXX)
     */
    static generateTellerCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 16; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code.match(/.{1,4}/g).join('-');
    }

    /**
     * Generate kode referensi unik
     * @param {string} prefix - Prefix kode
     * @returns {string} Kode referensi
     */
    static generateReferenceCode(prefix = 'REF') {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `${prefix}-${timestamp}-${random}`;
    }

    /**
     * Generate UUID v4
     * @returns {string} UUID
     */
    static generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // ==================== VALIDATION ====================
    
    /**
     * Validasi nomor HP Indonesia
     * @param {string} phone - Nomor HP
     * @returns {Object} Hasil validasi {valid, phone, message}
     */
    static validatePhone(phone) {
        if (!phone || phone.trim() === '') {
            return { valid: false, message: 'Nomor HP tidak boleh kosong' };
        }
        
        const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
        
        // Cek apakah hanya berisi angka
        if (!/^\d+$/.test(cleanPhone)) {
            return { valid: false, message: 'Nomor HP hanya boleh berisi angka' };
        }
        
        // Cek prefix 08
        if (!cleanPhone.startsWith('08')) {
            return { valid: false, message: 'Nomor HP harus dimulai dengan 08' };
        }
        
        // Cek panjang
        if (cleanPhone.length < 10 || cleanPhone.length > 13) {
            return { valid: false, message: 'Nomor HP harus 10-13 digit' };
        }
        
        return { valid: true, phone: cleanPhone, message: 'Valid' };
    }

    /**
     * Deteksi provider berdasarkan prefix nomor HP
     * @param {string} phone - Nomor HP
     * @returns {string|null} Nama provider key atau null
     */
    static detectProvider(phone) {
        const cleanPhone = phone.replace(/\D/g, '');
        
        if (cleanPhone.length < 4) return null;
        
        const prefix4 = cleanPhone.substring(0, 4);
        
        for (const [provider, data] of Object.entries(billData.providers)) {
            if (data.prefixes.includes(prefix4)) {
                return provider;
            }
        }
        
        return null;
    }

    /**
     * Validasi NIM
     * @param {string} nim - Nomor Induk Mahasiswa
     * @returns {Object} Hasil validasi {valid, nim, message}
     */
    static validateNIM(nim) {
        if (!nim || nim.trim() === '') {
            return { valid: false, message: 'NIM tidak boleh kosong' };
        }
        
        const cleanNIM = nim.replace(/\D/g, '');
        
        if (!/^\d+$/.test(cleanNIM)) {
            return { valid: false, message: 'NIM hanya boleh berisi angka' };
        }
        
        if (cleanNIM.length !== 12) {
            return { valid: false, message: 'NIM harus 12 digit angka' };
        }
        
        return { valid: true, nim: cleanNIM, message: 'Valid' };
    }

    /**
     * Validasi nomor pelanggan berdasarkan tipe
     * @param {string} customerId - Nomor pelanggan
     * @param {string} type - Tipe (pln/pdam/internet/seminar)
     * @returns {Object} Hasil validasi
     */
    static validateCustomerId(customerId, type) {
        if (!customerId || customerId.trim() === '') {
            return { valid: false, message: 'Nomor pelanggan tidak boleh kosong' };
        }
        
        const trimmed = customerId.trim();
        
        switch(type) {
            case 'pln':
            case 'pdam':
                const clean = trimmed.replace(/\D/g, '');
                if (!/^\d+$/.test(clean)) {
                    return { valid: false, message: 'Nomor pelanggan hanya boleh berisi angka' };
                }
                if (clean.length < 8 || clean.length > 12) {
                    return { valid: false, message: 'Nomor pelanggan harus 8-12 digit angka' };
                }
                return { valid: true, id: clean, message: 'Valid' };
                
            case 'internet':
                if (trimmed.length < 8 || trimmed.length > 15) {
                    return { valid: false, message: 'Nomor pelanggan internet harus 8-15 karakter' };
                }
                return { valid: true, id: trimmed.toUpperCase(), message: 'Valid' };
                
            case 'seminar':
                if (trimmed.length < 5 || trimmed.length > 20) {
                    return { valid: false, message: 'Kode referensi harus 5-20 karakter' };
                }
                return { valid: true, id: trimmed.toUpperCase(), message: 'Valid' };
                
            default:
                return { valid: false, message: 'Tipe pelanggan tidak dikenal' };
        }
    }

    /**
     * Validasi email
     * @param {string} email - Alamat email
     * @returns {Object} Hasil validasi
     */
    static validateEmail(email) {
        if (!email || email.trim() === '') {
            return { valid: false, message: 'Email tidak boleh kosong' };
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return { valid: false, message: 'Format email tidak valid' };
        }
        
        return { valid: true, email: email.trim(), message: 'Valid' };
    }

    /**
     * Validasi password strength
     * @param {string} password - Password
     * @returns {Object} Hasil validasi
     */
    static validatePassword(password) {
        if (!password) {
            return { valid: false, message: 'Password tidak boleh kosong', strength: 0 };
        }
        
        let strength = 0;
        const messages = [];
        
        if (password.length >= 6) strength++;
        else messages.push('Minimal 6 karakter');
        
        if (password.length >= 8) strength++;
        
        if (/[A-Z]/.test(password)) strength++;
        else messages.push('Tambahkan huruf besar');
        
        if (/[0-9]/.test(password)) strength++;
        else messages.push('Tambahkan angka');
        
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        const strengthLabels = ['Sangat Lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat Kuat'];
        
        return {
            valid: password.length >= 6,
            strength: Math.min(strength, 5),
            label: strengthLabels[Math.min(strength - 1, 4)] || 'Sangat Lemah',
            message: messages.length > 0 ? messages.join(', ') : 'Password kuat'
        };
    }

    /**
     * Validasi nominal pembayaran
     * @param {number} amount - Nominal
     * @param {number} min - Minimal
     * @param {number} max - Maksimal
     * @returns {Object} Hasil validasi
     */
    static validateAmount(amount, min = 5000, max = 50000000) {
        const numAmount = parseInt(amount);
        
        if (isNaN(numAmount)) {
            return { valid: false, message: 'Nominal tidak valid' };
        }
        
        if (numAmount < min) {
            return { valid: false, message: `Nominal minimal ${this.formatCurrency(min)}` };
        }
        
        if (numAmount > max) {
            return { valid: false, message: `Nominal maksimal ${this.formatCurrency(max)}` };
        }
        
        return { valid: true, amount: numAmount, message: 'Valid' };
    }

    // ==================== STORAGE MANAGEMENT ====================
    
    /**
     * Simpan data ke localStorage
     * @param {string} key - Kunci
     * @param {*} value - Nilai (akan di-serialize ke JSON)
     */
    static setStorage(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            this.showToast('Gagal menyimpan data', 'error');
            return false;
        }
    }

    /**
     * Ambil data dari localStorage
     * @param {string} key - Kunci
     * @param {*} defaultValue - Nilai default jika tidak ditemukan
     * @returns {*} Nilai yang tersimpan atau default
     */
    static getStorage(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return defaultValue;
        }
    }

    /**
     * Hapus data dari localStorage
     * @param {string} key - Kunci
     */
    static removeStorage(key) {
        localStorage.removeItem(key);
    }

    /**
     * Cek apakah key ada di localStorage
     * @param {string} key - Kunci
     * @returns {boolean}
     */
    static hasStorage(key) {
        return localStorage.getItem(key) !== null;
    }

    /**
     * Simpan transaksi ke localStorage
     * @param {Object} transaction - Data transaksi
     */
    static saveTransaction(transaction) {
        const transactions = this.getTransactions();
        transactions.unshift(transaction);
        this.setStorage('bayarbayar_transactions', transactions);
    }

    /**
     * Ambil semua transaksi dari localStorage
     * @returns {Array} Daftar transaksi
     */
    static getTransactions() {
        return this.getStorage('bayarbayar_transactions', []);
    }

    /**
     * Hapus semua riwayat transaksi
     */
    static clearTransactions() {
        this.removeStorage('bayarbayar_transactions');
    }

    /**
     * Simpan data user ke localStorage
     * @param {Object} user - Data user (password akan dihapus)
     */
    static saveUser(user) {
        const safeUser = { ...user };
        delete safeUser.password; // Jangan simpan password di localStorage
        this.setStorage('bayarbayar_user', safeUser);
    }

    /**
     * Ambil data user dari localStorage
     * @returns {Object|null} Data user atau null
     */
    static getUser() {
        return this.getStorage('bayarbayar_user', null);
    }

    /**
     * Update data user yang sedang login
     * @param {string} email - Email user
     * @param {Object} updates - Data yang akan diupdate
     * @returns {Object} Hasil update
     */
    static updateProfile(email, updates) {
        const user = this.getUser();
        if (user && user.email === email) {
            const updatedUser = { ...user, ...updates };
            this.saveUser(updatedUser);
            
            // Update di data users juga
            if (billData.users && billData.users[email]) {
                billData.users[email] = { ...billData.users[email], ...updates };
            }
            
            return { success: true, user: updatedUser };
        }
        return { success: false, message: 'User tidak ditemukan' };
    }

    /**
     * Logout user
     */
    static logout() {
        this.removeStorage('bayarbayar_user');
       const currentPath = window.location.pathname;
    if (currentPath.includes('/pages/')) {
        window.location.href = '../index.html';
    } else {
        window.location.href = 'index.html';
    }
}

    /**
     * Cek apakah user sudah login
     * @returns {boolean}
     */
    static isLoggedIn() {
        return this.getUser() !== null;
    }

    // ==================== THEME MANAGEMENT ====================
    
    /**
     * Toggle Dark/Light Mode
     * @returns {string} Tema baru ('dark' atau 'light')
     */
    static toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        this.setStorage('bayarbayar_theme', newTheme);
        
        this.applyTheme(newTheme);
        return newTheme;
    }

    /**
     * Apply theme ke CSS variables
     * @param {string} theme - 'dark' atau 'light'
     */
    static applyTheme(theme) {
        const root = document.documentElement;
        
        if (theme === 'light') {
            root.style.setProperty('--dark-bg', '#f8fafc');
            root.style.setProperty('--glass-bg', 'rgba(0, 0, 0, 0.02)');
            root.style.setProperty('--glass-border', 'rgba(0, 0, 0, 0.1)');
            root.style.setProperty('--text-primary', '#1e293b');
            root.style.setProperty('--text-secondary', 'rgba(30, 41, 59, 0.8)');
            root.style.setProperty('--text-muted', 'rgba(30, 41, 59, 0.5)');
        } else {
            root.style.setProperty('--dark-bg', '#020617');
            root.style.setProperty('--glass-bg', 'rgba(255, 255, 255, 0.03)');
            root.style.setProperty('--glass-border', 'rgba(255, 255, 255, 0.08)');
            root.style.setProperty('--text-primary', '#ffffff');
            root.style.setProperty('--text-secondary', 'rgba(255, 255, 255, 0.8)');
            root.style.setProperty('--text-muted', 'rgba(255, 255, 255, 0.5)');
        }
    }

    /**
     * Get current theme
     * @returns {string} 'dark' atau 'light'
     */
    static getTheme() {
        return this.getStorage('bayarbayar_theme', 'dark');
    }

    /**
     * Initialize theme on page load
     */
    static initTheme() {
        const theme = this.getTheme();
        document.body.setAttribute('data-theme', theme);
        this.applyTheme(theme);
    }

    // ==================== PASSWORD MANAGEMENT ====================
    
    /**
     * Reset password (simulasi)
     * @param {string} email - Email terdaftar
     * @returns {Object} Hasil reset {success, message, newPassword}
     */
    static resetPassword(email) {
        if (!billData.users || !billData.users[email]) {
            return { success: false, message: 'Email tidak terdaftar dalam sistem' };
        }
        
        // Generate password baru
        const newPassword = 'reset' + Math.floor(Math.random() * 90000 + 10000);
        
        // Update password di data
        billData.users[email].password = newPassword;
        
        // Simpan log reset password
        const resetLogs = this.getStorage('bayarbayar_reset_logs', []);
        resetLogs.push({
            email: email,
            timestamp: this.getNow(),
            ipAddress: '127.0.0.1' // Simulasi
        });
        this.setStorage('bayarbayar_reset_logs', resetLogs);
        
        return { 
            success: true, 
            message: `Password baru telah dikirim ke ${email}`, 
            newPassword: newPassword 
        };
    }

    /**
     * Hash password sederhana (untuk simulasi)
     * @param {string} password - Password plain
     * @returns {string} Hashed password
     */
    static hashPassword(password) {
        // Simulasi hashing (tidak untuk production!)
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash |= 0;
        }
        return 'hashed_' + Math.abs(hash).toString(16);
    }

    // ==================== TOAST NOTIFICATIONS ====================
    
    /**
     * Tampilkan toast notification
     * @param {string} message - Pesan
     * @param {string} type - Tipe (success/error/warning/info)
     * @param {number} duration - Durasi dalam ms (default 3000)
     */
    static showToast(message, type = 'info', duration = 3000) {
        // Buat container jika belum ada
        let toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toastContainer';
            toastContainer.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                pointer-events: none;
            `;
            document.body.appendChild(toastContainer);
        }

        // Konfigurasi toast berdasarkan tipe
        const config = {
            success: {
                background: 'linear-gradient(135deg, #10b981, #059669)',
                icon: 'fa-check-circle'
            },
            error: {
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                icon: 'fa-times-circle'
            },
            warning: {
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                icon: 'fa-exclamation-triangle'
            },
            info: {
                background: 'linear-gradient(135deg, #22d3ee, #2563eb)',
                icon: 'fa-info-circle'
            }
        };

        const { background, icon } = config[type] || config.info;

        // Buat elemen toast
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.style.cssText = `
            background: ${background};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 300px;
            max-width: 450px;
            animation: slideInRight 0.3s ease;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            font-size: 0.9rem;
            pointer-events: auto;
            font-family: 'Segoe UI', system-ui, sans-serif;
        `;

        toast.innerHTML = `
            <i class="fas ${icon}" style="font-size: 1.2rem; flex-shrink: 0;"></i>
            <span style="flex: 1;">${message}</span>
            <button onclick="this.parentElement.remove()" style="
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                opacity: 0.7;
                font-size: 1.2rem;
                padding: 0;
                line-height: 1;
                flex-shrink: 0;
            ">×</button>
        `;

        toastContainer.appendChild(toast);

        // Hapus setelah durasi
        setTimeout(() => {
            if (toast.parentElement) {
                toast.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => {
                    if (toast.parentElement) {
                        toast.remove();
                    }
                }, 300);
            }
        }, duration);
    }

    // ==================== LOADING STATE ====================
    
    /**
     * Tampilkan loading overlay
     * @param {string} message - Pesan loading
     * @returns {HTMLElement} Elemen overlay loading
     */
    static showLoading(message = 'Memproses...') {
        // Hapus loading yang sudah ada
        this.hideLoading();
        
        const overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.id = 'loadingOverlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9998;
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        `;

        overlay.innerHTML = `
            <div style="
                background: rgba(2, 6, 23, 0.95);
                padding: 40px 50px;
                border-radius: 20px;
                text-align: center;
                border: 1px solid rgba(34, 211, 238, 0.2);
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            ">
                <div class="spinner-border-custom" style="
                    width: 48px;
                    height: 48px;
                    border: 3px solid rgba(34, 211, 238, 0.2);
                    border-top: 3px solid #22d3ee;
                    border-radius: 50%;
                    animation: spin 0.8s linear infinite;
                    margin: 0 auto 16px;
                "></div>
                <p style="color: white; margin: 0; font-size: 1rem; font-weight: 500;">${message}</p>
            </div>
        `;

        document.body.appendChild(overlay);
        return overlay;
    }

    /**
     * Sembunyikan loading overlay
     * @param {HTMLElement} overlay - Elemen overlay (opsional)
     */
    static hideLoading(overlay) {
        if (overlay) {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (overlay.parentElement) {
                    overlay.remove();
                }
            }, 300);
        } else {
            // Hapus semua loading overlay
            const overlays = document.querySelectorAll('#loadingOverlay');
            overlays.forEach(o => {
                o.style.opacity = '0';
                o.style.transition = 'opacity 0.3s ease';
                setTimeout(() => {
                    if (o.parentElement) {
                        o.remove();
                    }
                }, 300);
            });
        }
    }

    // ==================== MODAL UTILITIES ====================
    
    /**
     * Tampilkan modal konfirmasi
     * @param {string} title - Judul modal
     * @param {string} message - Pesan
     * @param {Function} onConfirm - Callback saat konfirmasi
     * @param {Function} onCancel - Callback saat batal
     */
    static showConfirmModal(title, message, onConfirm, onCancel) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
        `;

        modal.innerHTML = `
            <div style="
                background: linear-gradient(135deg, #111827, #020617);
                border: 1px solid rgba(34, 211, 238, 0.3);
                border-radius: 24px;
                padding: 35px;
                max-width: 450px;
                width: 90%;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            ">
                <div style="
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: rgba(245, 158, 11, 0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                ">
                    <i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: #f59e0b;"></i>
                </div>
                <h3 style="color: white; margin-bottom: 10px;">${title}</h3>
                <p style="color: rgba(255,255,255,0.7); margin-bottom: 25px;">${message}</p>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button class="btn-cancel-modal" style="
                        padding: 12px 24px;
                        background: rgba(255,255,255,0.1);
                        border: 1px solid rgba(255,255,255,0.2);
                        border-radius: 10px;
                        color: white;
                        cursor: pointer;
                    ">Batal</button>
                    <button class="btn-confirm-modal" style="
                        padding: 12px 24px;
                        background: linear-gradient(135deg, #22d3ee, #2563eb);
                        border: none;
                        border-radius: 10px;
                        color: white;
                        cursor: pointer;
                    ">Konfirmasi</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Event listeners
        modal.querySelector('.btn-confirm-modal').addEventListener('click', () => {
            modal.remove();
            if (onConfirm) onConfirm();
        });

        modal.querySelector('.btn-cancel-modal').addEventListener('click', () => {
            modal.remove();
            if (onCancel) onCancel();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                if (onCancel) onCancel();
            }
        });
    }

    /**
     * Tampilkan modal alert
     * @param {string} title - Judul
     * @param {string} message - Pesan
     * @param {string} type - Tipe (success/error/warning/info)
     */
    static showAlertModal(title, message, type = 'info') {
        const colors = {
            success: { bg: 'rgba(16, 185, 129, 0.2)', color: '#10b981', icon: 'fa-check-circle' },
            error: { bg: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', icon: 'fa-times-circle' },
            warning: { bg: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', icon: 'fa-exclamation-triangle' },
            info: { bg: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee', icon: 'fa-info-circle' }
        };

        const { bg, color, icon } = colors[type] || colors.info;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            backdrop-filter: blur(10px);
        `;

        modal.innerHTML = `
            <div style="
                background: linear-gradient(135deg, #111827, #020617);
                border: 1px solid ${color}40;
                border-radius: 24px;
                padding: 35px;
                max-width: 400px;
                width: 90%;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            ">
                <div style="
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: ${bg};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                ">
                    <i class="fas ${icon}" style="font-size: 2rem; color: ${color};"></i>
                </div>
                <h3 style="color: white; margin-bottom: 10px;">${title}</h3>
                <p style="color: rgba(255,255,255,0.7); margin-bottom: 25px;">${message}</p>
                <button onclick="this.closest('.modal-overlay').remove()" style="
                    padding: 12px 30px;
                    background: linear-gradient(135deg, #22d3ee, #2563eb);
                    border: none;
                    border-radius: 10px;
                    color: white;
                    cursor: pointer;
                ">OK</button>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // ==================== DOM UTILITIES ====================
    
    /**
     * Escape HTML untuk mencegah XSS
     * @param {string} str - String yang akan di-escape
     * @returns {string} String yang sudah di-escape
     */
    static escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /**
     * Debounce function
     * @param {Function} func - Fungsi yang akan di-debounce
     * @param {number} wait - Waktu tunggu dalam ms
     * @returns {Function} Fungsi yang sudah di-debounce
     */
    static debounce(func, wait = 300) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Throttle function
     * @param {Function} func - Fungsi yang akan di-throttle
     * @param {number} limit - Batas waktu dalam ms
     * @returns {Function} Fungsi yang sudah di-throttle
     */
    static throttle(func, limit = 300) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Copy text ke clipboard
     * @param {string} text - Teks yang akan dicopy
     * @returns {Promise<boolean>} Berhasil atau tidak
     */
    static async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Berhasil disalin ke clipboard!', 'success');
            return true;
        } catch (err) {
            // Fallback untuk browser lama
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                this.showToast('Berhasil disalin!', 'success');
                return true;
            } catch (e) {
                this.showToast('Gagal menyalin teks', 'error');
                return false;
            } finally {
                document.body.removeChild(textarea);
            }
        }
    }

    /**
     * Scroll ke elemen dengan smooth behavior
     * @param {string|HTMLElement} target - Target elemen atau selector
     * @param {number} offset - Offset dari atas
     */
    static scrollTo(target, offset = 0) {
        let element;
        if (typeof target === 'string') {
            element = document.querySelector(target);
        } else {
            element = target;
        }
        
        if (element) {
            const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }

    // ==================== MISCELLANEOUS ====================
    
    /**
     * Delay/sleep function
     * @param {number} ms - Milidetik
     * @returns {Promise}
     */
    static sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Generate random number dalam range
     * @param {number} min - Minimal
     * @param {number} max - Maksimal
     * @returns {number} Random number
     */
    static randomRange(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Truncate text dengan ellipsis
     * @param {string} text - Teks
     * @param {number} maxLength - Panjang maksimal
     * @returns {string} Teks yang sudah di-truncate
     */
    static truncateText(text, maxLength = 50) {
        if (!text) return '';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength - 3) + '...';
    }

    /**
     * Dapatkan greeting berdasarkan waktu
     * @returns {string} Greeting (Selamat Pagi/Siang/Sore/Malam)
     */
    static getGreeting() {
        const hour = new Date().getHours();
        if (hour < 11) return 'Selamat Pagi';
        if (hour < 15) return 'Selamat Siang';
        if (hour < 18) return 'Selamat Sore';
        return 'Selamat Malam';
    }

    /**
     * Dapatkan ikon cuaca berdasarkan waktu (simulasi)
     * @returns {string} Ikon Font Awesome
     */
    static getTimeIcon() {
        const hour = new Date().getHours();
        if (hour < 11) return 'fa-sun';
        if (hour < 15) return 'fa-cloud-sun';
        if (hour < 18) return 'fa-cloud';
        return 'fa-moon';
    }

    /**
     * Log aktivitas user (simulasi)
     * @param {string} action - Aksi yang dilakukan
     * @param {Object} details - Detail tambahan
     */
    static logActivity(action, details = {}) {
        const logs = this.getStorage('bayarbayar_activity_logs', []);
        logs.push({
            action: action,
            details: details,
            timestamp: this.getNow(),
            user: this.getUser()?.email || 'anonymous'
        });
        // Simpan maksimal 100 log
        if (logs.length > 100) logs.shift();
        this.setStorage('bayarbayar_activity_logs', logs);
    }
}

// ==================== ANIMATION STYLES ====================
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }

    .toast-notification {
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    }

    .loading-overlay {
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
    }
`;
document.head.appendChild(animationStyles);

// ==================== INITIALIZE THEME ON LOAD ====================
document.addEventListener('DOMContentLoaded', () => {
    AppUtils.initTheme();
});

// ==================== EXPORT ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppUtils;
}