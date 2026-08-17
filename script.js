// ==========================================
// TRAVEL DATA
// ==========================================

const destinations = [

    {
        id: 1,
        name: "Paris",
        country: "France",
        price: 899,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 2,
        name: "Bali",
        country: "Indonesia",
        price: 699,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 3,
        name: "Dubai",
        country: "UAE",
        price: 599,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 4,
        name: "Maldives",
        country: "Maldives",
        price: 999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 5,
        name: "London",
        country: "United Kingdom",
        price: 799,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 6,
        name: "Tokyo",
        country: "Japan",
        price: 1099,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 7,
        name: "New York",
        country: "USA",
        price: 899,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 8,
        name: "Swiss Alps",
        country: "Switzerland",
        price: 1199,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80"
    }

];


// ==========================================
// FLIGHT DATA
// ==========================================

const flights = [

    {
        id: 1,
        airline: "SkyAir",
        from: "Chennai",
        to: "Dubai",
        departure: "09:30 AM",
        arrival: "12:15 PM",
        duration: "4h 45m",
        price: 320
    },

    {
        id: 2,
        airline: "Air India",
        from: "Chennai",
        to: "Singapore",
        departure: "07:45 AM",
        arrival: "02:10 PM",
        duration: "4h 25m",
        price: 280
    },

    {
        id: 3,
        airline: "IndiGo",
        from: "Chennai",
        to: "Mumbai",
        departure: "11:20 AM",
        arrival: "01:25 PM",
        duration: "2h 05m",
        price: 120
    },

    {
        id: 4,
        airline: "Emirates",
        from: "Chennai",
        to: "Paris",
        departure: "10:00 PM",
        arrival: "07:30 AM",
        duration: "11h 30m",
        price: 650
    }

];


// ==========================================
// HOTEL DATA
// ==========================================

const hotels = [

    {
        id: 1,
        name: "Ocean View Resort",
        location: "Maldives",
        price: 180,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 2,
        name: "Paris Luxury Hotel",
        location: "Paris, France",
        price: 220,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 3,
        name: "Dubai Grand Hotel",
        location: "Dubai, UAE",
        price: 160,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 4,
        name: "Bali Paradise Resort",
        location: "Bali, Indonesia",
        price: 140,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
    }

];


// ==========================================
// LOCAL STORAGE
// ==========================================

let favorites =
    JSON.parse(
        localStorage.getItem("travelFavorites")
    ) || [];


let bookings =
    JSON.parse(
        localStorage.getItem("travelBookings")
    ) || [];


// ==========================================
// CURRENT BOOKING
// ==========================================

let selectedDestination = null;


// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        displayDestinations();

        displayFlights();

        displayHotels();

        updateStats();

        loadDarkMode();

    }
);


// ==========================================
// DISPLAY DESTINATIONS
// ==========================================

function displayDestinations(data = destinations) {

    const container =
        document.getElementById(
            "destination-container"
        );

    container.innerHTML = "";


    data.forEach(
        function (destination) {

            const isFavorite =
                favorites.includes(
                    destination.id
                );


            const card =
                document.createElement("div");


            card.className =
                "destination-card";


            card.innerHTML = `

                <img
                    class="destination-image"
                    src="${destination.image}"
                    alt="${destination.name}"
                    onerror="this.src='https://via.placeholder.com/900x600?text=Travel+Image'"
                >

                <div class="destination-info">

                    <div class="destination-title">

                        <h3>
                            ${destination.name}
                        </h3>

                        <button
                            class="favorite-btn"
                            onclick="toggleFavorite(${destination.id})"
                        >
                            ${isFavorite ? "❤️" : "🤍"}
                        </button>

                    </div>

                    <p class="location">
                        📍 ${destination.country}
                    </p>

                    <div class="destination-bottom">

                        <span class="rating">
                            ⭐ ${destination.rating}
                        </span>

                        <span class="price">
                            $${destination.price}
                            <small>/person</small>
                        </span>

                    </div>

                    <button
                        class="book-btn"
                        style="width:100%; margin-top:15px;"
                        onclick="openBooking(${destination.id})"
                    >
                        Book Trip
                    </button>

                </div>
            `;


            container.appendChild(card);

        }
    );


    updateDestinationCount(data.length);

}


// ==========================================
// SEARCH DESTINATIONS
// ==========================================

function searchDestinations() {

    const input =
        document.getElementById(
            "destination-input"
        );


    const searchText =
        input.value
        .toLowerCase()
        .trim();


    if (searchText === "") {

        displayDestinations();

        return;

    }


    const results =
        destinations.filter(
            function (destination) {

                return (

                    destination.name
                        .toLowerCase()
                        .includes(searchText)

                    ||

                    destination.country
                        .toLowerCase()
                        .includes(searchText)

                );

            }
        );


    displayDestinations(results);

}


// ==========================================
// SHOW ALL DESTINATIONS
// ==========================================

function showAllDestinations() {

    showDashboard();

    displayDestinations();

}


// ==========================================
// FAVORITES
// ==========================================

function toggleFavorite(id) {

    if (
        favorites.includes(id)
    ) {

        favorites =
            favorites.filter(
                function (item) {

                    return item !== id;

                }
            );

    } else {

        favorites.push(id);

    }


    localStorage.setItem(
        "travelFavorites",
        JSON.stringify(favorites)
    );


    displayDestinations();

    displayFavorites();

    updateStats();

}


// ==========================================
// DISPLAY FAVORITES
// ==========================================

function displayFavorites() {

    const container =
        document.getElementById(
            "favorites-container"
        );


    container.innerHTML = "";


    const favoritePlaces =
        destinations.filter(
            function (destination) {

                return favorites.includes(
                    destination.id
                );

            }
        );


    if (
        favoritePlaces.length === 0
    ) {

        container.innerHTML = `

            <div>

                <h3>
                    ❤️ No favorites yet
                </h3>

                <p>
                    Click the heart icon
                    to save destinations.
                </p>

            </div>

        `;

        return;

    }


    favoritePlaces.forEach(
        function (destination) {

            const card =
                document.createElement("div");


            card.className =
                "destination-card";


            card.innerHTML = `

                <img
                    class="destination-image"
                    src="${destination.image}"
                    alt="${destination.name}"
                >

                <div class="destination-info">

                    <div class="destination-title">

                        <h3>
                            ${destination.name}
                        </h3>

                        <button
                            class="favorite-btn"
                            onclick="toggleFavorite(${destination.id})"
                        >
                            ❤️
                        </button>

                    </div>

                    <p class="location">
                        📍 ${destination.country}
                    </p>

                    <div class="destination-bottom">

                        <span class="rating">
                            ⭐ ${destination.rating}
                        </span>

                        <span class="price">
                            $${destination.price}
                        </span>

                    </div>

                </div>
            `;


            container.appendChild(card);

        }
    );

}


// ==========================================
// DISPLAY FLIGHTS
// ==========================================

function displayFlights() {

    const container =
        document.getElementById(
            "flight-container"
        );


    container.innerHTML = "";


    flights.forEach(
        function (flight) {

            const card =
                document.createElement("div");


            card.className =
                "flight-card";


            card.innerHTML = `

                <div>

                    <div class="airline">
                        ✈️ ${flight.airline}
                    </div>

                    <p class="flight-duration">
                        ${flight.duration}
                    </p>

                </div>


                <div class="flight-route">

                    <div>

                        <div class="flight-time">
                            ${flight.departure}
                        </div>

                        <small>
                            ${flight.from}
                        </small>

                    </div>

                    <span>
                        ───── ✈️ ─────
                    </span>

                    <div>

                        <div class="flight-time">
                            ${flight.arrival}
                        </div>

                        <small>
                            ${flight.to}
                        </small>

                    </div>

                </div>


                <div>

                    <strong>
                        $${flight.price}
                    </strong>

                    <p class="flight-duration">
                        per person
                    </p>

                </div>


                <button
                    class="book-btn"
                    onclick="openFlightBooking('${flight.airline}', '${flight.from}', '${flight.to}', ${flight.price})"
                >
                    Book
                </button>

            `;


            container.appendChild(card);

        }
    );

}


// ==========================================
// DISPLAY HOTELS
// ==========================================

function displayHotels() {

    const container =
        document.getElementById(
            "hotel-container"
        );


    container.innerHTML = "";


    hotels.forEach(
        function (hotel) {

            const card =
                document.createElement("div");


            card.className =
                "destination-card";


            card.innerHTML = `

                <img
                    class="destination-image"
                    src="${hotel.image}"
                    alt="${hotel.name}"
                    onerror="this.src='https://via.placeholder.com/900x600?text=Hotel'"
                >


                <div class="destination-info">

                    <div class="destination-title">

                        <h3>
                            ${hotel.name}
                        </h3>

                    </div>


                    <p class="location">
                        📍 ${hotel.location}
                    </p>


                    <div class="destination-bottom">

                        <span class="rating">
                            ⭐ ${hotel.rating}
                        </span>

                        <span class="price">
                            $${hotel.price}
                            <small>/night</small>
                        </span>

                    </div>


                    <button
                        class="book-btn"
                        style="width:100%; margin-top:15px;"
                        onclick="openHotelBooking('${hotel.name}', '${hotel.location}', ${hotel.price})"
                    >
                        Book Hotel
                    </button>

                </div>

            `;


            container.appendChild(card);

        }
    );

}


// ==========================================
// OPEN DESTINATION BOOKING
// ==========================================

function openBooking(id) {

    const destination =
        destinations.find(
            function (item) {

                return item.id === id;

            }
        );


    if (!destination) {

        return;

    }


    selectedDestination = {

        type: "Destination",

        name: destination.name,

        location: destination.country,

        price: destination.price

    };


    document.getElementById(
        "modal-title"
    ).textContent =
        "Book " + destination.name;


    document.getElementById(
        "modal-description"
    ).textContent =
        `Travel to ${destination.name}, ${destination.country} from $${destination.price}.`;


    document.getElementById(
        "booking-modal"
    ).classList.remove("hidden");

}


// ==========================================
// OPEN FLIGHT BOOKING
// ==========================================

function openFlightBooking(
    airline,
    from,
    to,
    price
) {

    selectedDestination = {

        type: "Flight",

        name: airline,

        location: `${from} → ${to}`,

        price: price

    };


    document.getElementById(
        "modal-title"
    ).textContent =
        "Book Flight";


    document.getElementById(
        "modal-description"
    ).textContent =
        `${airline}: ${from} to ${to} — $${price} per person.`;


    document.getElementById(
        "booking-modal"
    ).classList.remove("hidden");

}


// ==========================================
// OPEN HOTEL BOOKING
// ==========================================

function openHotelBooking(
    name,
    location,
    price
) {

    selectedDestination = {

        type: "Hotel",

        name: name,

        location: location,

        price: price

    };


    document.getElementById(
        "modal-title"
    ).textContent =
        "Book Hotel";


    document.getElementById(
        "modal-description"
    ).textContent =
        `${name}, ${location} — $${price} per night.`;


    document.getElementById(
        "booking-modal"
    ).classList.remove("hidden");

}


// ==========================================
// CONFIRM BOOKING
// ==========================================

function confirmBooking() {

    const name =
        document.getElementById(
            "customer-name"
        ).value.trim();


    const email =
        document.getElementById(
            "customer-email"
        ).value.trim();


    const guests =
        document.getElementById(
            "booking-guests"
        ).value;


    if (
        name === "" ||
        email === ""
    ) {

        alert(
            "Please enter your name and email."
        );

        return;

    }


    if (!selectedDestination) {

        return;

    }


    const newBooking = {

        id: Date.now(),

        type:
            selectedDestination.type,

        name:
            selectedDestination.name,

        location:
            selectedDestination.location,

        price:
            selectedDestination.price,

        guests:
            guests,

        customer:
            name,

        email:
            email,

        status:
            "Confirmed"

    };


    bookings.push(newBooking);


    localStorage.setItem(
        "travelBookings",
        JSON.stringify(bookings)
    );


    alert(
        "🎉 Booking confirmed successfully!"
    );


    closeBooking();


    updateStats();


    displayBookings();

}


// ==========================================
// CLOSE BOOKING MODAL
// ==========================================

function closeBooking() {

    document.getElementById(
        "booking-modal"
    ).classList.add("hidden");


    document.getElementById(
        "customer-name"
    ).value = "";


    document.getElementById(
        "customer-email"
    ).value = "";

}


// ==========================================
// DISPLAY BOOKINGS
// ==========================================

function displayBookings() {

    const container =
        document.getElementById(
            "booking-container"
        );


    container.innerHTML = "";


    if (
        bookings.length === 0
    ) {

        container.innerHTML = `

            <div>

                <h3>
                    🎫 No bookings yet
                </h3>

                <p>
                    Your confirmed trips
                    will appear here.
                </p>

            </div>

        `;

        return;

    }


    bookings.forEach(
        function (booking) {

            const card =
                document.createElement("div");


            card.className =
                "booking-card";


            card.innerHTML = `

                <div class="booking-info">

                    <h3>
                        ${booking.type === "Flight"
                            ? "✈️"
                            : booking.type === "Hotel"
                            ? "🏨"
                            : "🌍"
                        }

                        ${booking.name}
                    </h3>


                    <p>
                        📍 ${booking.location}
                    </p>


                    <p>
                        👥 ${booking.guests} Guest(s)
                    </p>


                    <p>
                        💰 $${booking.price}
                    </p>

                </div>


                <span class="booking-status">
                    ${booking.status}
                </span>

            `;


            container.appendChild(card);

        }
    );

}


// ==========================================
// NAVIGATION
// ==========================================

function hideAllSections() {

    document.getElementById(
        "dashboard-section"
    ).classList.add("hidden");


    document.getElementById(
        "flights-section"
    ).classList.add("hidden");


    document.getElementById(
        "hotels-section"
    ).classList.add("hidden");


    document.getElementById(
        "bookings-section"
    ).classList.add("hidden");


    document.getElementById(
        "favorites-section"
    ).classList.add("hidden");


    document.getElementById(
        "profile-section"
    ).classList.add("hidden");

}


// ==========================================
// DASHBOARD
// ==========================================

function showDashboard() {

    hideAllSections();


    document.getElementById(
        "dashboard-section"
    ).classList.remove("hidden");


    setActiveNav(0);

}


// ==========================================
// FLIGHTS
// ==========================================

function showFlights() {

    hideAllSections();


    document.getElementById(
        "flights-section"
    ).classList.remove("hidden");


    displayFlights();

    setActiveNav(1);

}


// ==========================================
// HOTELS
// ==========================================

function showHotels() {

    hideAllSections();


    document.getElementById(
        "hotels-section"
    ).classList.remove("hidden");


    displayHotels();

    setActiveNav(2);

}


// ==========================================
// BOOKINGS
// ==========================================

function showBookings() {

    hideAllSections();


    document.getElementById(
        "bookings-section"
    ).classList.remove("hidden");


    displayBookings();

    setActiveNav(3);

}


// ==========================================
// FAVORITES
// ==========================================

function showFavorites() {

    hideAllSections();


    document.getElementById(
        "favorites-section"
    ).classList.remove("hidden");


    displayFavorites();

    setActiveNav(4);

}


// ==========================================
// PROFILE
// ==========================================

function showProfile() {

    hideAllSections();


    document.getElementById(
        "profile-section"
    ).classList.remove("hidden");


    document.getElementById(
        "profile-bookings"
    ).textContent =
        bookings.length;


    document.getElementById(
        "profile-favorites"
    ).textContent =
        favorites.length;


    setActiveNav(5);

}


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

function setActiveNav(index) {

    const navItems =
        document.querySelectorAll(
            ".nav-item"
        );


    navItems.forEach(
        function (item) {

            item.classList.remove(
                "active"
            );

        }
    );


    if (navItems[index]) {

        navItems[index]
            .classList.add("active");

    }

}


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStats() {

    document.getElementById(
        "destination-count"
    ).textContent =
        destinations.length;


    document.getElementById(
        "booking-count"
    ).textContent =
        bookings.length;


    document.getElementById(
        "favorite-count"
    ).textContent =
        favorites.length;


    document.getElementById(
        "profile-bookings"
    ).textContent =
        bookings.length;


    document.getElementById(
        "profile-favorites"
    ).textContent =
        favorites.length;

}


// ==========================================
// UPDATE DESTINATION COUNT
// ==========================================

function updateDestinationCount(count) {

    document.getElementById(
        "destination-count"
    ).textContent = count;

}


// ==========================================
// DARK MODE
// ==========================================

function toggleDarkMode() {

    document.body
        .classList
        .toggle("dark");


    const isDark =
        document.body
        .classList
        .contains("dark");


    localStorage.setItem(
        "travelDarkMode",
        isDark
    );

}


// ==========================================
// LOAD DARK MODE
// ==========================================

function loadDarkMode() {

    const darkMode =
        localStorage.getItem(
            "travelDarkMode"
        );


    if (darkMode === "true") {

        document.body
            .classList
            .add("dark");

    }

}