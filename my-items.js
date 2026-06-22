window.addEventListener("load", () => {

    // AUTH CHECK
    checkAuth();

    const currentReg =
        localStorage.getItem("userReg");

    document.getElementById("displayReg")
        .innerText = currentReg;

    loadMyItems(currentReg);
});

async function loadMyItems(reg) {

    const container =
        document.getElementById("myItemsList");

    try {

        const response =
            await fetch(
                `http://localhost:5000/items?userReg=${reg}`
            );

        const myItems =
            await response.json();

        /* =========================================
           UPDATE STATS
        ========================================= */

        document.getElementById("totalReports")
            .innerText = myItems.length;

        const activeItems =
            myItems.filter(item =>
                item.status === "Active"
            ).length;

        document.getElementById("activeReports")
            .innerText = activeItems;

        /* =========================================
           EMPTY STATE
        ========================================= */

        if (myItems.length === 0) {

            container.innerHTML = `

                <div class="empty-state">

                    <h2>
                        No Reports Yet
                    </h2>

                    <p>
                        You haven't reported any items yet.
                    </p>

                    <br>

                    <a href="report.html"
                       style="
                            color:#2563eb;
                            text-decoration:none;
                            font-weight:700;
                       ">

                        Report an Item Now

                    </a>

                </div>

            `;

            return;
        }

        /* =========================================
           RENDER ITEMS
        ========================================= */

        container.innerHTML =
            myItems.map(item => `

            <div class="item-row
                ${item.type === 'Found'
                    ? 'found-type'
                    : ''}
            ">

                <div class="item-info">

                    <img
                        src="${
                            item.image ||
                            'https://via.placeholder.com/100'
                        }"

                        class="item-image"
                    >

                    <div class="item-content">

                        <div class="item-top">

                            <h3>
                                ${item.name}
                            </h3>

                            <span class="
                                status
                                ${item.status === 'Resolved'
                                    ? 'resolved'
                                    : 'active'}
                            ">

                                ${item.status}

                            </span>

                            <span class="item-type">

                                ${item.type}

                            </span>

                        </div>

                        <p class="item-meta">

                            📍 ${item.location}

                            &nbsp;&nbsp;

                            📅 ${item.date}

                        </p>

                        <p class="item-desc">

                            "${item.desc}"

                        </p>

                    </div>

                </div>

                <div class="item-actions">

                    ${
                        item.status !== "Resolved"
                        ?
                        `
                        <button
                            class="resolve-btn"
                            onclick="resolveItem('${item._id}')"
                        >

                            Mark Resolved

                        </button>
                        `
                        :
                        ""
                    }

                    <button
                        class="delete-btn"
                        onclick="deleteItem('${item._id}')"
                    >

                        Remove

                    </button>

                </div>

            </div>

        `).join('');

    } catch (error) {

        console.log(error);

        container.innerHTML = `

            <div class="empty-state">

                <h2>
                    Error Loading Items
                </h2>

                <p>
                    Something went wrong.
                </p>

            </div>

        `;
    }
}

/* =========================================
   DELETE ITEM
========================================= */

async function deleteItem(id) {

    if (
        confirm(
            "Are you sure you want to remove this report?"
        )
    ) {

        try {

            await fetch(
                `http://localhost:5000/items/${id}`,
                {
                    method: 'DELETE'
                }
            );

            const currentReg =
                localStorage.getItem("userReg");

            loadMyItems(currentReg);

        } catch (error) {

            console.log(error);

            alert("Error deleting item");
        }
    }
}

/* =========================================
   RESOLVE ITEM
========================================= */

async function resolveItem(id) {

    try {

        await fetch(

            `http://localhost:5000/items/${id}/resolve`,

            {
                method: 'PUT'
            }
        );

        const currentReg =
            localStorage.getItem("userReg");

        loadMyItems(currentReg);

    } catch (error) {

        console.log(error);

        alert("Error updating status");
    }
}

/* =========================================
   LOGOUT
========================================= */

function logout() {

    localStorage.clear();

    window.location.href = "login.html";
}