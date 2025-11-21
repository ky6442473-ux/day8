(() => {
  const form = document.getElementById('bmiForm');
  const weightEl = document.getElementById('weight');
  const weightUnitEl = document.getElementById('weightUnit');

  const useFeetCheckbox = document.getElementById('useFeet');
  const heightMetersRow = document.getElementById('heightMetersRow');
  const heightFeetRow = document.getElementById('heightFeetRow');
  const heightMetersEl = document.getElementById('heightMeters');
  const heightFeetEl = document.getElementById('heightFeet');
  const heightInchesEl = document.getElementById('heightInches');

  const resultImage = document.getElementById('resultImage');
  const suggestionEl = document.getElementById('suggestion');
  const resetBtn = document.getElementById('resetBtn');

  // Toggle feet/meter input
  useFeetCheckbox.addEventListener('change', () => {
    const useFeet = useFeetCheckbox.checked;
    heightMetersRow.classList.toggle('hidden', useFeet);
    heightFeetRow.classList.toggle('hidden', !useFeet);
  });

  // Reset
  resetBtn.addEventListener('click', () => {
    form.reset();
    resultImage.src = "";
    suggestionEl.textContent = "";
    heightMetersRow.classList.remove('hidden');
    heightFeetRow.classList.add('hidden');
  });

  // BMI calculation
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let weight = parseFloat(weightEl.value);
    if (!weight || weight <= 0) return alert("Enter valid weight");

    if (weightUnitEl.value === "lb") {
      weight *= 0.45359237; // convert lb → kg
    }

    let heightM;
    if (useFeetCheckbox.checked) {
      const feet = parseFloat(heightFeetEl.value) || 0;
      const inches = parseFloat(heightInchesEl.value) || 0;
      heightM = (feet * 12 + inches) * 0.0254;
    } else {
      heightM = parseFloat(heightMetersEl.value);
    }

    if (!heightM || heightM <= 0) return alert("Enter valid height");

    const bmi = weight / (heightM * heightM);

    // Determine category
    let imgPath = "";
    let suggestion = "";

    if (bmi < 18.5) {
      imgPath ="images/underweight.png";
      suggestion = "You are underweight. Eat nutritious food, include protein and healthy fats, and maintain a balanced diet.";

    } else if (bmi < 25) {
      imgPath = "images/normal.png";
      suggestion = "You have a normal weight. Maintain your healthy lifestyle and balanced diet.";
    } else {
      imgPath = "images/overweight.png";
      suggestion = "You are overweight. Include exercise in your routine and focus on a healthy diet with fruits and vegetables.";
    }

    resultImage.src = imgPath;
    resultImage.alt = "BMI Result Cartoon";
    suggestionEl.textContent = suggestion;
  });

})();
      