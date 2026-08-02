const payBtn = document.getElementById('payBtn');
const unlockBtn = document.getElementById('unlockBtn');

unlockBtn.onclick = () => {
  document.getElementById('paywallCard').style.display = 'block';
}

payBtn.onclick = function() {
  var handler = PaystackPop.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d', // change to pk_live later
    email: 'customer@nexadigitals.com',
    amount: 100000,
    currency: 'NGN',
    callback: function(response){
      document.getElementById('paywallCard').style.display = 'none';
      document.getElementById('resultCard').style.display = 'block';
      generateReceipt();
    }
  });
  handler.openIframe();
}

function generateReceipt() {
  let b = document.getElementById('businessName').value;
  let c = document.getElementById('customerName').value;
  let i = document.getElementById('item').value;
  let a = document.getElementById('amount').value;
  let p = document.getElementById('paymentMethod').value;
  
  document.getElementById('receiptPreview').innerHTML = `
    <div style="text-align:center; padding:20px; border:1px dashed rgba(255,255,255,0.2); border-radius:12px;">
      <h3 style="background:var(--nexa-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent; font-size:24px">${b}</h3>
      <p>Receipt for: <b>${c}</b></p>
      <hr style="border-color:rgba(255,255,255,0.1)">
      <p><b>Item:</b> ${i}</p>
      <p><b>Amount Paid:</b> ₦${Number(a).toLocaleString()}</p>
      <p><b>Payment:</b> ${p}</p>
      <p><b>Date:</b> ${new Date().toLocaleDateString()}</p>
      <p style="font-size:12px; opacity:0.6; margin-top:20px">Thank you for your business!</p>
    </div>
  `;
}