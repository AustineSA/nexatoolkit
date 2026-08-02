let qrcode = null;
let currentTab = 'text';
let isPaid = false; // Payment lock

function setTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  
  document.getElementById('mainInput').style.display = 'block';
  document.getElementById('wifiInputs').style.display = 'none';

  if(tab === 'text') document.getElementById('mainInput').placeholder = 'Enter text here...';
  if(tab === 'url') document.getElementById('mainInput').placeholder = 'https://nexadigitals.com';
  if(tab === 'phone') document.getElementById('mainInput').placeholder = '+2348012345678';
  if(tab === 'email') document.getElementById('mainInput').placeholder = 'hello@nexadigitals.com';
  if(tab === 'wifi') {
    document.getElementById('mainInput').style.display = 'none';
    document.getElementById('wifiInputs').style.display = 'block';
  }
}

function unlock() {
  if(isPaid) { 
    generate();
    return;
  }
  document.getElementById('paywallCard').style.display = 'block';
  window.scrollTo(0, document.body.scrollHeight);
}

document.getElementById('payBtn').onclick = function() {
  var handler = PaystackPop.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d', // CHANGE TO pk_live_YOUR_KEY
    email: 'customer@nexa.com',
    amount: 100000, // 1000 naira
    currency: 'NGN',
    callback: function(response){
      isPaid = true; // UNLOCK FOREVER
      document.getElementById('paywallCard').style.display = 'none';
      generate();
      alert('Payment Successful! You can now generate unlimited QRs');
    }
  });
  handler.openIframe();
}

function generate() {
  if(!isPaid) {
    alert('Please pay ₦1,000 first to generate QR');
    unlock();
    return;
  }

  let finalData = "";
  
  if(currentTab === 'text') finalData = document.getElementById('mainInput').value;
  if(currentTab === 'url') finalData = document.getElementById('mainInput').value;
  if(currentTab === 'phone') finalData = `tel:${document.getElementById('mainInput').value}`;
  if(currentTab === 'email') finalData = `mailto:${document.getElementById('mainInput').value}`;
  if(currentTab === 'wifi') {
    let s = document.getElementById('wifiSSID').value;
    let p = document.getElementById('wifiPass').value;
    let sec = document.getElementById('wifiSecurity').value;
    finalData = `WIFI:S:${s};T:${sec};P:${p};;`;
  }

  if(finalData === "") { alert("Please enter data first"); return; }

  document.getElementById('qrcode').innerHTML = "";
  qrcode = new QRCode(document.getElementById("qrcode"), {
    text: finalData,
    width: 220,
    height: 220,
    colorDark : "#000",
    colorLight : "#ffffff"
  });
}

document.getElementById('downloadBtn').onclick = function() {
  let img = document.querySelector('#qrcode img');
  if(!img) { alert('Generate a QR first'); return; }
  let a = document.createElement('a');
  a.href = img.src;
  a.download = 'nexa-qr.png';
  a.click();
}