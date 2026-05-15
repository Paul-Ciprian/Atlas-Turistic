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

// === GENERARE SI INJECTARE DATE FAVORITE ===
let destinatiiFavorite = JSON.parse(localStorage.getItem("destinatii_favorite"));

const containerFavorite = document.getElementById("containerFavorite");

function afiseazaFavorite() {
    if (!containerFavorite) return;
    
    containerFavorite.innerHTML = ""; // reset
    
    // Verificam daca e gol si afisam mesajul de explorare
    if (!destinatiiFavorite || destinatiiFavorite.length === 0) {
        containerFavorite.innerHTML = `
            <div class="mesaj-gol">
                <h2>Încă nu ai nicio destinație favorită.</h2>
                <p>Descoperă lumea împreună cu noi!</p>
                <a href="inceput.html" class="buton-exploreaza">Începe să explorezi 🌍</a>
            </div>
        `;
        // Curatam display-ul implicit pentru a permite centrarea placuta
        containerFavorite.style.display = "block";
        return;
    }

    // Reactivam grid-ul in cazul in care a fost "block" in timpul empty-state-ului
    containerFavorite.style.display = "grid";

    // Parcurgere a obiectelor si transformare in HTML daca exista favorite
    let delay = 0.1;

    destinatiiFavorite.forEach((dest, index) => {
        // Creare element card-favorit
        const card = document.createElement("article");
        card.className = "card-favorit";
        card.style.animationDelay = `${delay}s`;
        delay += 0.1; // Pentru cascade animation effects
        
        // Butonul de "Stergere X"
        const btnSterge = document.createElement("button");
        btnSterge.className = "buton-sterge";
        btnSterge.innerHTML = "&#10005;"; // caracter geometric "X" subtire
        btnSterge.title = "Șterge din Favorite";
        btnSterge.addEventListener("click", () => {
            const confirmare = confirm(`Ești sigur că vrei să ștergi ${dest.nume} din locațiile tale favorite?`);
            if(confirmare) {
                // Scoatem obiectul din array
                destinatiiFavorite.splice(index, 1);
                // Salvam noul array inapoi
                localStorage.setItem("destinatii_favorite", JSON.stringify(destinatiiFavorite));
                // Notificam utilizatorul
                afiseazaToast(`🗑️ ${dest.nume} a fost eliminat.`);
                // Rerandam cardurile ca sa-l facem sa dispara
                afiseazaFavorite();
            }
        });

        // Imagine Sus
        const imgDiv = document.createElement("div");
        imgDiv.className = "imagine-locatie";
        imgDiv.style.backgroundImage = `url('${dest.poza}')`;
        
        // Detalii Jos
        const infoDiv = document.createElement("div");
        infoDiv.className = "info-locatie";
        
        const titlu = document.createElement("h2");
        titlu.textContent = dest.nume;
        
        const row = document.createElement("div");
        row.className = "detalii-rand";
        
        // Categorie steag
        const steagImg = document.createElement("img");
        steagImg.src = dest.steag;
        steagImg.alt = `Steag ${dest.tara}`;
        steagImg.className = "steag-mini";
        
        // Text info
        const infoText = document.createElement("span");
        infoText.innerHTML = `Capitală: <strong>${dest.capitala}</strong>`;
        
        // Asambalare bucati
        row.appendChild(steagImg);
        row.appendChild(infoText);
        
        infoDiv.appendChild(titlu);
        infoDiv.appendChild(row);
        
        // Construim layoutul cutiei principale
        card.appendChild(btnSterge); // butonul pus primul ca pozitie
        card.appendChild(imgDiv);
        card.appendChild(infoDiv);
        
        // Adaugare la ecran
        containerFavorite.appendChild(card);
    });
}

afiseazaFavorite();
