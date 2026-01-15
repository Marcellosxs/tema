// Selectare elemente din DOM
const loadHouseBtn = document.getElementById("load-house-btn");
const houseImage = document.getElementById("house-image");
const houseTableBody = document.querySelector("#house-table tbody");

// Număr aproximativ de Houses în API
const MAX_HOUSES = 444;

// Event listener
loadHouseBtn.addEventListener("click", loadRandomHouse);

// Funcția principală
async function loadRandomHouse() {
    console.log("🔵 Buton apăsat: încărcare House random");

    // Curățăm datele vechi
    houseTableBody.innerHTML = "";
    houseImage.src = "";
    houseImage.alt = "Se încarcă imaginea House-ului...";

    // Generăm un ID random
    const randomId = Math.floor(Math.random() * MAX_HOUSES) + 1;
    const apiUrl = `https://anapioficeandfire.com/api/houses/${randomId}`;

    console.log("📡 Cerere trimisă către API:", apiUrl);

    try {
        const response = await fetch(apiUrl);

        console.log("📥 Răspuns primit:", response.status);

        if (!response.ok) {
            throw new Error(`Eroare HTTP: ${response.status}`);
        }

        const house = await response.json();
        console.log("📦 Date House primite:", house);

        populateHouse(house);

    } catch (error) {
        console.error("❌ Eroare la fetch House:", error);
        alert("Eroare: API-ul nu a răspuns sau datele nu au putut fi încărcate.");
    }
}

// Populează UI-ul cu datele primite
function populateHouse(house) {
    console.log("🧩 Populare date House în UI");

    // Imagine House (placeholder dinamic)
    const houseName = house.name || "House necunoscut";
    houseImage.src = `https://via.placeholder.com/600x300?text=${encodeURIComponent(houseName)}`;
    houseImage.alt = houseName;

    // Rând 1 – Nume House
    addTableRow("Nume House", house.name || "N/A");

    // Rând 2 – Regiune
    addTableRow("Regiune", house.region || "N/A");

    // Rând 3 – Cuvinte (Words)
    addTableRow("Deviză", house.words || "N/A");

    // Rând 4 – Fondată
    addTableRow("Fondată", house.founded || "N/A");

    // Rând 5 – Lord curent
    addTableRow("Lord Curent", house.currentLord || "N/A");

    console.log("✅ UI populat cu succes");
}

// Funcție utilitară pentru tabel
function addTableRow(label, value) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = label;

    const valueCell = document.createElement("td");
    valueCell.textContent = value;

    row.appendChild(nameCell);
    row.appendChild(valueCell);
    houseTableBody.appendChild(row);
}
function getHouseImageUrl(houseName) {
  const mapping = {
    "House Stark": "https://example.com/stark-sigil.png",
    "House Lannister": "https://example.com/lannister-sigil.png",
    "House Baratheon": "https://example.com/baratheon-sigil.png",
    "House Targaryen": "https://example.com/targaryen-sigil.png",
    // ... alte case
  };
  return mapping[houseName] || "default-house-image.png";
}
houseImage.src = getHouseImageUrl(house.name);
houseImage.alt = house.name;