let isPaid = false;

document.getElementById('lengthSlider').oninput = function() {
  document.getElementById('lengthValue').innerText = this.value;
}

function unlock() {
  if(isPaid) { 
    generatePassword();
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
      generatePassword();
      alert('Unlocked! Generate unlimited passwords');
    }
  });
  handler.openIframe();
}

function generatePassword() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const length = parseInt(document.getElementById('lengthSlider').value);
  const useUpper = document.getElementById('uppercase').checked;
  const useLower = document.getElementById('lowercase').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;
  
  if(!useUpper && !useLower && !useNumbers && !useSymbols) {
    alert('Select at least one character type');
    return;
  }
  
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  let chars = '';
  if(useUpper) chars += upper;
  if(useLower) chars += lower;
  if(useNumbers) chars += numbers;
  if(useSymbols) chars += symbols;
  
  let password = '';
  for(let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  document.getElementById('passwordOutput').value = password;
  checkStrength(password);
}

function checkStrength(pass) {
  let strength = 0;
  if(pass.length >= 8) strength += 25;
  if(pass.length >= 12) strength += 25;
  if(/[A-Z]/.test(pass) && /[a-z]/.test(pass)) strength += 25;
  if(/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) strength += 25;
  
  document.getElementById('strengthFill').style.width = strength + '%';
  
  let text = 'Weak';
  if(strength >= 50) text = 'Good';
  if(strength >= 75) text = 'Strong';
  if(strength === 100) text = 'Very Strong';
  
  document.getElementById('strengthText').innerText = `Strength: ${text}`;
}

function copyPassword() {
  const pass = document.getElementById('passwordOutput').value;
  if(pass === 'Click Generate') return;
  navigator.clipboard.writeText(pass);
  alert('Password Copied!');
}