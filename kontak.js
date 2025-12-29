document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('waFrom');

    if (!form) {
        alert("EROR: Form dengan ID 'waFrom' tidak ditemukan di halaman ini!");
        return;
    }

    form.onsubmit = function(e) {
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