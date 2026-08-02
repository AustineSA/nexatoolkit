let isPaid = false;

function unlock() {
  if(isPaid) { 
    formatJSON();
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
      formatJSON();
      alert('Unlocked! Use JSON tools unlimited');
    }
  });
  handler.openIframe();
}

function formatJSON() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const input = document.getElementById('jsonInput').value;
  const statusEl = document.getElementById('status');
  
  try {
    const parsed = JSON.parse(input);
    const formatted = JSON.stringify(parsed, null, 2);
    document.getElementById('jsonOutput').innerText = formatted;
    statusEl.className = 'status success';
    statusEl.innerText = '✓ Valid JSON - Formatted Successfully';
  } catch(e) {
    statusEl.className = 'status error';
    statusEl.innerText = '✗ Invalid JSON: ' + e.message;
    document.getElementById('jsonOutput').innerText = '';
  }
}

function minifyJSON() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const input = document.getElementById('jsonInput').value;
  const statusEl = document.getElementById('status');
  
  try {
    const parsed = JSON.parse(input);
    const minified = JSON.stringify(parsed);
    document.getElementById('jsonOutput').innerText = minified;
    statusEl.className = 'status success';
    statusEl.innerText = '✓ Minified Successfully';
  } catch(e) {
    statusEl.className = 'status error';
    statusEl.innerText = '✗ Invalid JSON: ' + e.message;
  }
}

document.getElementById('copyBtn').onclick = function() {
  const output = document.getElementById('jsonOutput').innerText;
  if(output === 'Click "Format JSON" to unlock') return;
  navigator.clipboard.writeText(output);
  alert('JSON Copied!');
}