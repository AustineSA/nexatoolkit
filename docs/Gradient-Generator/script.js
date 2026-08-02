let isPaid = false;
let currentGradient = 'linear-gradient(90deg, #00E5FF 0%, #FF00C8 100%)';

function unlock() {
  if(isPaid) { 
    generateGradient();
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
      generateGradient();
      alert('Unlocked! Generate unlimited gradients now');
    }
  });
  handler.openIframe();
}

function randomColor() {
  return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
}

function generateGradient() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const angle = document.getElementById('angleSlider').value;
  const color1 = randomColor();
  const color2 = randomColor();
  
  currentGradient = `linear-gradient(${angle}deg, ${color1} 0%, ${color2} 100%)`;
  
  document.getElementById('previewBox').style.background = currentGradient;
  document.getElementById('cssCode').innerText = `background: ${currentGradient};`;
}

document.getElementById('angleSlider').oninput = function() {
  document.getElementById('angleValue').innerText = this.value;
  if(isPaid) generateGradient();
}

document.getElementById('copyBtn').onclick = function() {
  navigator.clipboard.writeText(document.getElementById('cssCode').innerText);
  alert('CSS Copied!');
}

// Load default NEXA gradient on start
document.getElementById('previewBox').style.background = currentGradient;