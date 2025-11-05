// logic.js
import { db } from "./firebase-config.js";
import { collection, addDoc, getDocs } 
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const btnSimpan = document.getElementById("btnSimpan");
const form = document.getElementById("nilaiForm");
const tabelContainer = document.getElementById("tabelContainer");
const btnTampil = document.getElementById("btnTampil");

// SIMPAN DATA
if (btnSimpan) {
  btnSimpan.addEventListener("click", async () => {
    const nim = document.getElementById("nim").value.trim();
    const nama = document.getElementById("nama").value.trim();
    const matkul = document.getElementById("matkul").value.trim();
    const nilai = parseInt(document.getElementById("nilai").value);

    if (!nim || !nama || !matkul || isNaN(nilai)) {
      alert("Semua kolom harus diisi.");
      return;
    }

    try {
      await addDoc(collection(db, "nilai_mahasiswa"), { nim, nama, matkul, nilai });
      alert("Data berhasil disimpan!");
      form.reset();
    } catch (err) {
      console.error("Gagal menyimpan data:", err);
      alert("Terjadi kesalahan saat menyimpan data.");
    }
  });
}

// TAMPILKAN DATA
if (btnTampil) {
  btnTampil.addEventListener("click", async () => {
    try {
      console.log("Memuat data dari Firestore...");
      const snapshot = await getDocs(collection(db, "nilai_mahasiswa"));
      let html = `
        <table class="table table-bordered mt-3">
          <thead class="table-light">
            <tr><th>NIM</th><th>Nama</th><th>Mata Kuliah</th><th>Nilai</th></tr>
          </thead>
          <tbody>
      `;
      snapshot.forEach((docItem) => {
        const d = docItem.data();
        html += `<tr><td>${d.nim}</td><td>${d.nama}</td><td>${d.matkul}</td><td>${d.nilai}</td></tr>`;
      });
      html += `</tbody></table>`;
      tabelContainer.innerHTML = html;
    } catch (error) {
      console.error("Gagal memuat data:", error);
      tabelContainer.innerHTML = `<p class="text-danger">Gagal memuat data!</p>`;
    }
  });
}
