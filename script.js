console.log("JavaScript berhasil dimuat!");

// Kode JS kita akan ditulis di bawah ini.
function tampilkanPesan() {
    // 'alert' adalah fungsi bawaan JS untuk menampilkan pop-up sederhana
    alert("Fungsi Baca Selengkapnya akan segera hadir! Belum ada halaman terpisah.");
}
// Fungsi untuk mengubah warna saat kursor masuk ke area artikel
function ubahWarna(elemen) {
    // Mengubah properti style CSS pada elemen yang dimaksud (elemen.style)
    elemen.style.backgroundColor = "#fff0e6"; // Warna krim/oranye muda
    elemen.style.boxShadow = "0 0 15px rgba(255, 153, 0, 0.5)"; // Tambah bayangan oranye
}

// Fungsi untuk mengembalikan warna saat kursor keluar dari area artikel
function kembalikanWarna(elemen) {
    // Mengembalikan ke warna yang sudah didefinisikan di style.css
    elemen.style.backgroundColor = "#f9f9f9"; 
    elemen.style.boxShadow = "none"; // Menghilangkan bayangan
}
// ======================================
// FUNGSI POP-UP DARK MODE
// ======================================
document.addEventListener('DOMContentLoaded', () => {
    const iconToggle = document.getElementById('mode-icon-toggle');
    const popup = document.getElementById('mode-popup');
    const body = document.body;
    const modeOptions = document.querySelectorAll('.mode-option');

    // FUNGSI UTAMA: Menerapkan tema ke body dan menyimpan ke local storage
    const applyTheme = (theme) => {
        // Logika Mode Gelap dan Terang
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else if (theme === 'light') {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        } 
        // Abaikan 'system' untuk saat ini, kita fokus dark/light
    };

    // 1. Cek status tersimpan saat halaman dimuat (agar tema tetap sama)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        // Jika belum ada pilihan, default ke light
        applyTheme('light'); 
    }

    // 2. Event untuk menampilkan/menyembunyikan pop-up
    if (iconToggle) {
        iconToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // Mencegah klik di luar tombol menutup pop-up
            popup.classList.toggle('show');
        });
    }

    // 3. Event untuk memilih opsi tema
    modeOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            const theme = option.getAttribute('data-theme');
            applyTheme(theme);
            popup.classList.remove('show'); // Tutup pop-up setelah memilih
        });
    });

    // 4. Tutup pop-up saat mengklik di luar area pop-up
    document.addEventListener('click', (e) => {
        if (popup.classList.contains('show') && !popup.contains(e.target) && e.target !== iconToggle) {
            popup.classList.remove('show');
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('page-transition-overlay');
    
    // Target semua tautan yang menuju ke file HTML lain
    const links = document.querySelectorAll('a[href$=".html"], a[href$="/"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            
            // Lewati jika link adalah anchor di halaman yang sama (misal: #artikel-terbaru)
            if (this.hostname === window.location.hostname && this.pathname === window.location.pathname) {
                return;
            }

            // Hentikan perpindahan halaman default
            e.preventDefault(); 
            const destination = this.href;
            
            // 1. Mulai Animasi: Tambahkan class untuk memicu slide-out
            overlay.classList.add('slide-active');
            
            // 2. Ganti Halaman: Arahkan ke tujuan setelah animasi selesai
            // (Durasi 750ms disesuaikan dengan 0.75s di CSS)
            setTimeout(() => {
                window.location.href = destination;
            }, 700); 
        });
    });

    // Opsional: Membersihkan animasi saat halaman baru dimuat (untuk tombol back/refresh)
    if (overlay && window.performance.getEntriesByType("navigation")[0].type === 'back_forward') {
        overlay.classList.remove('slide-active');
        // Tambahkan delay sebentar agar overlay benar-benar tersembunyi
        setTimeout(() => {
            overlay.style.opacity = 0;
        }, 100);
    }
});


// Logika Tombol Kembali ke Atas (VERSI PERBAIKAN)
document.addEventListener('DOMContentLoaded', () => {
    const backToTopButton = document.getElementById('backToTopBtn');
    
    // Pastikan tombol ditemukan
    if (!backToTopButton) return; 

    // Fungsi untuk menampilkan/menyembunyikan tombol
    const toggleBackToTop = () => {
        // Tampilkan tombol saat user scroll melewati 200px
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    };

    // Panggil fungsi saat scroll terjadi
    window.addEventListener('scroll', toggleBackToTop);
    
    // Pastikan status tombol benar saat halaman dimuat
    toggleBackToTop(); 

    // Animasi Gulir yang halus saat diklik
    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth' 
        });
    });
});



// =========================================================
// JS UNTUK RANDOM POSISI AURA (Opsional)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    // ... Logika lainnya ...
    
    document.querySelectorAll('.aura-element').forEach(element => {
        // Atur posisi awal secara acak (agar lebih bervariasi)
        const randomX = Math.floor(Math.random() * 20) - 10;
        const randomY = Math.floor(Math.random() * 20) - 10;
        
        element.style.setProperty('animation-duration', `${15 + Math.random() * 10}s`); // Durasi acak
        element.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });
});


// =========================================================
// SIMULASI PARTICLES SEDERHANA (Tanpa Pustaka Eksternal)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    // ... Logika lainnya ...

    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) return;

    const numParticles = 40; // Jumlah partikel yang akan dibuat

    // 1. Buat Partikel
    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle-dot');
        
        // Posisi Acak
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Ukuran Acak
        const size = Math.random() * 3 + 1; // 1px hingga 4px
        
        // Animasi Acak
        const duration = Math.random() * 10 + 10; // 10s hingga 20s
        const delay = Math.random() * 10;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(26, 188, 156, 0.7); /* Warna cyan semi-transparan */
            border-radius: 50%;
            top: ${y}%;
            left: ${x}%;
            opacity: ${Math.random()};
            animation: moveParticle ${duration}s infinite alternate linear;
            animation-delay: -${delay}s;
        `;
        particlesContainer.appendChild(particle);
    }
});

// Tambahkan Keyframes di CSS Anda (Style 2)
/*
@keyframes moveParticle {
    0% { transform: translate(0, 0); }
    100% { transform: translate(50vw, 50vh); } 
}
*/