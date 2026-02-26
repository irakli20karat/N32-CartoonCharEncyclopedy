const searchSpecific = document.getElementById("searchSpecific");
const idInput = document.getElementById("idInput");
const resultsContainer = document.getElementsByClassName("body-container")[0];
const url = `https://rickandmortyapi.com/api/character/`;

const resultCard = (data) => `
    <div class="char-card">
        <img src="${data.image}" alt="${data.name}" class="char-image">
        <p class="char-info ${data.status.toLowerCase()}">${data.name}</p>
        <p class="char-info">Status: ${data.status}</p>
        <p class="char-info">Species: ${data.species}</p>
    </div>
`;

const display = (data) => {
    resultsContainer.innerHTML = "";
    data.forEach(e => {
        resultsContainer.innerHTML += resultCard(e);
    });
}

const getData = async (id) => {
    resultsContainer.innerHTML = "<p class='body-plain-text'>Loading...</p>";
    const result = await fetch(`${url}?name=${id}`);
    if (result.status != 200) {
        resultsContainer.innerHTML = "<p class='body-plain-text'>Couldn't load!</p>";
        return;
    }
    const data = await result.json();
    return data;
}

searchSpecific.addEventListener("click", async () => {
    const id = idInput.value.trim();

    if (!id) {
        const result = await fetch(`${url}?count=20`);
        const data = await result.json();
        display(data.results);
        return;
    }

    let data = await getData(id);
    if (data) display(data.results);
});

window.onload = async () => {
    const result = await fetch(url);
    const data = await result.json();
    display(data.results);
}