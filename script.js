//membuat jam
const waktu = document.getElementById("jam")
const tgg = document.getElementById("tanggal")
const slm = document.getElementById("salam")

function updateJam() {
    const sekarang = new Date()

    //jam
    const jam = sekarang.getHours()
    const menit = sekarang.getMinutes()
    const detik = sekarang.getSeconds()

    const jamFormat = jam.toString().padStart(2, '0')
    const menitFormat = menit.toString().padStart(2, '0')
    const detikFormat = detik.toString().padStart(2, '0')

    waktu.textContent = `${jamFormat}:${menitFormat}:${detikFormat}`

    //tanggal
    const namaHari = sekarang.toLocaleDateString("en-US", {weekday: "long"})
    const namaBulan = sekarang.toLocaleDateString("en-US", {month: "long"})
    const namaTgl = sekarang.getDate()
    const tahun = sekarang.getFullYear()

    tgg.textContent = `${namaHari}, ${namaBulan} ${namaTgl} ${tahun}`

    if(jam < 12){
        slm.textContent = "Good Morning"
    } else if(jam >= 12 && jam < 18){
        slm.textContent = "Good Afternoon"
    } else {
        slm.textContent = "Good Evening"
    }

}
updateJam();
setInterval(updateJam, 1000);