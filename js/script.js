// ==============================
// LOGIN (hanya jalan kalau ada form login)
// ==============================
document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {

    loginForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if (email === "admin@ut.ac.id" && password === "12345") {
        alert("Login berhasil!");
        window.location.href = "dashboard.html";
      } else {
        alert("Email/password salah");
      }
    });

  }

  // lupa password
  const forgotPassword = document.getElementById("forgotPassword");
  if (forgotPassword) {
    forgotPassword.addEventListener("click", function(e) {
      e.preventDefault();
      alert("Reset password hubungi Hallo UT");
    });
  }

  // daftar
  const register = document.getElementById("register");
  if (register) {
    register.addEventListener("click", function(e) {
      e.preventDefault();
      alert("Fitur belum tersedia");
    });
  }

  // ==============================
  // DASHBOARD GREETING
  // ==============================
  const greetingEl = document.getElementById("greetingText");

  if (greetingEl) {

    const hour = new Date().getHours();

    let greeting = "";

    if (hour < 11) greeting = "Selamat Pagi";
    else if (hour < 15) greeting = "Selamat Siang";
    else if (hour < 18) greeting = "Selamat Sore";
    else greeting = "Selamat Malam";

    greetingEl.innerText = greeting;
  }

  // ==============================
  // SIDEBAR ACTIVE MENU
  // ==============================
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach(item => {
    item.addEventListener("click", function () {
      navItems.forEach(i => i.classList.remove("active"));
      this.classList.add("active");
    });
  });

});

function cariDO() {

  const input = document.getElementById("noDO").value;
  const hasil = document.getElementById("hasilTracking");

  const data = dataTracking[input];

  if (!data) {
    hasil.innerHTML = `<p class="text-red">❌ Data DO tidak ditemukan</p>`;
    return;
  }

  let perjalananHTML = "";

  data.perjalanan.forEach(item => {
    perjalananHTML += `
      <div class="timeline-item">
        <div class="timeline-waktu">⏰ ${item.waktu}</div>
        <div class="timeline-keterangan">📍 ${item.keterangan}</div>
      </div>
    `;
  });

  hasil.innerHTML = `
    <div class="card mt-4">

      <div class="card-header">
        <h3>📦 Hasil Tracking</h3>
      </div>

      <div class="card-body">

        <p><b>👤 Nama:</b> ${data.nama}</p>
        <p><b>🚚 Status:</b> ${data.status}</p>
        <p><b>📍 Ekspedisi:</b> ${data.ekspedisi}</p>
        <p><b>📅 Tanggal Kirim:</b> ${data.tanggalKirim}</p>
        <p><b>💰 Total:</b> ${data.total}</p>

        <hr>

        <h4>📊 Perjalanan</h4>

        ${perjalananHTML}

      </div>

    </div>
  `;
}

// ======================
// LOAD STOK
// ======================
function loadStok() {

  const tabel = document.getElementById("tabelStok");

  if (!tabel) return;

  tabel.innerHTML = "";

  if (typeof dataBahanAjar === "undefined") {
    console.log("dataBahanAjar belum ke-load");
    return;
  }

  dataBahanAjar.forEach((item, index) => {

    tabel.innerHTML += `
      <tr>
        <td>
          <img src="${item.cover}" width="50" style="border-radius:6px;">
        </td>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.stok}</td>
        <td>
          <button onclick="hapusStok(${index})"
            style="background:red;color:white;border:none;padding:5px 8px;border-radius:5px;cursor:pointer;">
            Hapus
          </button>
        </td>
      </tr>
    `;

  });

}


// ======================
// TAMBAH STOK
// ======================
function tambahStok() {

  const kode = document.getElementById("kodeBarang").value;
  const nama = document.getElementById("namaBarang").value;
  const jenis = document.getElementById("jenisBarang").value;
  const stok = document.getElementById("stokBarang").value;

  if (!kode || !nama || !jenis || !stok) {
    alert("Isi semua data dulu!");
    return;
  }

  dataBahanAjar.push({
    kodeBarang: kode,
    namaBarang: nama,
    jenisBarang: jenis,
    stok: stok,
    cover: "assets/default.jpg"
  });

  loadStok();

  document.getElementById("kodeBarang").value = "";
  document.getElementById("namaBarang").value = "";
  document.getElementById("jenisBarang").value = "";
  document.getElementById("stokBarang").value = "";

  alert("Stok berhasil ditambahkan!");

}


// ======================
// HAPUS STOK
// ======================
function hapusStok(index) {

  const yakin = confirm("Yakin mau hapus data ini?");

  if (!yakin) return;

  dataBahanAjar.splice(index, 1);

  loadStok();

}


// ======================
// AUTO LOAD
// ======================
document.addEventListener("DOMContentLoaded", () => {
  loadStok();
});