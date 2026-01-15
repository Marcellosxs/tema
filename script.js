const button = document.getElementById("randomBtn");
const characterInfo = document.getElementById("characterInfo");

button.addEventListener("click", getRandomCharacter);

async function getRandomCharacter() {
    characterInfo.innerHTML = "Se încarcă...";

    // API-ul are ~2138 personaje
    const randomId = Math.floor(Math.random() * 2138) + 1;
    const url = `https://anapioficeandfire.com/api/characters/${randomId}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const name = data.name || "Nume necunoscut";
        const gender = data.gender || "Necunoscut";
        const culture = data.culture || "Necunoscut";
        const born = data.born || "Necunoscut";

        characterInfo.innerHTML = `
            <p><span class="label">Nume:</span> ${name}</p>
            <p><span class="label">Gen:</span> ${gender}</p>
            <p><span class="label">Cultură:</span> ${culture}</p>
            <p><span class="label">Născut:</span> ${born}</p>
        `;
    } catch (error) {
        characterInfo.innerHTML = "Eroare la încărcarea personajului 😢";
        console.error(error);
    }
}
