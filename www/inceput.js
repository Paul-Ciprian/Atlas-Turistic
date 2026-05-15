// === FUNCTII UTILIZARE (UI) ===
function afiseazaToast(mesaj) {
    const toast = document.getElementById("toastNotificare");
    if(!toast) return;
    toast.textContent = mesaj;
    toast.classList.add("arata");
    setTimeout(() => {
        toast.classList.remove("arata");
    }, 3000);
}

// === TEMA (DARK MODE) ===
const toggleButton = document.getElementById("toggleDarkMode");
const temaCurenta = localStorage.getItem("tema_atlas");

if (temaCurenta === "dark") {
    document.body.classList.add("dark-mode");
    if(toggleButton) toggleButton.textContent = "☀️";
}

if(toggleButton) {
    toggleButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("tema_atlas", "dark");
            toggleButton.textContent = "☀️";
        } else {
            localStorage.setItem("tema_atlas", "light");
            toggleButton.textContent = "🌙";
        }
    });
}

// === FAVORITE ===
const butonFavorit = document.getElementById("salveazaFavorit");
if(butonFavorit) {
    butonFavorit.addEventListener("click", function() {
        let favorite = JSON.parse(localStorage.getItem("destinatii_favorite")) || [];
        const exista = favorite.find(f => f.nume === "Spania");
        
        if(!exista) {
            favorite.push({
                nume: "Spania",
                tara: "Spania",
                steag: "https://flagcdn.com/w320/es.png",
                poza: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
                capitala: "Madrid"
            });
            localStorage.setItem("destinatii_favorite", JSON.stringify(favorite));
            
            butonFavorit.textContent = "Salvat!";
            butonFavorit.style.backgroundColor = "#ff4757";
            butonFavorit.style.color = "white";
            butonFavorit.style.borderColor = "#ff4757";
            afiseazaToast("📍 Spania a fost adăugată în lista ta de favorite!");
        } else {
            afiseazaToast("⚠️ Spania este deja în favorite!");
        }
    });
}

// === CAUTARE ===
const destinatii = [
    { cuvantCheie: "roma", link: "oras.html" },
    { cuvantCheie: "florenta", link: "florenta.html" },
    { cuvantCheie: "paris", link: "paris.html" }
];

const formularCautare = document.getElementById("formularCautare");
const inputCautare = document.getElementById("cautaTara");
const eroareCautare = document.getElementById("eroareCautare");

if (formularCautare) {
    formularCautare.addEventListener("submit", function(event) {
        event.preventDefault();
        const textCautat = inputCautare.value.trim().toLowerCase();
        let destinatieGasita = null;
        
        for (let i = 0; i < destinatii.length; i++) {
            if (destinatii[i].cuvantCheie === textCautat) {
                destinatieGasita = destinatii[i];
                break;
            }
        }

        if (destinatieGasita) {
            if(eroareCautare) eroareCautare.classList.remove("activ");
            window.location.href = destinatieGasita.link;
        } else {
            if(eroareCautare) {
                eroareCautare.textContent = "Ne pare rău, nu avem detalii pentru '" + textCautat + "'.";
                eroareCautare.classList.add("activ");
            }
            if(inputCautare) inputCautare.style.boxShadow = "0 0 10px #ff4757";
            setTimeout(() => {
                if(eroareCautare) eroareCautare.classList.remove("activ");
                if(inputCautare) inputCautare.style.boxShadow = "none";
            }, 4000);
            if(inputCautare) inputCautare.value = "";
        }
    });
}

// === VREMEA API ===
function codVreme_Emoji(codVreme, esteNoapte=false){
    if (codVreme ===0) return esteNoapte ? "🌙" : "☀️";
    if (codVreme === 1 || codVreme === 2 || codVreme === 3) return "⛅";
    if (codVreme === 45 || codVreme === 48) return "🌫️";
    if (codVreme === 51 || codVreme === 53 || codVreme === 55) return "🌧️";
    if (codVreme === 56 || codVreme === 57) return "🌨️";
    if (codVreme === 61 || codVreme === 63 || codVreme === 65) return "🌧️";
    if (codVreme === 66 || codVreme === 67) return "🌨️";
    if (codVreme === 71 || codVreme === 73 || codVreme === 75) return "❄️";
    if (codVreme === 77) return "❄️";
    if (codVreme === 80 || codVreme === 81 || codVreme === 82) return "🌧️";
    if (codVreme === 85 || codVreme === 86) return "🌨️";
    if (codVreme === 95 || codVreme === 96 || codVreme === 99) return "⛈️";
}

async function afiseazaVreme(){
    const loadingVreme = document.getElementById("loadingVreme");
    const liniiVreme = document.querySelectorAll(".linie-vreme");
    const separator = document.querySelector(".separator-vreme");
    
    // Ascundem datele initiale din html ca sa se vada doar loader-ul la inceput
    liniiVreme.forEach(l => l.style.display = "none");
    if(separator) separator.style.display = "none";

    try{
        const urlAPI = "https://api.open-meteo.com/v1/forecast?latitude=40.4165&longitude=-3.7026&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto";
        const raspuns = await fetch(urlAPI);
        const dateVreme = await raspuns.json();

        const tempZi = dateVreme.daily.temperature_2m_max;
        const tempNoapte = dateVreme.daily.temperature_2m_min;
        const coduriVreme = dateVreme.daily.weather_code;

        const casuteTempZi = document.querySelectorAll('.temp-zi');
        const casuteTempNoapte = document.querySelectorAll('.temp-noapte');
        const casuteIconZi = document.querySelectorAll('.icon-zi');
        const casuteIconNoapte = document.querySelectorAll('.icon-noapte');
    
        for(let i=0; i<7; i++){
            if(casuteTempZi[i]) casuteTempZi[i].textContent = Math.round(tempZi[i]);
            if(casuteTempNoapte[i]) casuteTempNoapte[i].textContent = Math.round(tempNoapte[i]);
            if(casuteIconZi[i]) casuteIconZi[i].textContent = codVreme_Emoji(coduriVreme[i], false);
            if(casuteIconNoapte[i]) casuteIconNoapte[i].textContent = codVreme_Emoji(coduriVreme[i], true);
        }

        // Dupa ce am adus datele cu succes, ascundem spinner-ul si afisam liniile de vreme
        if(loadingVreme) loadingVreme.style.display = "none";
        liniiVreme.forEach(l => l.style.display = "flex");
        if(separator) separator.style.display = "block";

    } catch (eroare){
        console.error("Nu s-a putut prelua vremea:", eroare);
        if(loadingVreme) loadingVreme.innerHTML = "<span style='color:red;'>Eroare la preluarea datelor.</span>";
    }
}

afiseazaVreme();