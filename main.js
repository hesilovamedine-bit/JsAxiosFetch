const API_URL = "https://northwind.vercel.app/api/suppliers";

let localData = []; 

const container = document.getElementById("cardContainer");
const form = document.getElementById("dataForm");

async function loadData() {
    const res = await axios.get(API_URL);
    localData = res.data; 

    renderCards();
}

function renderCards() {
    container.innerHTML = "";

    localData.forEach(item => {
        container.innerHTML += `
            <div class="col-4">
                <div class="card p-3">

                    <h5>${item.companyName}</h5>
                    <p>${item.contactName}</p>

                    <button class="btn btn-info mb-2" onclick="goDetail(${item.id})">Detail</button>

                    <button class="btn btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            </div>
        `;
    });
}

function deleteItem(id) {
    localData = localData.filter(x => x.id !== id);
    renderCards();
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const newItem = {
        id: Date.now(), 
        companyName: document.getElementById("nameInput").value,
        contactName: document.getElementById("descInput").value
    };

    localData.push(newItem);

    form.reset();
    renderCards();
});

function goDetail(id) {
    window.location.href = `detail.html?id=${id}`;
}

loadData();
