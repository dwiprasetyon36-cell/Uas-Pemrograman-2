// ==================== DATA DUMMY BAYARBAYAR (FULL) ====================
// File: js/data.js
// Version: 2.1 - Updated with complete tuition data

const billData = {
  
  // ==================== DATA PLN (LISTRIK) ====================
  pln: {
    "123456789012": {
      customerName: "Budi Santoso",
      address: "Jl. Melati No. 45, RT 03/RW 08, Kebayoran Baru, Jakarta Selatan",
      period: "Februari 2026",
      billAmount: 245000,
      penalty: 15000,
      totalAmount: 260000,
      dueDate: "2026-02-20",
      meterNumber: "PLN-PRE-001",
      powerCapacity: "1300 VA",
      electricityUsage: "156 kWh"
    },
    "234567890123": {
      customerName: "Siti Nurhaliza",
      address: "Jl. Anggrek Raya No. 12, Cilandak, Jakarta Selatan",
      period: "Februari 2026",
      billAmount: 385000,
      penalty: 25000,
      totalAmount: 410000,
      dueDate: "2026-02-22",
      meterNumber: "PLN-PRE-002",
      powerCapacity: "2200 VA",
      electricityUsage: "245 kWh"
    },
    "345678901234": {
      customerName: "Ahmad Fauzi",
      address: "Perumahan Griya Asri Blok B-7, Bekasi Barat",
      period: "Februari 2026",
      billAmount: 520000,
      penalty: 0,
      totalAmount: 520000,
      dueDate: "2026-03-05",
      meterNumber: "PLN-PRE-003",
      powerCapacity: "3500 VA",
      electricityUsage: "380 kWh"
    },
    "456789012345": {
      customerName: "Rina Wijaya",
      address: "Apartemen Central Park Tower A Lt. 15/02, Jakarta Barat",
      period: "Februari 2026",
      billAmount: 890000,
      penalty: 50000,
      totalAmount: 940000,
      dueDate: "2026-02-18",
      meterNumber: "PLN-PRE-004",
      powerCapacity: "5500 VA",
      electricityUsage: "520 kWh"
    },
    "567890123456": {
      customerName: "Hendra Gunawan",
      address: "Jl. Mawar Indah No. 78, Tangerang Selatan",
      period: "Februari 2026",
      billAmount: 175000,
      penalty: 10000,
      totalAmount: 185000,
      dueDate: "2026-02-25",
      meterNumber: "PLN-PRE-005",
      powerCapacity: "900 VA",
      electricityUsage: "112 kWh"
    }
  },

  // ==================== DATA PDAM (AIR) ====================
  pdam: {
    "987654321001": {
      customerName: "Keluarga Budi Santoso",
      address: "Jl. Melati No. 45, Kebayoran Baru, Jakarta Selatan",
      period: "Januari - Februari 2026",
      billAmount: 185000,
      penalty: 12000,
      totalAmount: 197000,
      dueDate: "2026-03-10",
      waterUsage: "25 m³",
      meterNumber: "PDAM-JKT-001"
    },
    "987654321002": {
      customerName: "PT Maju Bersama",
      address: "Jl. Industri Raya No. 88, Kawasan Industri Pulogadung",
      period: "Januari - Februari 2026",
      billAmount: 1250000,
      penalty: 0,
      totalAmount: 1250000,
      dueDate: "2026-03-15",
      waterUsage: "180 m³",
      meterNumber: "PDAM-JKT-002"
    },
    "987654321003": {
      customerName: "Dewi Lestari",
      address: "Cluster Alamanda No. 25, BSD City, Tangerang",
      period: "Januari - Februari 2026",
      billAmount: 320000,
      penalty: 20000,
      totalAmount: 340000,
      dueDate: "2026-02-28",
      waterUsage: "42 m³",
      meterNumber: "PDAM-TNG-001"
    }
  },

  // ==================== DATA INTERNET ====================
  internet: {
    "INET2026001": {
      customerName: "Budi Santoso",
      address: "Jl. Melati No. 45, Kebayoran Baru, Jakarta Selatan",
      provider: "IndiHome",
      package: "Internet 50 Mbps + TV Kabel",
      period: "Februari 2026",
      billAmount: 425000,
      penalty: 25000,
      totalAmount: 450000,
      dueDate: "2026-02-20",
      accountNumber: "1-123456789"
    },
    "INET2026002": {
      customerName: "CV Teknologi Nusantara",
      address: "Jl. Sudirman No. 150, Jakarta Pusat",
      provider: "Biznet",
      package: "Internet Dedicated 100 Mbps",
      period: "Februari 2026",
      billAmount: 2500000,
      penalty: 0,
      totalAmount: 2500000,
      dueDate: "2026-03-01",
      accountNumber: "BN-987654"
    },
    "INET2026003": {
      customerName: "Rina Wijaya",
      address: "Apartemen Central Park Tower A, Jakarta Barat",
      provider: "MyRepublic",
      package: "Internet 75 Mbps",
      period: "Februari 2026",
      billAmount: 349000,
      penalty: 15000,
      totalAmount: 364000,
      dueDate: "2026-02-25",
      accountNumber: "MR-456789"
    }
  },

  // ==================== DATA SEMINAR / EVENT ====================
  seminar: {
    "SEM-2026-001": {
      eventName: "Workshop Digital Marketing 2026",
      organizer: "Digital Academy Indonesia",
      participantName: "Andi Pratama",
      eventDate: "2026-03-15",
      location: "Hotel Grand Hyatt, Jakarta",
      ticketType: "VIP",
      billAmount: 750000,
      adminFee: 25000,
      totalAmount: 775000,
      dueDate: "2026-03-10",
      referenceCode: "SEM-2026-001-ANDI"
    },
    "SEM-2026-002": {
      eventName: "National Tech Conference 2026",
      organizer: "Tech Events Indonesia",
      participantName: "Sarah Amalia",
      eventDate: "2026-04-20",
      location: "ICE BSD City, Tangerang",
      ticketType: "Regular",
      billAmount: 350000,
      adminFee: 15000,
      totalAmount: 365000,
      dueDate: "2026-04-15",
      referenceCode: "SEM-2026-002-SARAH"
    },
    "HACK2026-01": {
      eventName: "Hackathon AI For Good 2026",
      organizer: "AI Community Jakarta",
      participantName: "Tim Innovators",
      eventDate: "2026-05-01",
      location: "Jakarta Convention Center",
      ticketType: "Team (3 orang)",
      billAmount: 500000,
      adminFee: 20000,
      totalAmount: 520000,
      dueDate: "2026-04-25",
      referenceCode: "HACK2026-TIM-01"
    }
  },

  // ==================== DATA BIAYA KULIAH / SPP ====================
  spp: {
    // ===== MAHASISWA 1: Dwi Prasetyo Nugroho =====
    "221011450501": {
      studentName: "Dwi Prasetyo Nugroho",
      faculty: "Fakultas Ilmu Komputer",
      department: "Teknik Informatika",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 9000000,
      // Daftar cicilan per semester
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1500000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1500000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1500000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1500000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1500000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1500000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      // Tagihan spesifik dengan kode unik
      bills: {
        "986248962486438": {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1500000,
          dueDate: "2026-02-10",
          status: "unpaid",
          billType: "SPP Awal Semester",
          semesterCode: "20261"
        },
        "924786432156789": {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1500000,
          dueDate: "2026-03-10",
          status: "unpaid",
          billType: "SPP Mid Semester",
          semesterCode: "20261"
        }
      }
    },

    // ===== MAHASISWA 2: Dewi Anggraini =====
    "221011450502": {
      studentName: "Dewi Anggraini",
      faculty: "Fakultas Ekonomi dan Bisnis",
      department: "Manajemen",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 7800000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1300000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1300000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1300000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1300000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1300000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1300000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {
        "935789321456789": {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1300000,
          dueDate: "2026-02-10",
          status: "unpaid",
          billType: "SPP Awal Semester",
          semesterCode: "20261"
        }
      }
    },

    // ===== MAHASISWA 3: Rizky Febrian =====
    "221011450503": {
      studentName: "Rizky Febrian",
      faculty: "Fakultas Teknik",
      department: "Teknik Sipil",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 8400000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1400000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1400000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1400000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1400000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1400000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1400000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {}
    },

    // ===== MAHASISWA 4: Sarah Amalia =====
    "221011450504": {
      studentName: "Sarah Amalia",
      faculty: "Fakultas Hukum",
      department: "Ilmu Hukum",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 7200000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1200000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1200000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1200000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1200000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1200000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1200000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {
        "912345678901234": {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1200000,
          dueDate: "2026-04-10",
          status: "unpaid",
          billType: "Tagihan UTS",
          semesterCode: "20261"
        }
      }
    },

    // ===== MAHASISWA 5: Andi Pratama =====
    "221011450505": {
      studentName: "Andi Pratama",
      faculty: "Fakultas MIPA",
      department: "Matematika",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 6600000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1100000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1100000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1100000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1100000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1100000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1100000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {}
    },

    // ===== MAHASISWA 6: Maya Sari =====
    "221011450506": {
      studentName: "Maya Sari",
      faculty: "Fakultas Kedokteran",
      department: "Pendidikan Dokter",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 15000000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 2500000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 2500000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 2500000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 2500000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 2500000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 2500000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {
        "956789012345678": {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 2500000,
          dueDate: "2026-02-10",
          status: "unpaid",
          billType: "SPP Awal Semester",
          semesterCode: "20261"
        },
        "967890123456789": {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 2500000,
          dueDate: "2026-03-10",
          status: "unpaid",
          billType: "SPP Mid Semester",
          semesterCode: "20261"
        }
      }
    },

    // ===== MAHASISWA 7: Budi Santoso (Mahasiswa Non-Aktif) =====
    "221011450507": {
      studentName: "Budi Santoso",
      faculty: "Fakultas Ilmu Sosial",
      department: "Sosiologi",
      semester: "Genap 2024/2025",
      academicYear: "2024/2025",
      totalSemester: 6000000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-1",
          amount: 1000000,
          dueDate: "2025-02-10",
          status: "paid",
          paidDate: "2025-02-05"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-2",
          amount: 1000000,
          dueDate: "2025-03-10",
          status: "paid",
          paidDate: "2025-03-08"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-3",
          amount: 1000000,
          dueDate: "2025-04-10",
          status: "paid",
          paidDate: "2025-04-05"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-4",
          amount: 1000000,
          dueDate: "2025-05-10",
          status: "paid",
          paidDate: "2025-05-12"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-5",
          amount: 1000000,
          dueDate: "2025-06-10",
          status: "paid",
          paidDate: "2025-06-07"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2024/2025 - Cicilan ke-6 (Akhir)",
          amount: 1000000,
          dueDate: "2025-07-10",
          status: "paid",
          paidDate: "2025-07-09"
        }
      ],
      bills: {}
    },

    // ===== MAHASISWA 8: Citra Dewi =====
    "221011450508": {
      studentName: "Citra Dewi",
      faculty: "Fakultas Seni Rupa",
      department: "Desain Komunikasi Visual",
      semester: "Genap 2025/2026",
      academicYear: "2025/2026",
      totalSemester: 6900000,
      installments: [
        {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1150000,
          dueDate: "2026-02-10",
          status: "unpaid"
        },
        {
          id: 2,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-2",
          amount: 1150000,
          dueDate: "2026-03-10",
          status: "unpaid"
        },
        {
          id: 3,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-3",
          amount: 1150000,
          dueDate: "2026-04-10",
          status: "unpaid"
        },
        {
          id: 4,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-4",
          amount: 1150000,
          dueDate: "2026-05-10",
          status: "unpaid"
        },
        {
          id: 5,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-5",
          amount: 1150000,
          dueDate: "2026-06-10",
          status: "unpaid"
        },
        {
          id: 6,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-6 (Akhir)",
          amount: 1150000,
          dueDate: "2026-07-10",
          status: "unpaid"
        }
      ],
      bills: {
        "978901234567890": {
          id: 1,
          description: "SPP Semester Genap 2025/2026 - Cicilan ke-1",
          amount: 1150000,
          dueDate: "2026-02-10",
          status: "unpaid",
          billType: "SPP Awal Semester",
          semesterCode: "20261"
        }
      }
    }
  },

  // ==================== DATA PROVIDER PULSA ====================
  providers: {
    telkomsel: {
      name: "Telkomsel",
      logo: "fas fa-sim-card",
      color: "#E60000",
      prefixes: ["0811", "0812", "0813", "0821", "0822", "0823", "0852", "0853"]
    },
    xl: {
      name: "XL Axiata",
      logo: "fas fa-signal",
      color: "#0066CC",
      prefixes: ["0817", "0818", "0819", "0859", "0877", "0878"]
    },
    indosat: {
      name: "Indosat Ooredoo",
      logo: "fas fa-broadcast-tower",
      color: "#FFCC00",
      prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"]
    },
    tri: {
      name: "Tri (3)",
      logo: "fas fa-mobile-alt",
      color: "#FF6600",
      prefixes: ["0895", "0896", "0897", "0898", "0899"]
    },
    smartfren: {
      name: "Smartfren",
      logo: "fas fa-wifi",
      color: "#9900CC",
      prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888"]
    },
    axis: {
      name: "Axis",
      logo: "fas fa-globe",
      color: "#009933",
      prefixes: ["0831", "0832", "0833", "0838"]
    }
  },

  // ==================== NOMINAL PULSA ====================
  pulsaNominals: [10000, 25000, 50000, 100000, 200000],

  // ==================== PAKET DATA ====================
  dataPackages: {
    telkomsel: [
      { name: "Internet 1GB / 7 Hari", price: 15000, quota: "1 GB", validity: "7 Hari" },
      { name: "Internet 3GB / 30 Hari", price: 35000, quota: "3 GB", validity: "30 Hari" },
      { name: "Internet 8GB / 30 Hari", price: 65000, quota: "8 GB", validity: "30 Hari" },
      { name: "Internet 15GB / 30 Hari", price: 95000, quota: "15 GB", validity: "30 Hari" }
    ],
    xl: [
      { name: "Xtra Combo Lite 2GB", price: 25000, quota: "2 GB", validity: "30 Hari" },
      { name: "Xtra Combo 5GB", price: 45000, quota: "5 GB", validity: "30 Hari" },
      { name: "Xtra Combo 12GB", price: 75000, quota: "12 GB", validity: "30 Hari" }
    ],
    indosat: [
      { name: "Freedom Internet 2GB", price: 20000, quota: "2 GB", validity: "30 Hari" },
      { name: "Freedom Internet 6GB", price: 50000, quota: "6 GB", validity: "30 Hari" },
      { name: "Freedom Internet 14GB", price: 85000, quota: "14 GB", validity: "30 Hari" }
    ],
    tri: [
      { name: "AlwaysOn 2GB", price: 18000, quota: "2 GB", validity: "30 Hari" },
      { name: "AlwaysOn 5GB", price: 40000, quota: "5 GB", validity: "30 Hari" },
      { name: "AlwaysOn 10GB", price: 70000, quota: "10 GB", validity: "30 Hari" }
    ],
    smartfren: [
      { name: "Unlimited Nonstop 1GB/hari", price: 35000, quota: "30 GB", validity: "30 Hari" },
      { name: "Unlimited Nonstop 2GB/hari", price: 55000, quota: "60 GB", validity: "30 Hari" }
    ],
    axis: [
      { name: "Bronet 2GB", price: 15000, quota: "2 GB", validity: "30 Hari" },
      { name: "Bronet 5GB", price: 35000, quota: "5 GB", validity: "30 Hari" },
      { name: "Bronet 10GB", price: 60000, quota: "10 GB", validity: "30 Hari" }
    ]
  },

  // ==================== METODE PEMBAYARAN ====================
  paymentMethods: {
    virtualAccount: {
      banks: ["BCA", "BNI", "Mandiri", "BRI", "CIMB Niaga", "Permata"],
      instructions: "Silakan transfer ke nomor Virtual Account di bawah ini melalui ATM, Mobile Banking, atau Internet Banking. Pembayaran akan terverifikasi secara otomatis."
    },
    qris: {
      supportedApps: ["GoPay", "OVO", "Dana", "ShopeePay", "LinkAja"],
      instructions: "Scan QR code di bawah ini menggunakan aplikasi e-wallet atau mobile banking Anda. QR code berlaku selama 5 menit."
    },
    teller: {
      locations: [
        { name: "Kantor Pos Jakarta Pusat", address: "Jl. Pos No. 1, Jakarta Pusat", hours: "08:00 - 17:00" },
        { name: "Indomaret Point", address: "Seluruh gerai Indomaret di Indonesia", hours: "24 Jam" },
        { name: "Alfamart Point", address: "Seluruh gerai Alfamart di Indonesia", hours: "24 Jam" }
      ],
      instructions: "Tunjukkan kode pembayaran di bawah ini kepada kasir. Simpan struk pembayaran sebagai bukti transaksi."
    }
  },

  // ==================== DATA USER ====================
  users: {
    "dwi.prasetyo@bayarbayar.com": {
      name: "Dwi Prasetyo Nugroho",
      email: "dwi.prasetyo@bayarbayar.com",
      password: "dwi123456",
      phone: "081234567890",
      balance: 5000000,
      avatar: "DP",
      memberSince: "2025-01-15",
      memberType: "Premium",
      nim: "221011450501",
      faculty: "Fakultas Ilmu Komputer",
      department: "Teknik Informatika",
      address: "Jl. Pendidikan No. 45, Jakarta Selatan"
    },
    "demo@bayarbayar.com": {
      name: "Demo User",
      email: "demo@bayarbayar.com",
      password: "demo123",
      phone: "089876543210",
      balance: 2500000,
      avatar: "DU",
      memberSince: "2026-01-01",
      memberType: "Basic",
      nim: "",
      faculty: "",
      department: "",
      address: "Jl. Demo No. 123, Jakarta"
    },
    "budi.santoso@bayarbayar.com": {
      name: "Budi Santoso",
      email: "budi.santoso@bayarbayar.com",
      password: "budi123",
      phone: "081298765432",
      balance: 3500000,
      avatar: "BS",
      memberSince: "2025-06-20",
      memberType: "Basic",
      nim: "",
      faculty: "",
      department: "",
      address: "Jl. Melati No. 45, Kebayoran Baru, Jakarta Selatan"
    }
  },

  // ==================== DATA FAQ ====================
  faq: [
    {
      category: "Umum",
      question: "Apa itu BayarBayar?",
      answer: "BayarBayar adalah platform pembayaran digital premium yang memungkinkan Anda membayar berbagai tagihan seperti listrik (PLN), air (PDAM), internet, pulsa, paket data, hingga biaya kuliah (SPP) dalam satu aplikasi terintegrasi."
    },
    {
      category: "Keamanan",
      question: "Apakah BayarBayar aman digunakan?",
      answer: "Ya, BayarBayar sangat aman digunakan. Kami menggunakan enkripsi end-to-end dan menyimpan data secara lokal di browser Anda melalui teknologi localStorage. Kami tidak mengirimkan data sensitif ke server eksternal. Semua transaksi bersifat simulasi untuk keperluan edukasi."
    },
    {
      category: "Pembayaran",
      question: "Bagaimana cara membayar tagihan PLN?",
      answer: "1. Pilih menu 'Bayar Tagihan'\n2. Pilih kategori 'Listrik PLN'\n3. Masukkan 12 digit nomor pelanggan PLN Anda (contoh: 123456789012)\n4. Klik 'Cek Tagihan'\n5. Review detail tagihan yang muncul\n6. Pilih metode pembayaran (Virtual Account, QRIS, atau Teller)\n7. Klik 'Bayar Sekarang' dan konfirmasi pembayaran"
    },
    {
      category: "Pembayaran",
      question: "Metode pembayaran apa saja yang tersedia?",
      answer: "BayarBayar menyediakan 3 metode pembayaran:\n\n1. Virtual Account - Transfer melalui ATM/Mobile Banking ke nomor VA yang digenerate\n2. QRIS - Scan QR code menggunakan e-wallet (GoPay, OVO, Dana, dll)\n3. Bayar di Teller - Pembayaran tunai di gerai terdekat (Kantor Pos, Indomaret, Alfamart)"
    },
    {
      category: "SPP",
      question: "Bagaimana cara mengecek dan membayar tagihan SPP?",
      answer: "1. Pilih menu 'Biaya Kuliah'\n2. Masukkan NIM 12 digit Anda (contoh: 221011450501)\n3. Klik 'Lihat Tagihan Semester'\n4. Sistem akan menampilkan daftar cicilan beserta statusnya\n5. Centang cicilan yang ingin dibayar\n6. Total akan otomatis terhitung\n7. Klik 'Bayar Cicilan Terpilih'"
    },
    {
      category: "SPP",
      question: "Apakah bisa membayar beberapa cicilan SPP sekaligus?",
      answer: "Ya, Anda dapat memilih beberapa cicilan SPP yang belum lunas sekaligus dengan mencentang checkbox pada masing-masing cicilan. Total pembayaran akan otomatis dihitung berdasarkan cicilan yang dipilih. Sistem juga menyediakan fitur pengecekan via kode tagihan untuk pembayaran spesifik."
    },
    {
      category: "Pulsa",
      question: "Bagaimana cara mengisi pulsa?",
      answer: "1. Pilih menu 'Isi Pulsa'\n2. Pilih provider (Telkomsel, XL, Indosat, Tri, Smartfren, Axis)\n3. Masukkan nomor HP tujuan (10-13 digit, dimulai 08)\n4. Sistem akan otomatis mendeteksi provider\n5. Pilih nominal pulsa atau masukkan nominal custom\n6. Review ringkasan pembelian\n7. Klik 'Beli Sekarang' untuk konfirmasi"
    },
    {
      category: "Pulsa",
      question: "Apakah tersedia paket data juga?",
      answer: "Ya, BayarBayar juga menyediakan pembelian paket data untuk provider Telkomsel, XL, Indosat, Tri, Smartfren, dan Axis. Pilih tab 'Paket Data' di halaman Isi Pulsa, pilih provider, dan pilih paket yang sesuai dengan kebutuhan Anda."
    },
    {
      category: "Akun",
      question: "Bagaimana jika saya lupa password?",
      answer: "Di halaman login, klik tombol 'Lupa Password?' yang terletak di bawah kolom password. Masukkan email terdaftar Anda, dan sistem akan mengirimkan password baru ke email tersebut. Gunakan password baru untuk login ke akun Anda."
    },
    {
      category: "Akun",
      question: "Bagaimana cara mengedit profil?",
      answer: "1. Pilih menu 'Profil' dari sidebar\n2. Klik tombol 'Edit Profil'\n3. Ubah informasi yang diperlukan (nama, telepon, alamat)\n4. Klik 'Simpan Perubahan'\n5. Profil Anda akan diperbarui secara instan"
    },
    {
      category: "Riwayat",
      question: "Apakah data transaksi saya tersimpan?",
      answer: "Ya, semua riwayat transaksi tersimpan secara otomatis di browser Anda melalui localStorage. Anda dapat melihatnya di menu 'Riwayat'. Tersedia fitur filter berdasarkan tipe transaksi, pencarian, dan export ke format CSV untuk keperluan pencatatan pribadi."
    },
    {
      category: "Riwayat",
      question: "Bisakah saya menghapus riwayat transaksi?",
      answer: "Ya, Anda dapat menghapus seluruh riwayat transaksi dengan mengklik tombol 'Hapus Semua' di halaman Riwayat. Perlu diingat bahwa tindakan ini tidak dapat dibatalkan dan semua data transaksi akan hilang secara permanen dari browser Anda."
    },
    {
      category: "Teknis",
      question: "Apakah BayarBayar bisa digunakan di mobile?",
      answer: "Ya, BayarBayar didesain dengan pendekatan responsive design sehingga dapat digunakan dengan nyaman di berbagai ukuran layar, mulai dari desktop, tablet, hingga smartphone. Semua fitur dapat diakses dengan optimal di perangkat mobile."
    },
    {
      category: "Teknis",
      question: "Bagaimana cara mengganti tema tampilan?",
      answer: "BayarBayar mendukung Dark Mode dan Light Mode. Klik tombol toggle tema (ikon bulan/matahari) yang terletak di pojok kanan bawah layar untuk beralih antara tema gelap dan terang. Preferensi tema Anda akan disimpan dan digunakan kembali saat login berikutnya."
    },
    {
      category: "Teknis",
      question: "Apakah data saya aman jika saya menghapus cache browser?",
      answer: "Karena BayarBayar menyimpan data di localStorage browser, menghapus cache/data browsing akan menghapus riwayat transaksi dan data login Anda. Disarankan untuk melakukan export data transaksi secara berkala melalui fitur Export CSV di halaman Riwayat sebagai backup."
    }
  ]
};

// ==================== EXPORT (Jika menggunakan modul) ====================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = billData;
}