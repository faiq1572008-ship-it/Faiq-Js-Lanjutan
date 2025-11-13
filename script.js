const inputSuhu = document.getElementById("inputSuhu");
const dariSatuan = document.getElementById("dariSatuan");
const keSatuan = document.getElementById("keSatuan");
const hasil = document.getElementById("hasil");
const konversiBtn = document.getElementById("konversiBtn");
const resetBtn = document.getElementById("resetBtn");

konversiBtn.addEventListener("click", () => {
  const nilai = parseFloat(inputSuhu.value);
  const dari = dariSatuan.value;
  const ke = keSatuan.value;

  if (isNaN(nilai)) {
    hasil.textContent = "Masukkan angka yang valid!";
    hasil.style.color = "#ff5555";
    hasil.classList.add("show");
    return;
  }

  let celsius;

  // Konversi ke Celsius dulu
  switch (dari) {
    case "celsius":
      celsius = nilai;
      break;
    case "fahrenheit":
      celsius = (nilai - 32) * (5 / 9);
      break;
    case "kelvin":
      celsius = nilai - 273.15;
      break;
  }

  // Dari Celsius ke satuan tujuan
  let hasilAkhir;
  switch (ke) {
    case "celsius":
      hasilAkhir = celsius;
      break;
    case "fahrenheit":
      hasilAkhir = (celsius * 9) / 5 + 32;
      break;
    case "kelvin":
      hasilAkhir = celsius + 273.15;
      break;
  }

  // Efek animasi muncul hasil
  hasil.classList.remove("show"); // reset animasi
  void hasil.offsetWidth; // trik agar animasi bisa diulang
  hasil.textContent = `Hasil: ${hasilAkhir.toFixed(2)} ${getSimbol(ke)}`;
  hasil.style.color = "#00ffcc";
  hasil.classList.add("show");
});

resetBtn.addEventListener("click", () => {
  inputSuhu.value = "";
  hasil.textContent = "Hasil: -";
  hasil.classList.remove("show");
});

function getSimbol(satuan) {
  if (satuan === "celsius") return "°C";
  if (satuan === "fahrenheit") return "°F";
  if (satuan === "kelvin") return "K";
}
