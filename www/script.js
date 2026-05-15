// === DARK MODE ===
const btnTema = document.getElementById("toggleDarkMode");
if (localStorage.getItem("tema_atlas") === "dark") {
    document.body.classList.add("dark-mode");
    if(btnTema) btnTema.textContent = "☀️";
}
if(btnTema) {
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const esteDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("tema_atlas", esteDark ? "dark" : "light");
        btnTema.textContent = esteDark ? "☀️" : "🌙";
    });
}

// === SLIDER HOTELURI ===
function scrollHoteluri(valoare) {
    const slider = document.getElementById('hotelSlider');
    if (slider) slider.scrollBy({ left: valoare, behavior: 'smooth' });
}

// === AJAX: Încărcare Recenzii și Obiective fără sclipire ===
function incarcaHotel(id, element) {
    // Evidențiază cardul selectat
    document.querySelectorAll('.hotel-card-ajax').forEach(el => el.style.border = "1px solid rgba(255,255,255,0.2)");
    element.style.border = "3px solid #3b82f6";

    const container = document.getElementById('detaliiHotelDinamice');
    const params = new URLSearchParams(window.location.search);
    const oras = params.get('nume_oras') || 'Roma';

    // Cerem PHP-ului doar bucățica de cod pentru hotel
    fetch(`oras.php?nume_oras=${oras}&hotel_id=${id}&ajax_hotel=1`)
        .then(res => res.text())
        .then(html => {
            container.innerHTML = html;
            container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
}

function inchideDetalii() {
    document.getElementById('detaliiHotelDinamice').innerHTML = '';
}

// === FAVORITE ===
function toggleFavorit(nume, tara, poza, steag, capitala) {
    let favorite = JSON.parse(localStorage.getItem("destinatii_favorite")) || [];
    const index = favorite.findIndex(f => f.nume === nume);
    const btn = document.getElementById("btnInimaDinamica");

    if (index === -1) {
        favorite.push({ nume, tara, poza, steag, capitala });
        localStorage.setItem("destinatii_favorite", JSON.stringify(favorite));
        btn.classList.add("activ");
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    } else {
        favorite.splice(index, 1);
        localStorage.setItem("destinatii_favorite", JSON.stringify(favorite));
        btn.classList.remove("activ");
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    }
}