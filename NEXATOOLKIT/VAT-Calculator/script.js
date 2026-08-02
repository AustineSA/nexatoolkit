let isPaid = false;
let calcType = 'add'; // add or remove

document.querySelectorAll('.btn-type').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-type').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    calcType = this.dataset.type;
  }
});

function unlock() {
  const amount = document.getElementById('amount').value;
  if(!amount) { alert('Please enter an amount'); return; }
  
  if(isPaid) { 
    calculateVAT();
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
      calculateVAT();
      alert('Unlocked! Unlimited VAT calculations');
    }
  });
  handler.openIframe();
}

function calculateVAT() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const amount = parseFloat(document.getElementById('amount').value);
  const rate = parseFloat(document.getElementById('vatRate').value) / 100;
  
  let original, vat, total;
  
  if(calcType === 'add') {
    original = amount;
    vat = amount * rate;
    total = amount + vat;
  } else {
    total = amount;
    original = amount / (1 + rate);
    vat = total - original;
  }
  
  document.getElementById('originalAmt').innerText = `₦${original.toLocaleString('en-NG', {minimumFractionDigits: 2})}`;
  document.getElementById('vatAmt').innerText = `₦${vat.toLocaleString('en-NG', {minimumFractionDigits: 2})}`;
  document.getElementById('totalAmt').innerText = `₦${total.toLocaleString('en-NG', {minimumFractionDigits: 2})}`;
}