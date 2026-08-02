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
      generateInvoice();
    }
  });
  handler.openIframe();
}

function generateInvoice() {
  let b = document.getElementById('business').value;
  let cl = document.getElementById('client').value;
  let no = document.getElementById('invNo').value;
  let due = document.getElementById('dueDate').value;
  let d = document.getElementById('desc').value;
  let a = document.getElementById('amount').value;
  
  document.getElementById('invoicePreview').innerHTML = `
    <div style="text-align:left; padding:20px; border:1px dashed rgba(255,255,255,0.2); border-radius:12px;">
      <h3 style="background:var(--nexa-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent; font-size:24px">INVOICE</h3>
      <p><b>From:</b> ${b}</p>
      <p><b>To:</b> ${cl}</p>
      <p><b>Invoice #:</b> ${no} | <b>Due:</b> ${due}</p>
      <hr style="border-color:rgba(255,255,255,0.1)">
      <p><b>Description:</b> ${d}</p>
      <h2 style="color:var(--nexa-pink)">Amount Due: ₦${Number(a).toLocaleString()}</h2>
      <p style="font-size:12px; opacity:0.6; margin-top:20px">Thank you for your business!</p>
    </div>
  `;
}