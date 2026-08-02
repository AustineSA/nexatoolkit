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
      generateContract();
    }
  });
  handler.openIframe();
}

function generateContract() {
  let c = document.getElementById('company').value;
  let cl = document.getElementById('client').value;
  let p = document.getElementById('project').value;
  let v = document.getElementById('value').value;
  let s = document.getElementById('startDate').value;
  let e = document.getElementById('endDate').value;
  
  document.getElementById('contractPreview').innerHTML = `
    <div style="text-align:left; padding:20px; border:1px dashed rgba(255,255,255,0.2); border-radius:12px; font-size:14px">
      <h3 style="background:var(--nexa-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent; font-size:22px; text-align:center">SERVICE AGREEMENT</h3>
      <p>This Agreement is made between <b>${c}</b> and <b>${cl}</b></p>
      <p><b>Project:</b> ${p}</p>
      <p><b>Value:</b> ₦${Number(v).toLocaleString()}</p>
      <p><b>Duration:</b> ${s} to ${e}</p>
      <hr style="border-color:rgba(255,255,255,0.1)">
      <h4>Terms & Conditions:</h4>
      <p>1. 50% deposit required to start project.</p>
      <p>2. 2 revisions included. Additional revisions billed separately.</p>
      <p>3. Final payment due upon project completion.</p>
      <br>
      <div style="display:flex; justify-content:space-between; margin-top:40px">
        <div>___________________<br>For ${c}</div>
        <div>___________________<br>Client Signature</div>
      </div>
    </div>
  `;
}