let isPaid = false;
let currentPalette = [];

function unlock() {
  if(isPaid) { 
    generatePalette();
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
      generatePalette();
      alert('Unlocked! Generate unlimited palettes now');
    }
  });
  handler.openIframe();
}

function generatePalette() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  currentPalette = [];
  for(let i = 0; i < 5; i++) {
    currentPalette.push('#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'));
  }

  let html = '<div class="palette">';
  currentPalette.forEach(color => {
    html += `<div class="color-box" style="background:${color}" onclick="copyColor('${color}')">${color}</div>`;
  });
  html += '</div>';
  document.getElementById('paletteContainer').innerHTML = html;
}

function copyColor(color) {
  navigator.clipboard.writeText(color);
  alert(color + ' copied!');
}

document.getElementById('copyBtn').onclick = function() {
  if(currentPalette.length === 0) { alert('Generate a palette first'); return; }
  navigator.clipboard.writeText(currentPalette.join(', '));
  alert('All colors copied!');
}