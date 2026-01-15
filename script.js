const loadBtn = document.getElementById("loadHousesBtn");
const housesContainer = document.getElementById("housesContainer");
const alertBox = document.getElementById("alert");

loadBtn.addEventListener("click", loadHouses);

function showError(message) {
    console.error("UI ERROR:", message);
    alertBox.textContent = message;
    alertBox.classList.remove("hidden");
}

function clearError() {
    alertBox.classList.add("hidden");
    alertBox.textContent = "";
}

async function loadHouses() {
    console.log("🔵 Buton apăsat – pornire încărcare Case");
    clearError();
    housesContainer.innerHTML = "";

    const apiUrl = "https://anapioficeandfire.com/api/houses?page=1&pageSize=20";

    try {
        console.log("📡 Cerere trimisă către API:", apiUrl);

        const response = await fetch(apiUrl);

        console.log("📥 Răspuns primit:", response.status);

        if (!response.ok) {
            throw new Error(`Eroare HTTP: ${response.status}`);
        }

        const houses = await response.json();
        console.log("📦 Date primite:", houses);

        if (houses.length === 0) {
            throw new Error("Nu au fost găsite Case");
        }

        renderHouses(houses);

        console.log("✅ Case afișate cu succes");

    } catch (error) {
        console.error("❌ Eroare la încărcarea Caselor:", error);
        showError("Eroare la încărcarea Caselor. Verifică consola pentru detalii.");
    }
}

function renderHouses(houses) {
    console.log("🧩 Renderizare Case...");

    houses.forEach((house, index) => {
        console.log(`➡️ Randare Casa #${index + 1}:`, house.name);

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${house.name || "Nume necunoscut"}</h3>
            <p><strong>Regiune:</strong> ${house.region || "N/A"}</p>
            <p><strong>Cuvinte:</strong> ${house.words || "N/A"}</p>
            <p><strong>Fondată:</strong> ${house.founded || "N/A"}</p>
        `;

        housesContainer.appendChild(card);
    });

    console.log("🏁 Renderizare completă");
}