function seedObservations() {
    if (localStorage.getItem("seeded")) return;

    const seed = [
        {
            id: "seed-1",
            name: "Andromeda Galaxy",
            nickname: "M31",
            description: "The nearest spiral galaxy to the Milky Way, visible to the naked eye under dark skies. Stunning dust lanes visible through a telescope.",
            ra: "00h 42m 44s",
            dec: "+41° 16′ 09″",
            locationName: "Dark Sky Reserve, Arizona",
            coords: "36.1069° N, 112.1129° W",
            user: "astro_seed",
            date: "2025-01-15T22:10:00.000Z"
        },
        {
            id: "seed-2",
            name: "Orion Nebula",
            nickname: "M42",
            description: "A diffuse nebula in the Milky Way, south of Orion's Belt. One of the most scrutinized and photographed objects in the night sky.",
            ra: "05h 35m 17s",
            dec: "−05° 23′ 28″",
            locationName: "Atacama Desert, Chile",
            coords: "23.4° S, 67.9° W",
            user: "astro_seed",
            date: "2025-01-20T01:15:00.000Z"
        },
        {
            id: "seed-3",
            name: "Pleiades Star Cluster",
            nickname: "M45 / Seven Sisters",
            description: "An open star cluster containing middle-aged hot B-type stars. The cluster is dominated by hot blue and luminous stars.",
            ra: "03h 47m 24s",
            dec: "+24° 07′ 00″",
            locationName: "Mauna Kea, Hawaii",
            coords: "19.8207° N, 155.4680° W",
            user: "astro_seed",
            date: "2025-02-03T21:45:00.000Z"
        },
        {
            id: "seed-4",
            name: "Ring Nebula",
            nickname: "M57",
            description: "A planetary nebula in the constellation Lyra. Looks like a small smoke ring through a medium-sized telescope. Beautiful blue-green tint.",
            ra: "18h 53m 35s",
            dec: "+33° 01′ 45″",
            locationName: "Black Forest Observatory, Germany",
            coords: "48.4° N, 8.2° E",
            user: "nebula_watcher",
            date: "2025-02-18T23:30:00.000Z"
        },
        {
            id: "seed-5",
            name: "Whirlpool Galaxy",
            nickname: "M51",
            description: "An interacting grand-design spiral galaxy. The companion galaxy NGC 5195 is clearly visible, connected by a tidal bridge of stars.",
            ra: "13h 29m 53s",
            dec: "+47° 11′ 43″",
            locationName: "Cherry Springs State Park, PA",
            coords: "41.6612° N, 77.8218° W",
            user: "stargazer_finn",
            date: "2025-03-02T00:05:00.000Z"
        },
        {
            id: "seed-6",
            name: "Beehive Cluster",
            nickname: "M44 / Praesepe",
            description: "One of the nearest open clusters to Earth. Contains at least 1000 gravitationally bound stars. Beautiful with wide-field binoculars.",
            ra: "08h 40m 24s",
            dec: "+19° 40′ 00″",
            locationName: "Pic du Midi, France",
            coords: "42.9° N, 0.1° E",
            user: "nebula_watcher",
            date: "2025-03-11T20:55:00.000Z"
        },
        {
            id: "seed-7",
            name: "Triangulum Galaxy",
            nickname: "M33",
            description: "A spiral galaxy 2.73 million light-years away. Diffuse and low surface brightness — requires very dark skies to see naked eye.",
            ra: "01h 33m 51s",
            dec: "+30° 39′ 37″",
            locationName: "Galloway Forest Park, Scotland",
            coords: "55.0° N, 4.4° W",
            user: "astro_seed",
            date: "2025-03-22T22:00:00.000Z"
        },
        {
            id: "seed-8",
            name: "Lagoon Nebula",
            nickname: "M8",
            description: "A giant interstellar cloud and H II region in Sagittarius. The brightest parts glow pink-red from ionised hydrogen. Spectacular in any telescope.",
            ra: "18h 03m 37s",
            dec: "−24° 23′ 12″",
            locationName: "NamibRand Nature Reserve, Namibia",
            coords: "25.0° S, 15.9° E",
            user: "stargazer_finn",
            date: "2025-04-01T01:40:00.000Z"
        },
        {
            id: "seed-9",
            name: "Hercules Globular Cluster",
            nickname: "M13",
            description: "The finest globular cluster in the northern sky. Contains several hundred thousand stars in a sphere about 145 light-years in diameter.",
            ra: "16h 41m 41s",
            dec: "+36° 27′ 37″",
            locationName: "McDonald Observatory, Texas",
            coords: "30.6717° N, 104.0225° W",
            user: "deepsky_dave",
            date: "2025-04-10T23:15:00.000Z"
        },
        {
            id: "seed-10",
            name: "Omega Centauri",
            nickname: "NGC 5139",
            description: "The largest and most massive globular cluster in the Milky Way. Contains about 10 million stars. An absolute showstopper from the southern hemisphere.",
            ra: "13h 26m 47s",
            dec: "−47° 28′ 46″",
            locationName: "Sutherland Observatory, South Africa",
            coords: "32.4° S, 20.8° E",
            user: "deepsky_dave",
            date: "2025-04-20T00:50:00.000Z"
        }
    ];

    localStorage.setItem("observations", JSON.stringify(seed));
    localStorage.setItem("seeded", "true");
}

seedObservations();

function register() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(u => u.email === email);
    if (exists) {
        alert("User already exists!");
        return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered!");
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("loggedInUser", email);
        window.location.href = "../index.html";
    } else {
        alert("Invalid login");
    }
}

function renderAuthNav() {
    const user = localStorage.getItem("loggedInUser");
    const nav = document.getElementById("auth-nav");
    if (!nav) return;

    if (user) {
        nav.innerHTML = `<span>Hi, ${user}</span> <button onclick="logout()">Logout</button>`;
    } else {
        nav.innerHTML = `<a href="pages/login.html">Login</a>`;
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    const inSubpage = window.location.pathname.includes("/pages/");
    window.location.href = inSubpage ? "../index.html" : "index.html";
}

function requireLogin() {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
        const inSubpage = window.location.pathname.includes("/pages/");
        window.location.href = inSubpage ? "../pages/login.html" : "pages/login.html";
    }
}

function addObservation(event) {
    event.preventDefault(); 

    let observations = JSON.parse(localStorage.getItem("observations")) || [];

    const newObservation = {
    id: String(Date.now()),
    name: document.getElementById("name").value,
    nickname: document.getElementById("nickname").value,
    description: document.getElementById("desc").value,
    ra: document.getElementById("ra").value,
    dec: document.getElementById("dec").value,
    locationName: document.getElementById("locationName").value,
    coords: document.getElementById("coords").value,
    user: localStorage.getItem("loggedInUser"),
    date: new Date().toISOString(),
    };

    observations.push(newObservation);
    localStorage.setItem("observations", JSON.stringify(observations));

    alert("Observation added!");

    window.location.href = "../pages/observations.html";
}

function loadObservations(filtered) {
    requireLogin();
    const observations = filtered !== undefined ? filtered : (JSON.parse(localStorage.getItem("observations")) || []);
    const container = document.getElementById("list");
    container.innerHTML = "";

    if (observations.length === 0) {
        container.innerHTML = "<p>No observations found.</p>";
        return;
    }

    observations.forEach(obs => {
        const div = document.createElement("div");

        const heading = document.createElement("h3");
        const link = document.createElement("a");
        link.href = "observation-template.html?id=" + encodeURIComponent(obs.id);
        link.textContent = obs.name;
        heading.appendChild(link);

        const userP = document.createElement("p");
        userP.innerHTML = "<b>User:</b> ";
        userP.appendChild(document.createTextNode(obs.user));

        const descP = document.createElement("p");
        descP.innerHTML = "<b>Description:</b> ";
        descP.appendChild(document.createTextNode(obs.description));

        const loggedInUser = localStorage.getItem("loggedInUser");

        if (obs.user === loggedInUser) {
            const btnDiv = document.createElement("div");
            btnDiv.className = "obs-actions";

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.onclick = () => window.location.href = "edit.html?id=" + encodeURIComponent(obs.id);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.onclick = () => deleteObservation(obs.id);

            const saveBtn = document.createElement("button");
            saveBtn.className = "save-btn"; 
            saveBtn.textContent = "Save to Collection";
            saveBtn.onclick = () => saveToCollection(obs.id);
            btnDiv.append(editBtn, deleteBtn, saveBtn);
            div.append(heading, userP, descP, btnDiv, document.createElement("hr"));
        } else {
            const btnDiv = document.createElement("div");
            btnDiv.className = "obs-actions";
            const saveBtn = document.createElement("button");
            saveBtn.className = "save-btn"; 
            saveBtn.textContent = "Save to Collection";
            saveBtn.onclick = () => saveToCollection(obs.id);
            btnDiv.append(saveBtn);
            div.append(heading, userP, descP, btnDiv, document.createElement("hr"));
        }

        container.appendChild(div);

    });
}

function deleteObservation(id) {
    if (!confirm("Are you sure you want to delete this observation?")) return;
    let observations = JSON.parse(localStorage.getItem("observations")) || [];
    observations = observations.filter(obs => obs.id !== id);
    localStorage.setItem("observations", JSON.stringify(observations));
    loadObservations();
}

function saveEdit(event) {
    event.preventDefault();
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    let observations = JSON.parse(localStorage.getItem("observations")) || [];
    const index = observations.findIndex(o => o.id === id);

    if (index === -1) return;

    observations[index] = {
        ...observations[index],
        name: document.getElementById("name").value,
        nickname: document.getElementById("nickname").value,
        description: document.getElementById("desc").value,
        ra: document.getElementById("ra").value,
        dec: document.getElementById("dec").value,
        locationName: document.getElementById("locationName").value,
        coords: document.getElementById("coords").value,
        modifiedAt: new Date().toISOString(),
        modifiedReason: document.getElementById("editReason").value.trim()
    };

    localStorage.setItem("observations", JSON.stringify(observations));
    alert("Observation updated!");
    window.location.href = "observations.html";
}

function applyFilters() {
    const identifier = document.getElementById("search-identifier").value.trim().toLowerCase();
    const dateFrom = document.getElementById("search-date-from").value;
    const dateTo = document.getElementById("search-date-to").value;
    const owner = document.getElementById("search-owner").value.trim().toLowerCase();

    let observations = JSON.parse(localStorage.getItem("observations")) || [];

    if (identifier) {
        observations = observations.filter(obs =>
            obs.name.toLowerCase().includes(identifier));
    }

    if (dateFrom) {
        observations = observations.filter(obs => new Date(obs.date) >= new Date(dateFrom));
    }

    if (dateTo) {
        const to = new Date(dateTo);
        to.setHours(23, 59, 59, 999);
        observations = observations.filter(obs => new Date(obs.date) <= to);
    }

    if (owner) {
        observations = observations.filter(obs =>
            obs.user.toLowerCase().includes(owner)
        );
    }

    loadObservations(observations);
}

function clearFilters() {
    document.getElementById("search-identifier").value = "";
    document.getElementById("search-date-from").value = "";
    document.getElementById("search-date-to").value = "";
    document.getElementById("search-owner").value = "";
    loadObservations();
}

function saveToCollection(id) {
    const user = localStorage.getItem("loggedInUser");
    const key = "collection_" + user;
    let collection = JSON.parse(localStorage.getItem(key)) || [];
    if (collection.includes(id)) {
        alert("Already in your collection.");
        return;
    }
    collection.push(id);
    localStorage.setItem(key, JSON.stringify(collection));
    alert("Saved to collection!");
}

function loadCollection() {
    requireLogin();

    const user = localStorage.getItem("loggedInUser");
    const key = "collection_" + user;

    const collection = JSON.parse(localStorage.getItem(key)) || [];
    const observations = JSON.parse(localStorage.getItem("observations")) || [];

    const filtered = observations.filter(obs => collection.includes(obs.id));

    const container = document.getElementById("collection-list");
    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "<p>Your collection is empty.</p>";
        return;
    }

    filtered.forEach(obs => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h2>${obs.name}</h2>

            <p><strong>Nickname:</strong> ${obs.nickname}</p>

            <p><strong>Description:</strong> ${obs.description}</p>

            <p><strong>Right Ascension:</strong> ${obs.ra}</p>
            <p><strong>Declination:</strong> ${obs.dec}</p>

            <p><strong>Location Name:</strong> ${obs.locationName}</p>
            <p><strong>Location Coordinates:</strong> ${obs.coords}</p>

            <p><strong>Posted by:</strong> ${obs.user}</p>
            <p><strong>Date:</strong> ${new Date(obs.date).toLocaleString()}</p>

            ${
                obs.modifiedAt
                    ? `<p><strong>Last modified:</strong> ${new Date(obs.modifiedAt).toLocaleString()}${
                        obs.modifiedReason ? " — Reason: " + obs.modifiedReason : ""
                    }</p>`
                    : ""
            }
        `;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";
        removeBtn.onclick = () => removeFromCollection(obs.id);

        div.append(removeBtn, document.createElement("hr"));
        container.appendChild(div);
    });
}

function removeFromCollection(id) {
    const user = localStorage.getItem("loggedInUser");
    const key = "collection_" + user;
    let collection = JSON.parse(localStorage.getItem(key)) || [];
    collection = collection.filter(c => c !== id);
    localStorage.setItem(key, JSON.stringify(collection));
    loadCollection();
}

function loadTopObservations() {
    const container = document.getElementById("top-observations");

    let observations = JSON.parse(localStorage.getItem("observations")) || [];

    const sorted = observations
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, 5);

    container.innerHTML = "";

    if (sorted.length === 0) {
        container.innerHTML = "<p>No data yet.</p>";
        return;
    }

    sorted.forEach(obs => {
        const div = document.createElement("div");

        div.innerHTML = `
        <h3>
            <a href="pages/observation-template.html?id=${encodeURIComponent(obs.id)}"
            onclick="if (!localStorage.getItem('loggedInUser')) { event.preventDefault(); window.location.href='pages/login.html'; }">
                ${obs.name}
            </a>
        </h3>
        <p><b>Views:</b> ${obs.views || 0}</p>
        `;

        container.appendChild(div);
    });
}

loadTopObservations();

function loadObservationDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const observations = JSON.parse(localStorage.getItem("observations")) || [];
    const obs = observations.find(o => o.id === id);
    if (!obs) { document.getElementById("obs-detail").innerHTML = "<p>Not found.</p>"; return; }

    // Increment views
    obs.views = (obs.views || 0) + 1;
    const idx = observations.findIndex(o => o.id === id);
    observations[idx] = obs;
    localStorage.setItem("observations", JSON.stringify(observations));

    document.getElementById("obs-detail").innerHTML = `
        <h2>${obs.name}</h2>
        <p><strong>Nickname:</strong> ${obs.nickname}</p>
        <p><strong>Description:</strong> ${obs.description}</p>
        <p><strong>Right Ascension:</strong> ${obs.ra}</p>
        <p><strong>Declination:</strong> ${obs.dec}</p>
        <p><strong>Location Name:</strong> ${obs.locationName}</p>
        <p><strong>Location Coordinates:</strong> ${obs.coords}</p>
        <p><strong>Posted by:</strong> ${obs.user}</p>
        <p><strong>Date:</strong> ${new Date(obs.date).toLocaleString()}</p>
        ${obs.modifiedAt ? `<p><strong>Last modified:</strong> ${new Date(obs.modifiedAt).toLocaleString()}${obs.modifiedReason ? " — Reason: " + obs.modifiedReason : ""}</p>` : ""}
    `;

    loadComments(id);
}

function loadComments(obsId) {
    const user = localStorage.getItem("loggedInUser");
    const allComments = JSON.parse(localStorage.getItem("comments")) || {};
    const comments = allComments[obsId] || [];

    const container = document.getElementById("comments-section");
    if (!container) return;

    const ratedComments = comments.filter(c => c.rating !== null && c.rating !== undefined);
    const avgRating = ratedComments.length
        ? (ratedComments.reduce((sum, c) => sum + c.rating, 0) / ratedComments.length).toFixed(1)
        : "No ratings yet";

    const userHasRated = comments.some(c => c.user === user && c.rating !== undefined);

    container.innerHTML = `
        <h3>Comments & Ratings</h3>
        <p><strong>Average Rating:</strong> ${avgRating} ${ratedComments.length ? "⭐ (" + ratedComments.length + " ratings)" : ""}</p>
        <div id="comment-list">
            ${comments.map(c => `
                <div class="comment">
                    <strong>${c.user}</strong>${c.rating ? ` — ${"⭐".repeat(c.rating)} (${c.rating}/5)` : ""}<br>
                    <span>${c.text}</span>
                    <small>${new Date(c.date).toLocaleString()}</small>
                </div>
            `).join("")}
        </div>
        <div id="comment-form">
            <h4>Leave a Comment</h4>
            ${!userHasRated ? `
            <label>Rating:
                <select id="comment-rating">
                    <option value="1">1 ⭐</option>
                    <option value="2">2 ⭐⭐</option>
                    <option value="3">3 ⭐⭐⭐</option>
                    <option value="4">4 ⭐⭐⭐⭐</option>
                    <option value="5" selected>5 ⭐⭐⭐⭐⭐</option>
                </select>
            </label>
            <br>
            ` : `<p><em>You have already rated this observation.</em></p>`}
            <textarea id="comment-text" placeholder="Write your comment..." rows="3" style="width:100%;margin-top:8px;"></textarea>
            <br>
            <button onclick="submitComment('${obsId}', ${!userHasRated})">Submit</button>
        </div>
    `;
}

function submitComment(obsId, canRate) {
    const user = localStorage.getItem("loggedInUser");
    const text = document.getElementById("comment-text").value.trim();

    if (!text) { alert("Please write a comment."); return; }

    const rating = canRate ? parseInt(document.getElementById("comment-rating").value) : null;

    const allComments = JSON.parse(localStorage.getItem("comments")) || {};
    if (!allComments[obsId]) allComments[obsId] = [];

    allComments[obsId].push({ user, rating, text, date: new Date().toISOString() });
    localStorage.setItem("comments", JSON.stringify(allComments));

    loadComments(obsId);
}

function loadTopCommentedRated() {
    const commentedContainer = document.getElementById("top-commented-only");
    const ratedContainer = document.getElementById("top-rated-only");
    if (!commentedContainer || !ratedContainer) return;

    const observations = JSON.parse(localStorage.getItem("observations")) || [];
    const allComments = JSON.parse(localStorage.getItem("comments")) || {};

    const scored = observations.map(obs => {
    const comments = allComments[obs.id] || [];
    const ratedComments = comments.filter(c => c.rating !== null && c.rating !== undefined);
    const count = comments.length;
    const ratingCount = ratedComments.length;
    const avg = ratingCount ? ratedComments.reduce((s, c) => s + c.rating, 0) / ratingCount : 0;
    return { obs, count, ratingCount, avg: avg.toFixed(1) };
    }).filter(s => s.count > 0);

    if (scored.length === 0) {
        commentedContainer.innerHTML = "<p>No comments yet.</p>";
        ratedContainer.innerHTML = "<p>No ratings yet.</p>";
        return;
    }

    const mostCommented = [...scored].sort((a, b) => b.count - a.count)[0];
    const mostRated = [...scored].sort((a, b) => b.avg - a.avg)[0];

    const makeLink = (obs) => `
        <a href="pages/observation-template.html?id=${encodeURIComponent(obs.id)}"
           onclick="if (!localStorage.getItem('loggedInUser')) { event.preventDefault(); window.location.href='pages/login.html'; }">
            ${obs.name}
        </a>`;

    commentedContainer.innerHTML = `
        <div>
            <h3>${makeLink(mostCommented.obs)}</h3>
            <p><b>Comments:</b> ${mostCommented.count}</p>
        </div>`;

    ratedContainer.innerHTML = `
    <div>
        <h3>${makeLink(mostRated.obs)}</h3>
        <p><b>Avg Rating:</b> ${mostRated.avg} ⭐ (${mostRated.ratingCount} rating${mostRated.ratingCount > 1 ? "s" : ""})</p>
    </div>`;
}

loadTopCommentedRated();

const path = window.location.pathname;
if (path.includes("observations.html") || path.includes("add.html") || path.includes("observation-template.html")) {
    requireLogin();
}

renderAuthNav();
