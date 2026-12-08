const numberDisplay = document.getElementById('number');
const rollBtn = document.getElementById('rollBtn');

rollBtn.addEventListener('click', () => {
  rollBtn.disabled = true;
  let ticks = 0;

  const rollInterval = setInterval(() => {
    numberDisplay.textContent = Math.floor(Math.random() * 9) + 1;
    ticks++;

    if (ticks >= 15) {
      clearInterval(rollInterval);
      rollBtn.disabled = false;
    }
  }, 50);
});
