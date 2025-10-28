document.addEventListener('DOMContentLoaded', function() {
  const ropeLengthSelect = document.getElementById('ropeLength');
  const ropeContainer = document.getElementById('ropeContainer');
  const countSpan = document.getElementById('count');
  const totalSpan = document.getElementById('total');
  const nextButton = document.getElementById('nextButton');
  const resetButton = document.getElementById('resetButton');

  let totalKnots = parseInt(ropeLengthSelect.value);
  let currentCount = 0;

  // Build the rope UI
  function createRope(length) {
    ropeContainer.innerHTML = '';
    for (let i = 0; i < length; i++) {
      const knot = document.createElement('div');
      knot.classList.add('knot');
      ropeContainer.appendChild(knot);
    }
  }

  // Update counts and knot highlighting
  function updateDisplay() {
    countSpan.textContent = currentCount;
    totalSpan.textContent = totalKnots;
    const knots = ropeContainer.querySelectorAll('.knot');
    knots.forEach((knot, index) => {
      if (index < currentCount) {
        knot.classList.add('active');
      } else {
        knot.classList.remove('active');
      }
    });
  }

  // Reset count
  function reset() {
    currentCount = 0;
    updateDisplay();
  }

  // Change rope length
  ropeLengthSelect.addEventListener('change', () => {
    totalKnots = parseInt(ropeLengthSelect.value);
    createRope(totalKnots);
    reset();
  });

  // Advance to next knot
  nextButton.addEventListener('click', () => {
    if (currentCount < totalKnots) {
      currentCount++;
    } else {
      currentCount = 0;
    }
    updateDisplay();
  });

  // Reset button
  resetButton.addEventListener('click', reset);

  // Initialize rope on page load
  createRope(totalKnots);
  updateDisplay();
});
