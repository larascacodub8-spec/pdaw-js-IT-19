let form = document.getElementById("form");

let nume = document.getElementById("nume");
let adresa = document.getElementById("adresa");
let suprafata = document.getElementById("suprafata");

let eroareNume = document.getElementById("eroareNume");
let eroareAdresa = document.getElementById("eroareAdresa");
let eroareSuprafata = document.getElementById("eroareSuprafata");

let verificare = false;

function verificaNume() {
    if (nume.value.trim().length < 3) {
        nume.classList.add("error");
        eroareNume.style.display = "block";
        return false;
    } else {
        nume.classList.remove("error");
        eroareNume.style.display = "none";
        return true;
    }
}

function verificaAdresa() {
    if (adresa.value.trim().length < 10) {
        adresa.classList.add("error");
        eroareAdresa.style.display = "block";
        return false;
    } else {
        adresa.classList.remove("error");
        eroareAdresa.style.display = "none";
        return true;
    }
}

function verificaSuprafata() {
    let valoare = Number(suprafata.value);

    if (suprafata.value.trim() === "" || !Number.isInteger(valoare) || valoare < 20 || valoare > 300) {
        suprafata.classList.add("error");
        eroareSuprafata.style.display = "block";
        return false;
    } else {
        suprafata.classList.remove("error");
        eroareSuprafata.style.display = "none";
        return true;
    }
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    verificare = true;

    verificaNume();
    verificaAdresa();
    verificaSuprafata();
});

nume.addEventListener("input", function () {
    if (verificare) {
        verificaNume();
    }
});

adresa.addEventListener("input", function () {
    if (verificare) {
        verificaAdresa();
    }
});

suprafata.addEventListener("input", function () {
    if (verificare) {
        verificaSuprafata();
    }
});
