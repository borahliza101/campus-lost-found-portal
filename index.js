window.addEventListener("load", async function() {

    // Login check
    checkAuth();

   
    // Load recent items
    loadRecentItems();
});

async function loadRecentItems() {

    try {

        const response =
            await fetch('http://localhost:5000/items');

        const allItems =
            await response.json();

        const recentItems =
            allItems.slice(-3).reverse();

        const container =
            document.getElementById("recentItems");

        // No items
        if (recentItems.length === 0) {

            container.innerHTML = `
                <p style="
                    text-align:center;
                    color:#888;
                    margin-top:40px;
                ">
                    No recent reports yet.
                </p>
            `;

            return;
        }

        container.innerHTML = `

            <h2>
                Recently Reported Items
            </h2>

            <div class="recent-items-wrapper">

                ${recentItems.map(item => `

                    <div class="recent-item-card">

                        <img
                            src="${item.image || 'https://via.placeholder.com/300'}"
                            alt="item"
                        >

                        <div class="recent-details">

                            <span class="mini-badge ${item.type.toLowerCase()}">
                                ${item.type}
                            </span>

                            <h4>
                                ${item.name}
                            </h4>

                            <p>
                                📍 ${item.location}
                            </p>

                            <p>
                                📅 ${item.date}
                            </p>

                        </div>

                    </div>

                `).join('')}

            </div>
        `;

    } catch (error) {

        console.log(error);
    }
}

function logout() {

    localStorage.clear();

    window.location.href = "login.html";
}