let isPaid = false;
let activeTab = 'percent';

document.querySelectorAll('.btn-tab').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    this.classList.add('active');
    activeTab = this.dataset.tab;
    document.getElementById(activeTab + 'Tab').style.display = 'block';
  }
});

function unlock() {
  if(isPaid) { 
    calculate();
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
      calculate();
      alert('Unlocked! Unlimited % calculations');
    }
  });
  handler.openIframe();
}

function calculate() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  let result, text;
  
  if(activeTab === 'percent') {
    const p1 = parseFloat(document.getElementById('p1').value);
    const p2 = parseFloat(document.getElementById('p2').value);
    result = (p1 / 100) * p2;
    text = `${p1}% of ${p2} is ${result.toLocaleString()}`;
  } 
  else if(activeTab === 'increase') {
    const i1 = parseFloat(document.getElementById('i1').value);
    const i2 = parseFloat(document.getElementById('i2').value);
    result = ((i2 - i1) / i1) * 100;
    text = `Increase from ${i1} to ${i2} is ${result.toFixed(2)}%`;
  }
  else if(activeTab === 'decrease') {
    const d1 = parseFloat(document.getElementById('d1').value);
    const d2 = parseFloat(document.getElementById('d2').value);
    result = ((d1 - d2) / d1) * 100;
    text = `Decrease from ${d1} to ${d2} is ${result.toFixed(2)}%`;
  }
  
  document.getElementById('resultValue').innerText = activeTab === 'percent' ? result.toLocaleString() : result.toFixed(2) + '%';
  document.getElementById('resultText').innerText = text;
}