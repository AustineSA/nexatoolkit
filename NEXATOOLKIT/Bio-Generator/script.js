let isPaid = false;
let selectedPlatform = 'instagram';
let selectedTone = 'professional';

document.querySelectorAll('.btn-platform').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-platform').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedPlatform = this.dataset.platform;
  }
});

document.querySelectorAll('.btn-tone').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-tone').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedTone = this.dataset.tone;
  }
});

function unlock() {
  const name = document.getElementById('nameInput').value;
  const niche = document.getElementById('nicheInput').value;
  if(!name ||!niche) { alert('Please enter Name and Niche'); return; }
  
  if(isPaid) { 
    generateBios(name, niche);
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
      const name = document.getElementById('nameInput').value;
      const niche = document.getElementById('nicheInput').value;
      generateBios(name, niche);
      alert('Unlocked! Generate unlimited bios');
    }
  });
  handler.openIframe();
}

function generateBios(name, niche) {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const bios = getBios(name, niche, selectedPlatform, selectedTone);
  const listEl = document.getElementById('biosList');
  listEl.innerHTML = '';
  
  bios.forEach(bio => {
    listEl.innerHTML += `
      <div class="bio-item">
        <p class="bio-text">${bio}</p>
        <button class="copy-btn" onclick="copyBio('${bio.replace(/'/g, "\\'")}')">Copy</button>
      </div>
    `;
  });
}

function getBios(name, niche, platform, tone) {
  const templates = {
    professional: [
      `${name}\n${niche} | Helping you grow\nDM for collaborations 📩`,
      `${niche} Expert\nBuilding the future, one project at a time\n${platform === 'linkedin'? 'Open to work' : 'Business inquiries below'}`,
      `${name} | ${niche}\nResults driven. Strategy focused.\nLet's connect 👇`
    ],
    creative: [
      `${name} ✨\n${niche} by day, creator by night\nMaking magic happen 🪄`,
      `Just ${name} doing ${niche} things 💅\nCome vibe with me 👇`,
      `${niche} + ${name} = 🔥\nWatch me build in public`
    ],
    aesthetic: [
      `${name} 🌙\n${niche} era\nsoft life & hard work 💫`,
      `collecting ${niche} moments\n${name} | est 2026 🩷`,
      `in my ${niche} world ✨\n${name} | creating beauty`
    ]
  };
  
  // Add platform specific elements
  let baseBios = templates[tone];
  if(platform === 'instagram') {
    baseBios = baseBios.map(b => b + '\n👇 Latest project');
  } else if(platform === 'tiktok') {
    baseBios = baseBios.map(b => b + '\nFollow for more 🔥');
  } else if(platform === 'linkedin') {
    baseBios = baseBios.map(b => b + '\n| Thought Leader | Speaker');
  }
  
  return baseBios;
}

function copyBio(text) {
  navigator.clipboard.writeText(text);
  alert('Bio Copied!');
}