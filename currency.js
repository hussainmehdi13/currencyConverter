const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const fromSelect = document.querySelectorAll("select")[0];
const toSelect = document.querySelectorAll("select")[1];

const fromInput = document.querySelector("input[type='number']");
const toInput = document.querySelector("input[readonly]");

const fromFlag = document.querySelectorAll("img")[0];
const toFlag = document.querySelectorAll("img")[1];

const convertBtn = document.querySelector(".bg-blue-600.w-full");
const swapBtn = document.querySelector(".rounded-full");

const rateText = document.querySelector(".bg-blue-50 p:last-child");

// Load currencies
async function loadCurrencies() {
  const res = await fetch(`${BASE_URL}.json`);
  const data = await res.json();

  for (let code in data) {
    let option1 = document.createElement("option");
    option1.value = code.toUpperCase();
    option1.textContent = code.toUpperCase();

    let option2 = option1.cloneNode(true);

    fromSelect.appendChild(option1);
    toSelect.appendChild(option2);
  }

  fromSelect.value = "USD";
  toSelect.value = "PKR";

  updateFlag(fromSelect, fromFlag);
  updateFlag(toSelect, toFlag);

  convertCurrency();
}

// Update Flag
function updateFlag(select, img) {
  const countryCode = countryList[select.value];

  if (countryCode) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
}

// Convert Currency
async function convertCurrency() {
  let amount = fromInput.value;

  if (amount === "" || amount <= 0) {
    amount = 1;
    fromInput.value = 1;
  }

  const from = fromSelect.value.toLowerCase();
  const to = toSelect.value.toLowerCase();

  const res = await fetch(`${BASE_URL}/${from}.json`);
  const data = await res.json();

  const rate = data[from][to];
  const total = (amount * rate).toFixed(2);

  toInput.value = total;
  rateText.innerText = `1 ${from.toUpperCase()} = ${rate} ${to.toUpperCase()}`;
}

// Change currency
fromSelect.addEventListener("change", () => {
  updateFlag(fromSelect, fromFlag);
  convertCurrency();
});

toSelect.addEventListener("change", () => {
  updateFlag(toSelect, toFlag);
  convertCurrency();
});

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Convert while typing
fromInput.addEventListener("input", convertCurrency);

// Swap currencies
swapBtn.addEventListener("click", () => {
  let temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;

  updateFlag(fromSelect, fromFlag);
  updateFlag(toSelect, toFlag);

  convertCurrency();
});

// Initial load
loadCurrencies();