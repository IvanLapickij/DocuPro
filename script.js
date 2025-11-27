(function () {
    const form = document.getElementById('mortgage-form');
    if (!form) return;

    const errorBox = document.getElementById('mortgage-error');

    const homePriceInput = document.getElementById('homePrice');
    const depositInput = document.getElementById('deposit');
    const interestRateInput = document.getElementById('interestRate');
    const termYearsInput = document.getElementById('termYears');

    const loanAmountDisplay = document.getElementById('loanAmountDisplay');
    const monthlyPaymentDisplay = document.getElementById('monthlyPaymentDisplay');
    const totalPaidDisplay = document.getElementById('totalPaidDisplay');
    const totalInterestDisplay = document.getElementById('totalInterestDisplay');

    function formatCurrency(value) {
        return '€' + Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function calculateAndDisplay() {
        if (!errorBox) return;

        errorBox.style.display = 'none';
        errorBox.textContent = '';

        const homePrice = parseFloat(homePriceInput.value);
        const deposit = parseFloat(depositInput.value);
        const annualRate = parseFloat(interestRateInput.value);
        const termYears = parseInt(termYearsInput.value, 10);

        if (isNaN(homePrice) || isNaN(deposit) || isNaN(annualRate) || isNaN(termYears)) {
            errorBox.textContent = 'Please fill in all fields with valid numbers.';
            errorBox.style.display = 'block';
            return;
        }

        if (deposit > homePrice) {
            errorBox.textContent = 'Deposit cannot be greater than the home price.';
            errorBox.style.display = 'block';
            return;
        }

        const principal = homePrice - deposit;
        if (principal <= 0) {
            errorBox.textContent = 'Loan amount must be greater than zero.';
            errorBox.style.display = 'block';
            return;
        }

        const monthlyRate = (annualRate / 100) / 12;
        const numberOfPayments = termYears * 12;

        let monthlyPayment;
        if (monthlyRate === 0) {
            monthlyPayment = principal / numberOfPayments;
        } else {
            const factor = Math.pow(1 + monthlyRate, numberOfPayments);
            monthlyPayment = principal * monthlyRate * factor / (factor - 1);
        }

        const totalPaid = monthlyPayment * numberOfPayments;
        const totalInterest = totalPaid - principal;

        loanAmountDisplay.textContent = formatCurrency(principal);
        monthlyPaymentDisplay.textContent = formatCurrency(monthlyPayment);
        totalPaidDisplay.textContent = formatCurrency(totalPaid);
        totalInterestDisplay.textContent = formatCurrency(totalInterest);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        calculateAndDisplay();
    });

    // Initial calculation with default values
    calculateAndDisplay();
})();
