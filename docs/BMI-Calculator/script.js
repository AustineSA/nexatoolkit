let isPaid = false;
let unit = 'metric';

document.querySelectorAll('.btn-unit').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-unit').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    unit = this.dataset.unit;
    document.getElementById('metricInputs').style.display = unit === 'metric' ? 'block' : 'none';
    document.getElementById('imperialInputs').style.display = unit === 'imperial' ? 'block' : 'none';
  }
});

function unlock() {
  if(isPaid) { 
    calculateBMI();
    return;
  }
  document.getElementById('paywallCard').style.display = 'block';
}

document.getElementById('payBtn').onclick = function() {
  var handler = PaystackPop.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d', // CHANGE TO LIVE KEY
    email: 'customer@nexa.com',
    amount: 100000,
    currency: 'NGN',
    callback: function(response){
      isPaid = true;
      document.getElementById('paywallCard').style.display = 'none';
      calculateBMI();
      alert('Unlocked! Unlimited BMI checks');
    }
  });
  handler.openIframe();
}

function calculateBMI() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  let height, weight, bmi;
  
  if(unit === 'metric') {
    height = parseFloat(document.getElementById('height').value) / 100;
    weight = parseFloat(document.getElementById('weight').value);
    bmi = weight / (height * height);
  } else {
    const ft = parseFloat(document.getElementById('heightFt').value) || 0;
    const inches = parseFloat(document.getElementById('heightIn').value) || 0;
    const totalInches = (ft * 12) + inches;
    weight = parseFloat(document.getElementById('weightLb').value);
    bmi = (weight / (totalInches * totalInches)) * 703;
  }
  
  let category, tip;
  if(bmi < 18.5) {
    category = 'Underweight';
    tip = 'Consider gaining weight with a balanced diet and strength training.';
  } else if(bmi < 25) {
    category = 'Normal weight';
    tip = 'Great job! Maintain with healthy eating and regular exercise.';
  } else if(bmi < 30) {
    category = 'Overweight';
    tip = 'Focus on portion control and increase physical activity.';
  } else {
    category = 'Obese';
    tip = 'Consult a healthcare professional for a weight management plan.';
  }
  
  document.getElementById('bmiValue').innerText = bmi.toFixed(1);
  document.getElementById('bmiCategory').innerText = category;
  document.getElementById('healthTip').innerText = tip;
}