window.addEventListener("load", () => {

    checkAuth();

    loadItems();
});

async function loadItems() {
    const grid = document.getElementById("itemsGrid");

    try {
        const response = await fetch('http://localhost:5000/items');
        const items = await response.json();

        if (items.length === 0) {
            grid.innerHTML = "<p style='text-align:center; grid-column: 1/-1; color: #888;'>No reports found.</p>";
            return;
        }

        grid.innerHTML = items.map(item => `
            <div class="item-card">

    <img
        src="${item.image || 'https://via.placeholder.com/200'}"
        style="
            width:100%;
            height:180px;
            object-fit:cover;
            border-radius:12px;
            margin-bottom:10px;
        "
    >

    <span class="badge ${item.type.toLowerCase()}">
        ${item.type.toUpperCase()}
    </span>

    <h3>${item.name}</h3>

    <p>
        <strong>📍 Location:</strong>
        ${item.location}
    </p>

    <p>
        <strong>📅 Date:</strong>
        ${item.date}
    </p>

    <p>
        <strong>Category:</strong>
        ${item.category}
    </p>

    <p>
        <strong>Status:</strong>
        ${item.status}
    </p>

    <p style="display:none;">
        ${item.desc}
    </p>

    <button class="view-btn"
            onclick="goToDetails('${item._id}')">

        View Full Details

    </button>

</div>
        `).join('');

    } catch (error) {
        console.log(error);
        grid.innerHTML = "<p>Error loading items.</p>";
    }
}
// THE UPDATED SEARCH ENGINE LOGIC
function filterItems() {

    const query =
        document.getElementById("searchBar")
        .value
        .toLowerCase();

    const category =
        document.getElementById("categoryFilter")
        .value;

    const type =
        document.getElementById("typeFilter")
        .value;

    const status =
        document.getElementById("statusFilter")
        .value;

    const cards =
        document.getElementsByClassName("item-card");

    let matchCount = 0;

    for (let i = 0; i < cards.length; i++) {

        const card =
            cards[i];

        const text =
            card.innerText.toLowerCase();

        const matchesSearch =
            text.includes(query);

        const matchesCategory =
            !category ||
            text.includes(category.toLowerCase());

        const matchesType =
            !type ||
            text.includes(type.toLowerCase());

        const matchesStatus =
            !status ||
            text.includes(status.toLowerCase());

        if (
            matchesSearch &&
            matchesCategory &&
            matchesType &&
            matchesStatus
        ) {

            card.style.display = "block";

            matchCount++;

        } else {

            card.style.display = "none";
        }
    }

    // Remove old message
    const oldMsg =
        document.getElementById("noResultsMsg");

    if (oldMsg) oldMsg.remove();

    // No results
    if (matchCount === 0) {

        const grid =
            document.getElementById("itemsGrid");

        const msg =
            document.createElement("p");

        msg.id = "noResultsMsg";

        msg.innerHTML =
            "No matching items found.";

        msg.style.cssText =
            "grid-column:1/-1; text-align:center; color:#888;";

        grid.appendChild(msg);
    }
}

function goToDetails(id) {
    window.location.href = `item-detail.html?id=${id}`;
}