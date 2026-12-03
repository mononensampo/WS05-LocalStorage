

const STORAGE_KEY = "ws05Animal";

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");


function setFieldError(field, errorElement, message) {
    errorElement.textContent = message;
    field.classList.toggle("invalid", message !== "");
}

// Harjoitukset 1 ja 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();


    setFieldError(animalName, nameError, "");
    setFieldError(animalSpecies, speciesError, "");
    setFieldError(careNote, noteError, "");
    formResult.textContent = "";

    
    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();

   
    let isValid = true;

    if (name === "") {
        setFieldError(animalName, nameError, "Enter the animal's name. / Kirjoita eläimen nimi.");
        isValid = false;
    }

    if (species === "") {
        setFieldError(animalSpecies, speciesError, "Enter the species. / Kirjoita laji.");
        isValid = false;
    }

    if (note === "") {
        setFieldError(careNote, noteError, "Enter a care note. / Kirjoita hoitomuistio.");
        isValid = false;
    } else if (note.length > 150) {
        setFieldError(
            careNote,
            noteError,
            "The note can be at most 150 characters (now " + note.length + "). / Muistio saa olla enintään 150 merkkiä (nyt " + note.length + ")."
        );
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    formResult.textContent = "Added: " + name + " (" + species + ") – " + note;

   
    const animal = { name: name, species: species, note: note };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(animal));
});


// Harjoitus 2
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();

   
    const annualFee = Number(animalType.value);
    const years = Number(yearsInput.value);

    discountMessage.textContent = "";

 
    if (!Number.isInteger(years) || years < 1) {
        cost.textContent = "Enter a whole number of years, at least 1. / Anna kokonaisluku vuosia, vähintään 1.";
        return;
    }

   
    const basePrice = annualFee * years;
    let total = basePrice;

    if (years > 2) {
        total = total * 0.8; 
    }
    if (years >= 5) {
        total = total - 5;
    }
    total = Math.max(total, 0);


    cost.textContent = "Total: " + total.toFixed(2) + " €";

    const discount = basePrice - total;
    if (discount > 0) {
        let text = "Discount: " + discount.toFixed(2) + " € (20 % off";
        if (years >= 5) {
            text += " + 5.00 € extra";
        }
        text += "). / Alennus: " + discount.toFixed(2) + " €.";
        discountMessage.textContent = text;
    } else {
        discountMessage.textContent = "No discount. / Ei alennusta.";
    }
});

// Harjoitus 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
   
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === null) {
        savedAnimal.textContent = "No saved animal yet. / Ei vielä tallennettua eläintä.";
        return;
    }

    let animal;
    try {
        animal = JSON.parse(stored);
    } catch (error) {
        savedAnimal.textContent = "The saved data could not be read. / Tallennettuja tietoja ei voitu lukea.";
        return;
    }

  
    savedAnimal.textContent =
        "Name: " + animal.name + " | Species: " + animal.species + " | Note: " + animal.note;
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
   
    localStorage.removeItem(STORAGE_KEY);
    savedAnimal.textContent = "Saved animal cleared. / Tallennettu eläin poistettu.";
});


loadAnimal();
