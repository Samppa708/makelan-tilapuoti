const lomake = document.getElementById("yhteyslomake");

lomake.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("palaute").textContent =
        "Viestisi on valmis lähetettäväksi. Kiitos!";
});