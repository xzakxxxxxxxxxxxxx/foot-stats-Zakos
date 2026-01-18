function showButeurs() {
    document.getElementById("buteurs").style.display = "block";
    document.getElementById("passeurs").style.display = "none";

    document.getElementById("btn-buteurs").classList.add("active");
    document.getElementById("btn-passeurs").classList.remove("active");
}

function showPasseurs() {
    document.getElementById("buteurs").style.display = "none";
    document.getElementById("passeurs").style.display = "block";

    document.getElementById("btn-passeurs").classList.add("active");
    document.getElementById("btn-buteurs").classList.remove("active");
}
