document.getElementById('unlockBtn').onclick = () => {
  document.getElementById('paywallCard').style.display = 'block';
}

document.getElementById('payBtn').onclick = function() {
  var handler = PaystackPop.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d', // change to pk_live later
    email: 'customer@nexadigitals.com',
    amount: 100000,
    currency: 'NGN',
    callback: function(response){
      document.getElementById('paywallCard').style.display = 'none';
      document.getElementById('resultCard').style.display = 'block';
      generateQuote();
    }
  });
  handler.openIframe();
}

function generateQuote() {
  let c = document.getElementById('company').value;
  let cl = document.getElementById('client').value;
  let s = document.getElementById('service').value;
  let q = document.getElementById('qty').value;
  let p = document.getElementById('price').value;
  let v = document.getElementById('valid').value;
  let total = q * p;
  
  document.getElementById('quotePreview').innerHTML = `
    <div style="text-align:left; padding:20px; border:1px dashed rgba(255,255,255,0.2); border-radius:12px;">
      <h3 style="background:var(--nexa-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent; font-size:24px">${c}</h3>
      <p><b>To:</b> ${cl}</p>
      <p><b>Date:</b> ${new Date().toLocaleDateString()}</p>
      <hr style="border-color:rgba(255,255,255,0.1)">
      <p><b>Service:</b> ${s}</p>
      <p><b>Qty:</b> ${q} | <b>Unit Price:</b> ₦${Number(p).toLocaleString()}</p>
      <h3 style="color:var(--nexa-cyan)">Total: ₦${Number(total).toLocaleString()}</h3>
      <p><b>Valid for:</b> ${v} days</p>
      <p style="font-size:12px; opacity:0.6; margin-top:20px">Thank you for considering NEXA DIGITALS</p>
    </div>
  `;
}