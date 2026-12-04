
const BASE_URL = "https://2026-03-06.currency-api.pages.dev/v1/currencies";

const dropdown = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".To select");
const msg = document.querySelector(".msg");
const result = document.querySelector(".result");
const swap = document.querySelector(".swap");

for (let select of dropdown) {

    for (let currcode in countryList) {

        let newOption = document.createElement("option");

        newOption.innerText = currcode;
        newOption.value = currcode;

        if (select.name === "from" && currcode === "USD") {
            newOption.selected = true;
        }
        else if (select.name === "to" && currcode === "PKR") {
            newOption.selected = true;
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
        updateExchangeRate();
    });
}

const updateFlag = (element) => {

    let currcode = element.value;
    let countryCode = countryList[currcode];

    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");

    img.src = newSrc;
};

// Swap currencies

swap.addEventListener("click", () => {

    let newValue = fromCurr.value;

    fromCurr.value = toCurr.value;
    toCurr.value = newValue;

    updateFlag(fromCurr);
    updateFlag(toCurr);

    updateExchangeRate();
});

// Form submission

document.querySelector("form").addEventListener("submit", (evt) => {

    evt.preventDefault();

    updateExchangeRate();
});

// Exchange rate calculation

const updateExchangeRate = async () => {

    let amount = document.querySelector(".amount input");

    let amtVal = amount.value;

    if (amtVal === "" || Number(amtVal) < 1) {

        amtVal = 1;
        amount.value = "1";
    }

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    result.innerText = "Converting...";

    try {

        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();

        let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

        if (rate === undefined) {
            throw new Error("Exchange rate not found");
        }

        let finalAmount = (Number(amtVal) * rate).toFixed(2);

        msg.innerText = `1 ${fromCurr.value} = ${rate} ${toCurr.value}`;

        result.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

    } 
    catch (error) {

        result.innerText = "Something went wrong. Please try again.";

        console.log(error);
    }
};

// Load exchange rate when page opens

window.addEventListener("load", () => {

    updateExchangeRate();

});
