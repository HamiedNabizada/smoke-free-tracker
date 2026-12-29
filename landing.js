// Sparrechner auf der Startseite
const savingsForm = document.getElementById('savings');
const cigarettesInput = document.getElementById('savingsCigarettes');
const priceInput = document.getElementById('savingsPrice');
const euro = new Intl.NumberFormat(savingsForm.dataset.locale, {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0
});

function updateSavings() {
    const cigarettes = Math.min(200, Math.max(0, Number(cigarettesInput.value) || 0));
    const price = Math.min(100, Math.max(0, Number(priceInput.value) || 0));
    const perYear = (cigarettes / 20) * price * 365;
    document.getElementById('savingsMonth').textContent = euro.format(perYear / 12);
    document.getElementById('savingsYear').textContent = euro.format(perYear);
}

savingsForm.addEventListener('input', updateSavings);
savingsForm.addEventListener('submit', event => event.preventDefault());
updateSavings();

// Im Dezember: Rauchstopp am 1. Januar anbieten
const newYear = document.getElementById('newYear');
const today = new Date();
if (today.getMonth() === 11) {
    const year = today.getFullYear() + 1;
    const label = newYear.querySelector('[data-text]');
    label.textContent = label.dataset.text.replace('{year}', year);
    const url = new URL(newYear.href);
    url.searchParams.set('quit', `${year}-01-01`);
    newYear.href = url.href;
    newYear.hidden = false;
}
