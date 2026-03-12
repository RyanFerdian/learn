var modeSaatIni = localStorage.getItem('mode') || 'gelap';

if (modeSaatIni === 'terang') {
  document.body.classList.add('mode-terang');
  document.getElementById('tombol-mode').innerText = '☀️ Light Mode';
} else {
  document.getElementById('tombol-mode').innerText = '🌙 Dark Mode';
}

// mengganti mode
function gantiMode() {
  var sedangTerang = document.body.classList.contains('mode-terang');

  if (sedangTerang) {
    document.body.classList.remove('mode-terang');
    document.getElementById('tombol-mode').innerText = '🌙 Dark Mode';
    localStorage.setItem('mode', 'gelap');
  } else {
    document.body.classList.add('mode-terang');
    document.getElementById('tombol-mode').innerText = '☀️ Light Mode';
    localStorage.setItem('mode', 'terang');
  }
}

// JAM DIGITAL
var namaHari  = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var namaBulan = ['January', 'February', 'March', 'April', 'May', 'June',
                 'July', 'August', 'September', 'October', 'November', 'December'];

function updateJam() {
  var sekarang = new Date();

  var jam   = String(sekarang.getHours()).padStart(2, '0');
  var menit = String(sekarang.getMinutes()).padStart(2, '0');
  var detik = String(sekarang.getSeconds()).padStart(2, '0');

  document.getElementById('jam').innerText = jam + ':' + menit + ':' + detik;

  var hari    = namaHari[sekarang.getDay()];
  var bulan   = namaBulan[sekarang.getMonth()];
  var tanggal = sekarang.getDate();
  var tahun   = sekarang.getFullYear();
  document.getElementById('tanggal').innerText = hari + ', ' + bulan + ' ' + tanggal + ', ' + tahun;

  var angkaJam = sekarang.getHours();
  var sapaan = 'Selamat Malam 🌙';
  if (angkaJam >= 5  && angkaJam < 12) sapaan = 'Selamat Pagi ☀️';
  if (angkaJam >= 12 && angkaJam < 15) sapaan = 'Selamat Siang 🌤️';
  if (angkaJam >= 15 && angkaJam < 18) sapaan = 'Selamat Sore 🌇';
  document.getElementById('sapaan').innerText = sapaan;
}

updateJam();
setInterval(updateJam, 1000);


// FOCUS TIMER
var totalDetik     = 25 * 60;
var intervalTimer  = null;
var sedangBerjalan = false;

function formatWaktu(detik) {
  var menit     = Math.floor(detik / 60);
  var sisaDetik = detik % 60;
  return String(menit).padStart(2, '0') + ':' + String(sisaDetik).padStart(2, '0');
}

function updateTampilanTimer() {
  document.getElementById('tampilan-timer').innerText = formatWaktu(totalDetik);
}

function mulaiTimer() {
  if (sedangBerjalan) return;
  sedangBerjalan = true;

  intervalTimer = setInterval(function() {
    if (totalDetik <= 0) {
      berhentiTimer();
      return;
    }
    totalDetik--;
    updateTampilanTimer();
  }, 1000);
}

function berhentiTimer() {
  clearInterval(intervalTimer);
  sedangBerjalan = false;
}

function resetTimer() {
  berhentiTimer();
  totalDetik = 25 * 60;
  updateTampilanTimer();
}

// DAFTAR TUGAS
var daftarTugas = JSON.parse(localStorage.getItem('tugas') || '[]');

function simpanTugas() {
  localStorage.setItem('tugas', JSON.stringify(daftarTugas));
}

function tampilkanTugas() {
  var ul = document.getElementById('daftar-tugas');
  ul.innerHTML = '';

  for (var i = 0; i < daftarTugas.length; i++) {
    var tugas = daftarTugas[i];

    var li = document.createElement('li');
    if (tugas.selesai) {
      li.className = 'tugas-selesai';
    }

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = tugas.selesai;
    checkbox.setAttribute('data-index', i);
    checkbox.onclick = function() {
      var idx = this.getAttribute('data-index');
      daftarTugas[idx].selesai = !daftarTugas[idx].selesai;
      simpanTugas();
      tampilkanTugas();
    };

    var label = document.createElement('label');
    label.innerText = tugas.teks;

    var tombolHapus = document.createElement('button');
    tombolHapus.innerText = 'Delete';
    tombolHapus.className = 'btn-merah';
    tombolHapus.setAttribute('data-index', i);
    tombolHapus.onclick = function() {
      var idx = this.getAttribute('data-index');
      daftarTugas.splice(idx, 1);
      simpanTugas();
      tampilkanTugas();
    };

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(tombolHapus);
    ul.appendChild(li);
  }
}

function tambahTugas() {
  var input = document.getElementById('input-tugas');
  var teks  = input.value.trim();
  if (teks === '') return;

  daftarTugas.push({ teks: teks, selesai: false });
  simpanTugas();
  tampilkanTugas();
  input.value = '';
}

document.getElementById('input-tugas').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') tambahTugas();
});

tampilkanTugas();


// QUICK LINKS
var daftarLink = JSON.parse(localStorage.getItem('links') || '[]');

function simpanLink() {
  localStorage.setItem('links', JSON.stringify(daftarLink));
}

function tampilkanLink() {
  var container = document.getElementById('daftar-link');
  container.innerHTML = '';

  for (var i = 0; i < daftarLink.length; i++) {
    var link = daftarLink[i];

    var a = document.createElement('a');
    a.href   = link.url;
    a.target = '_blank';
    a.className = 'chip-link';
    a.innerText = link.nama;

    var tombolX = document.createElement('button');
    tombolX.innerText = '✕';
    tombolX.className = 'tombol-hapus-link';
    tombolX.setAttribute('data-index', i);
    tombolX.onclick = function(e) {
      e.preventDefault();
      var idx = this.getAttribute('data-index');
      daftarLink.splice(idx, 1);
      simpanLink();
      tampilkanLink();
    };

    a.appendChild(tombolX);
    container.appendChild(a);
  }
}

function tambahLink() {
  var nama = document.getElementById('nama-link').value.trim();
  var url  = document.getElementById('url-link').value.trim();
  if (nama === '' || url === '') return;

  if (url.indexOf('http') !== 0) {
    url = 'https://' + url;
  }

  daftarLink.push({ nama: nama, url: url });
  simpanLink();
  tampilkanLink();

  document.getElementById('nama-link').value = '';
  document.getElementById('url-link').value  = '';
}

document.getElementById('url-link').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') tambahLink();
});

tampilkanLink();