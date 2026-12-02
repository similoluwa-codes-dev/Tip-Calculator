const tipForm = document.getElementById("tip-form");
const billInput = document.getElementById("bill-input");
const tipButtons = document.querySelectorAll(".tip-btn");
const customTip = document.getElementById("custom-tip");
const peopleInput = document.getElementById("people-input");
const tipAmount = document.getElementById("tip-amount");
const totalAmount = document.getElementById("total-amount");
const errorMessage = document.getElementById("error-message");
const resetBtn = document.getElementById("reset-btn");

let selectedTip = 0;

tipButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        selectedTip = parseInt(event.currentTarget.textContent);
        tipButtons.forEach((btn) => {
            btn.classList.remove("bg-brand-green-400");
            btn.classList.add("bg-brand-green-900", "text-brand-white");
        });
        event.currentTarget.classList.remove("bg-brand-green-900");
        event.currentTarget.classList.add("bg-brand-green-400");

        calculateTip();
    });
});

customTip.addEventListener("input", (event) => {
    selectedTip = parseFloat(event.currentTarget.value) || 0;

     tipButtons.forEach((btn) => {
            btn.classList.remove("bg-brand-green-400");
            btn.classList.add("bg-brand-green-900", "text-brand-white");
        });

         calculateTip();
});

function calculateTip() {
 const bill = parseFloat(billInput.value) || 0;
 const people = parseInt(peopleInput.value);
 if (!people || people <= 0) {
    errorMessage.textContent = "Number of people must be greater than zero.";
    return;
  }
  errorMessage.textContent = "";

 const tip = bill * (selectedTip / 100);
 const tipPerPerson = tip / people;
 const totalPerPerson = (bill + tip) / people;

 tipAmount.textContent = tipPerPerson.toFixed(2);
 totalAmount.textContent = totalPerPerson.toFixed(2);
}

billInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);

    tipForm.addEventListener("reset", () => {
    selectedTip = 0;
    tipAmount.textContent = "0.00";
    totalAmount.textContent = "0.00";

     tipButtons.forEach((btn) => {
            btn.classList.remove("bg-brand-green-400");
            btn.classList.add("bg-brand-green-900", "text-brand-white");
        });

        errorMessage.textContent = "";
});

