// ==========================================
// PROTEKSI: ANTI KLIK KANAN & INSPECT ELEMENT
// ==========================================

// Block Klik Kanan
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// Block Shortcut Keyboard
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12') {
        e.preventDefault();
        return false;
    }
    if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return false;
    }
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        return false;
    }
    if (e.ctrlKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        return false;
    }
});

// ==========================================
// PROSES UTAMA (ACAK VIDEO & LOGIK POPUP TOMBOL)
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. Logik Tombol & Popup Jeda Loading ---
    const daftarUrl = [
        "https://demalz.togetherr4date.com/?utm_source=da57dc555e50572d&ban=inst&j1=1&s1=252812&s2=2267577&s3=&click_id=NEWBIE",
        "https://demalz.togetherr4date.com/?utm_source=da57dc555e50572d&ban=inst&j1=1&s1=252812&s2=2267577&s3=&click_id=NEWBIE"
    ];
    
    const btnRedirect = document.getElementById("btn-redirect");
    const loadingPopup = document.getElementById("loading-popup");

    if (btnRedirect) {
        btnRedirect.addEventListener("click", function(e) {
            e.preventDefault(); // Mencegah link langsung lompat

            // 1. Tampilkan popup loading dengan menghapus class 'hidden'
            if (loadingPopup) {
                loadingPopup.classList.remove("hidden");
            }

            // 2. Acak URL dari daftarUrl
            const urlAcak = daftarUrl[Math.floor(Math.random() * daftarUrl.length)];

            // 3. Beri jeda loading selama 2 detik (2000 ms) sebelum redirect
            setTimeout(function() {
                window.location.href = urlAcak;
            }, 2000); 
        });
    }
    
    // --- 2. Pengacak Background Video ---
    const daftarVideo = [
        "video-bg.mp4",
        "video-bg1.mp4",
        "video-bg2.mp4",
        "video-bg3.mp4"
    ];
    const videoAcak = daftarVideo[Math.floor(Math.random() * daftarVideo.length)];
    
    const videoElement = document.getElementById("bg-video");
    const sourceElement = document.getElementById("video-source");
    
    if (videoElement && sourceElement) {
        sourceElement.src = videoAcak;
        videoElement.load();
        videoElement.play().catch(function(error) {
            console.log("Autoplay ditangguhkan browser:", error);
        });
    }
});