let isPaid = false;

function unlock() {
  const name = document.getElementById('fullName').value;
  if(!name) { alert('Please enter your Full Name'); return; }
  
  if(isPaid) { 
    generateResume();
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
      generateResume();
      alert('Unlocked! Generate unlimited resumes');
    }
  });
  handler.openIframe();
}

function generateResume() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const name = document.getElementById('fullName').value;
  const title = document.getElementById('jobTitle').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const summary = document.getElementById('summary').value;
  const experience = document.getElementById('experience').value;
  const skills = document.getElementById('skills').value;
  
  document.getElementById('resumeContent').innerHTML = `
    <div class="resume-header">
      <h1>${name}</h1>
      <h2>${title}</h2>
      <div class="resume-contact">${email} | ${phone}</div>
    </div>
    
    <div class="resume-section">
      <h3>Professional Summary</h3>
      <p>${summary}</p>
    </div>
    
    <div class="resume-section">
      <h3>Work Experience</h3>
      <p>${experience.replace(/\n/g, '<br>')}</p>
    </div>
    
    <div class="resume-section">
      <h3>Skills</h3>
      <p>${skills}</p>
    </div>
  `;
  
  document.getElementById('downloadBtn').style.display = 'block';
}

document.getElementById('downloadBtn').onclick = function() {
  const element = document.getElementById('resumeContent');
  const opt = {
    margin: 0.5,
    filename: 'NEXA-Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}