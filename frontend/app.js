const form = document.getElementById('recommendation-form');
const resultBox = document.getElementById('result-box');
const errorBox = document.getElementById('error-box');

function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return +(weightKg / (heightM * heightM)).toFixed(1);
}

function getFitnessLevel(bmi, activity) {
  if (activity === 'low') return 'Low activity - start with gentle routines';
  if (bmi >= 30) return 'Focus on safe weight loss and joint-friendly training';
  if (bmi >= 25) return 'Moderate training with cardio and strength balance';
  if (bmi >= 18.5) return 'Maintain fitness with mixed cardio and strength';
  return 'Healthy underweight plan with strength-building and nutrition support';
}

function getGoalAdvice(goal, conditions) {
  const advice = [];

  if (goal === 'weight_loss') {
    advice.push('Combine daily calorie control with moderate cardio 4-5 times per week.');
  }
  if (goal === 'muscle_gain') {
    advice.push('Prioritize resistance training and increase protein intake gradually.');
  }
  if (goal === 'endurance') {
    advice.push('Use progressively longer low-impact cardio sessions and interval training.');
  }
  if (goal === 'flexibility') {
    advice.push('Add daily mobility work, yoga, and stretch sessions.');
  }

  if (conditions.includes('hypertension')) {
    advice.push('Monitor intensity carefully and favor low-impact cardio such as walking or cycling.');
  }
  if (conditions.includes('diabetes')) {
    advice.push('Balance exercise with blood sugar monitoring and a consistent meal schedule.');
  }
  if (conditions.includes('back_pain')) {
    advice.push('Choose spine-friendly exercises and avoid heavy bending or twisting.');
  }
  if (conditions.includes('cardiac')) {
    advice.push('Work closely with medical supervision and start with very gentle activity.');
  }

  return advice;
}

function getPlanRecommendations(goal, activity, conditions) {
  const plan = [];

  if (goal === 'weight_loss') {
    plan.push('Do 30-40 minutes of moderate cardio at least 4 times a week.');
    plan.push('Include two full-body strength sessions to support lean muscle.');
  }
  if (goal === 'muscle_gain') {
    plan.push('Train major muscle groups 3-4 times per week with progressive overload.');
    plan.push('Rest adequately and focus on higher-protein meals after each workout.');
  }
  if (goal === 'endurance') {
    plan.push('Build up longer low-impact cardio sessions, adding 5 minutes each week.');
    plan.push('Include interval training once or twice a week for stamina gains.');
  }
  if (goal === 'flexibility') {
    plan.push('Practice mobility and stretching routines daily for 15-20 minutes.');
    plan.push('Add yoga or Pilates-style sessions twice a week.');
  }

  if (activity === 'low') {
    plan.push('Start with gentle movement and gradually raise session intensity.');
  } else if (activity === 'high') {
    plan.push('Add recovery days and mobility work between harder sessions.');
  }

  if (conditions.includes('hypertension')) {
    plan.push('Prioritize low-impact cardio and keep intensity steady.');
  }
  if (conditions.includes('diabetes')) {
    plan.push('Pair exercise with consistent meal timing and blood sugar monitoring.');
  }
  if (conditions.includes('back_pain')) {
    plan.push('Focus on core stability and avoid heavy spinal loading.');
  }
  if (conditions.includes('cardiac')) {
    plan.push('Keep workouts short and very gentle, with medical clearance.');
  }

  if (plan.length === 0) {
    plan.push('Keep workouts balanced with warm-ups, moderate training, and recovery.');
  }

  return plan;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.classList.add('hidden');
  resultBox.classList.add('hidden');

  const formData = new FormData(form);
  const age = Number(formData.get('age'));
  const sex = formData.get('sex');
  const heightCm = Number(formData.get('heightCm'));
  const weightKg = Number(formData.get('weightKg'));
  const activityLevel = formData.get('activityLevel');
  const healthGoal = formData.get('healthGoal');
  const existingConditions = formData.getAll('existingConditions');

  if (!age || !heightCm || !weightKg) {
    errorBox.textContent = 'Please complete all required fields.';
    errorBox.classList.remove('hidden');
    return;
  }

  const bmi = calculateBmi(weightKg, heightCm);
  const fitnessSummary = getFitnessLevel(bmi, activityLevel);
  const goalAdvice = getGoalAdvice(healthGoal, existingConditions);
  const planRecommendations = getPlanRecommendations(healthGoal, activityLevel, existingConditions);

  resultBox.innerHTML = `
    <h2>Recommendation</h2>
    <p><strong>Summary:</strong> Age ${age}, ${sex}, BMI ${bmi}</p>
    <p><strong>Fitness Summary:</strong> ${fitnessSummary}</p>
    <div>
      <strong>Goal Advice:</strong>
      <ul>${goalAdvice.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>
    <div>
      <strong>Plan:</strong>
      <ol>${planRecommendations.map((item) => `<li>${item}</li>`).join('')}</ol>
    </div>
  `;
  resultBox.classList.remove('hidden');
  // Smooth scroll to the result area for better UX
  setTimeout(() => {
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 50);
});

// Reset button behavior
const resetBtn = document.getElementById('reset-btn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    form.reset();
    errorBox.classList.add('hidden');
    resultBox.classList.add('hidden');
    // focus first field
    const first = form.querySelector('input, select');
    if (first) first.focus();
  });
}
