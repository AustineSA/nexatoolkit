let isPaid = false;
let currentTab = 'encode';

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.style.display = 'none');
  
  if(tab === 'encode') {
    document.querySelector('.tab-btn:nth-child(1)').classList.add('active');
    document.getElementById('encodeTab').style.display = 'block';
  } else {
    document.querySelector('.tab-btn:nth-child(2)').classList.add('active');
    document.getElementById('decodeTab').style.display = 'block';
  }
}

function unlock(action) {
  if(isPaid) { 
    if(action === 'encode') encodeText();
    if(action === 'decode') decodeText();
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
      if(currentTab === 'encode') encodeText();
      if(currentTab === 'decode') decodeText();
      alert('Unlocked! Encode/Decode unlimited');
    }
  });
  handler.openIframe();
}

function encodeText() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock('encode'); return; }
  
  const input = document.getElementById('encodeInput').value;
  if(!input) { alert('Please enter text to encode'); return; }
  
  const encoded = btoa(unescape(encodeURIComponent(input)));
  document.getElementById('resultOutput').innerText = encoded;
}

function decodeText() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock('decode'); return; }
  
  const input = document.getElementById('decodeInput').value;
  if(!input) { alert('Please enter Base64 to decode'); return; }
  
  try {
    const decoded = decodeURIComponent(escape(atob(input)));
    document.getElementById('resultOutput').innerText = decoded;
  } catch(e) {
    document.getElementById('resultOutput').innerText = 'Error: Invalid Base64 string';
  }
}

document.getElementById('copyBtn').onclick = function() {
  const output = document.getElementById('resultOutput').innerText;
  if(output === 'Click Encode or Decode to unlock') return;
  navigator.clipboard.writeText(output);
  alert('Copied to clipboard!');
}