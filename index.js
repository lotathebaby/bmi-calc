//call all the elements to the DOM
const name = document.getElementById('name');
const age = document.getElementById('age');
const weight = document.getElementById('weight');
const height = document.getElementById('height');
const results = document.querySelector('.results-container');
const submitBtn = document.getElementById('submit');
const form = document.querySelector('.form');
const nameValue = document.querySelector('.name-value');
const ageValue = document.querySelector('.age-value');
const weightValue = document.querySelector('.weight-value');
const heightValue = document.querySelector('.height-value');
const bmiValue = document.querySelector('.BMI-value');
const verdict = document.querySelector('.verdict-value');
const resetBtn = document.querySelector('.reset');
const historyList = document.querySelector('.history');
const historyBtn = document.querySelector('.history-btn');

//display the form values on the results div

//calculate the BMI logic
const calcBmi = (e) => {
  //prevent default action on the form
  e.preventDefault();
  //convert the height from metres to cm
  const heightInMetres = Number(height.value) / 100;
  //BMI formula
  const bmi = (
    Number(weight.value) /
    (heightInMetres * heightInMetres)
  ).toFixed(1);
  //hide the form element upon submit
  form.style.display = 'none';
  //display the results upon submit
  results.style.display = 'block';
  verdict.style.fontWeight = 'bold';

  //determine if patient is overweight, underweight, fit or obese
  if (bmi < 18.5) {
    verdict.innerHTML = `UNDERWEIGHT`;
    verdict.style.color = 'orange';
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    verdict.innerHTML = `NORMAL WEIGHT`;
    verdict.style.color = 'green';
  } else if (bmi >= 25 && bmi <= 29.9) {
    verdict.innerHTML = `OVERWEIGHT`;
    verdict.style.color = 'amber';
  } else if (bmi >= 30) {
    verdict.innerHTML = `OBESE`;
    verdict.style.color = 'red';
  } else {
    verdict.innerHTML = `not a valid BMI`;
    verdict.style.color = 'red';
  }
  //display the form values on the results div
  nameValue.innerHTML = `<span class="label">Name:</span> <span class="value">${name.value}</span>`;
  ageValue.innerHTML = `<span class="label">Age:</span> <span class="value">${age.value} years old</span>`;
  weightValue.innerHTML = `<span class="label">Weight:</span> <span class="value">${weight.value}kg</span>`;
  heightValue.innerHTML = `<span class="label">Height:</span> <span class="value">${height.value}cm</span>`;
  bmiValue.innerHTML = `<span class="label">BMI</span> <span class="value">${bmi}</span>`;

  //history tab
  const historyItem = document.createElement('li');

  historyItem.textContent = ` ${new Date()} - Name: ${
    name.value
  }, BMI: ${bmi}, ${verdict.innerHTML}`;
  historyList.appendChild(historyItem);
};

const resetForm = () => {
  // Clear inputs
  name.value = '';
  age.value = '';
  weight.value = '';
  height.value = '';

  // Clear results display
  nameValue.textContent = '';
  ageValue.textContent = '';
  weightValue.textContent = '';
  heightValue.textContent = '';
  bmiValue.textContent = '';
  results.style.display = 'none';
  form.style.display = 'block';
};

//click event for the submit button
submitBtn.addEventListener('click', calcBmi);
resetBtn.addEventListener('click', resetForm);
