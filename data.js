// Ambil nama file halaman saat ini (misal: index.html atau layanan.html)
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll('.menu-hp a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
});

document.querySelectorAll(".menu-hp a").forEach(link => {
    if (link.getAttribute('href') === currentPage || (currentPage === "" && link.getAttribute('href') === "index.html")) {
        link.style.backgroundColor = "#ffffff"; // Latar belakang jadi putih
        link.style.color = "#3e00ff";           // Teks jadi ungu/biru
        link.style.fontWeight = "bold";          // Teks jadi tebal
    }
});


const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    // Menambah atau menghapus class 'active' saat tombol diklik
    navMenu.classList.toggle('active');
  });

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

document.querySelectorAll('.menu a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
});

document.querySelectorAll(".menu a").forEach(link => {
    if (link.getAttribute('href') === currentPage || (currentPage === "" && link.getAttribute('href') === "index.html")) {
        link.style.backgroundColor = "#ffffff"; // Latar belakang jadi putih
        link.style.color = "#3e00ff";           // Teks jadi ungu/biru
        link.style.fontWeight = "bold";          // Teks jadi tebal
    }
});

async function cariStatus() {
    const inputUser = document.getElementById('inputNota').value.trim().toUpperCase();
    const hasil = document.getElementById('hasilStatus');
    
    // 1. LINK ALAMAT DATA BAPAK
    const target = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTGv2eYz6N6HQUtoBuBi_HMIlAUbv9c0mIMfq0gnmzuxGzB97MzX3m9JaOLTMOB8UEjPlheLajZYj54/pub?output=csv';
    
    // 2. PROXY UNTUK MENEMBUS KEAMANAN BROWSER
    const proxy = 'https://api.allorigins.win/raw?url=';

    if (!inputUser) {
        alert("Masukkan Nomor Nota!");
        return;
    }

    try {
        // Proses pengambilan data lewat jembatan proxy
        const response = await fetch(proxy + encodeURIComponent(target + '&cachebust=' + new Date().getTime()));
        
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.text();
        const rows = data.split(/\r?\n/);
        let ketemu = false;

        for (let i = 1; i < rows.length; i++) {
            if (!rows[i]) continue;

            // Memisahkan kolom berdasarkan koma
            const cols = rows[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
            const idNota = cols[0].replace(/"/g, "").trim().toUpperCase();

            if (idNota === inputUser) {
                // Mengisi data ke HTML
                document.getElementById('resNama').innerText = cols[1].replace(/"/g, "").trim();
                document.getElementById('resTipe').innerText = cols[2].replace(/"/g, "").trim();
                
                const statusTeks = cols[3].replace(/"/g, "").trim();
                const statusLabel = document.getElementById('resKondisi');
                statusLabel.innerText = statusTeks;
                
                // Cek apakah kolom Kerusakan (E) dan Biaya (F) ada isinya
                document.getElementById('resKerusakan').innerText = cols[4] ? cols[4].replace(/"/g, "").trim() : "-";
                document.getElementById('resBiaya').innerText = cols[5] ? "Rp " + cols[5].replace(/"/g, "").trim() : "-";
                
                // Atur Warna Status
                const teksLow = statusTeks.toLowerCase();
                if (teksLow.includes("selesai") || teksLow.includes("ambil")) {
                    statusLabel.style.backgroundColor = "#28a745";
                    statusLabel.style.color = "white";
                } else if (teksLow.includes("batal")) {
                    statusLabel.style.backgroundColor = "#dc3545";
                    statusLabel.style.color = "white";
                } else {
                    statusLabel.style.backgroundColor = "#ffd700";
                    statusLabel.style.color = "black";
                }

                hasil.style.display = "block";
                ketemu = true;
                break;
            }
        }

        if (!ketemu) {
            alert("Nomor Nota '" + inputUser + "' tidak ditemukan.");
            hasil.style.display = "none";
        }

    } catch (error) {
        console.error("Detail Error:", error);
        alert("Koneksi gagal, pastikan koneksi internet Anda stabil.");
    }
}

const RSS_URL = 'https://www.antaranews.com/rss/tekno.xml';
const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`;


async function loadNewsZKM() {
    const container = document.getElementById('news-feed-container');
    
    // PERBAIKAN: Jika container tidak ada (seperti di halaman kontak), stop fungsi di sini
    if (!container) return; 
        
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.status === 'ok') {
            container.innerHTML = '';

            data.items.slice(0, 6).forEach(item => {
                let finalImg = item.thumbnail || (item.enclosure ? item.enclosure.link : '');

                if (!finalImg || finalImg === "") {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = item.description;
                    const imgInDesc = tempDiv.querySelector('img');
                    finalImg = imgInDesc ? imgInDesc.src : 'https://via.placeholder.com/400x250/000000/00d2ff?text=ZKM+NEWS';
                }

                const cardHTML = `
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100 bg-dark border-secondary text-white shadow-sm">
                            <div style="overflow:hidden;">
                                <img src="${finalImg}" class="card-img-top" style="height: 200px; object-fit: cover;">
                            </div>
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title text-info">${item.title}</h5>
                                <p class="card-text small text-secondary">
                                    ${item.description.replace(/<[^>]*>?/gm, '').substring(0, 100)}...
                                </p>
                                <div class="mt-auto">
                                    <hr class="border-secondary">
                                    <a href="${item.link}" target="_blank" class="btn btn-outline-info btn-sm w-100 fw-bold">BACA SELENGKAPNYA</a>
                                </div>
                            </div>
                        </div>
                    </div>`;
                container.innerHTML += cardHTML;
            });
        }
    } catch (error) {
        console.error("Error ZKM News:", error);
        // Cek lagi untuk keamanan ekstra sebelum mengisi error message
        if (container) container.innerHTML = '<p class="text-center text-danger">Koneksi bermasalah.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadNewsZKM);

// javascript entuk mengirim pesan langsung ke wa
document.addEventListener('DOMContentLoaded', function() {
    const from = document.getElementById('waFrom');

    from.onsubmit = function(e) {
        e.preventDefault(); // Menghentikan refresh

        try {
            // Ambil data
            const n = document.getElementById('nama').value;
            const t = document.getElementById('tipe_hp').value;
            const m = document.getElementById('masalah').value;
            const no = "6285722755070";

            const pesan = `Halo ZKM Servis, saya *${n}*.\nHandphone: ${t}\nDengan Kendala: ${m}`;
            const link = "https://wa.me/" + no + "?text=" + encodeURIComponent(pesan);

            // alert("Data tervalidasi. Mengalihkan ke WhatsApp...");
            
            // Eksekusi Pindah Halaman
            window.location.href = link; 

        } catch (err) {
            alert("Terjadi kesalahan teknis: " + err.message);
        }

        return false;
    };
});
