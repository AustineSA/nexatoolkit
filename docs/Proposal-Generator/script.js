let isPaid = false;

function unlock() {
  const client = document.getElementById('clientName').value;
  const project = document.getElementById('projectName').value;
  if(!client || !project) { alert('Please enter Client Name and Project Name'); return; }
  
  if(isPaid) { 
    generateProposal();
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
      generateProposal();
      alert('Unlocked! Generate unlimited proposals');
    }
  });
  handler.openIframe();
}

function generateProposal() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const client = document.getElementById('clientName').value;
  const project = document.getElementById('projectName').value;
  const company = document.getElementById('yourCompany').value;
  const budget = document.getElementById('budget').value;
  const problem = document.getElementById('problem').value;
  const solution = document.getElementById('solution').value;
  const timeline = document.getElementById('timeline').value;
  const date = new Date().toLocaleDateString();
  
  document.getElementById('proposalContent').innerHTML = `
    <div class="proposal-header">
      <h1>Business Proposal</h1>
      <div class="gradient-text">${project}</div>
      <p style="margin-top:10px"><b>For:</b> ${client} <br> <b>From:</b> ${company} <br> <b>Date:</b> ${date}</p>
    </div>
    
    <div class="proposal-section">
      <h3>1. Executive Summary</h3>
      <p>This proposal outlines our approach to help ${client} achieve their goals through ${project}. Our team at ${company} is committed to delivering exceptional results.</p>
    </div>
    
    <div class="proposal-section">
      <h3>2. Problem Statement</h3>
      <p>${problem}</p>
    </div>
    
    <div class="proposal-section">
      <h3>3. Proposed Solution</h3>
      <p>${solution}</p>
    </div>
    
    <div class="proposal-section">
      <h3>4. Timeline</h3>
      <p>Project Duration: <b>${timeline}</b></p>
    </div>
    
    <div class="proposal-section">
      <h3>5. Investment</h3>
      <div class="budget-box">
        <p><b>Total Project Budget:</b> ₦${parseInt(budget).toLocaleString()}</p>
        <p style="font-size:12px; margin-top:8px">Payment terms: 50% upfront, 50% on completion</p>
      </div>
    </div>
    
    <div class="proposal-section">
      <h3>6. Next Steps</h3>
      <p>To proceed, please sign and return this proposal. We look forward to partnering with ${client} on this exciting project.</p>
    </div>
  `;
  
  document.getElementById('downloadBtn').style.display = 'block';
}

document.getElementById('downloadBtn').onclick = function() {
  const element = document.getElementById('proposalContent');
  const opt = {
    margin: 0.5,
    filename: 'NEXA-Proposal.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}