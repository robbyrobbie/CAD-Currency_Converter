const rates = {
  usd_cc: { rate: 1.42, input: 'currency1', result: 'result1' },
  jpy_cc: { rate: 0.0087, input: 'currency2', result: 'result2' },
  gbp_cc: { rate: 1.90, input: 'currency3', result: 'result3' },
  eur_cc: { rate: 1.62, input: 'currency4', result: 'result4' },
  aud_cc: { rate: 0.98, input: 'currency5', result: 'result5' },
};

const buttons = document.querySelectorAll('button[type="button"]');

buttons.forEach(button => {
  button.addEventListener('click', event => {
    const action = event.currentTarget.dataset.action;
    const config = rates[action];
    if (!config) return;
    
    const inputEl = document.getElementById(config.input);
    const resultEl = document.getElementById(config.result);
    const value = parseFloat(inputEl.value);
    
    if (isNaN(value)) {
      resultEl.value = '';
      console.log('Please enter a valid number!');
      return;
    }
    
    const result = value * config.rate;
    resultEl.value = result;
    console.log(`Action: ${action}. Result: ${result}`);
  });
});