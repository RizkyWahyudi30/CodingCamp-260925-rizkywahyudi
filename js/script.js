// untuk text welcome
let user = document.getElementById("welcomeUser");
let userName = prompt("Enter your name...");
if (userName) {
  user.textContent = `Hi ${userName}, Welcome to Website`;
}

// untuk message form
const messageForm = document.getElementById("messageForm");
const result = document.getElementById("result");

messageForm.addEventListener("submit", function (e) {
  e.preventDefault(); // agar halaman tidak reload

  // ambil nilai inputan
  const nama = document.getElementById("nama").value;
  const tanggalLahir = document.getElementById("tanggalLahir").value;
  const gender = document.querySelector("input[name='jenisKelamin']:checked");
  const pesan = document.getElementById("pesan").value;

  // cek semua input
  if (!nama || !tanggalLahir || !gender || !pesan) {
    alert("Mohon isi semua field");
    return;
  } else {
    alert("Terimakasih sudah mengisi");
  }

  // tampilkan hasil di bawah form
  result.innerHTML = `
    <h3 class="font-semibold text-lg">Hasil Input:</h3>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
    <p><strong>Pesan:</strong> ${pesan}</p>
  `;
  result.classList.remove("hidden");
});
