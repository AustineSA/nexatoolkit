let isPaid = false;
let selectedStyle = 'viral';

document.querySelectorAll('.btn-style').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-style').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedStyle = this.dataset.style;
  }
});

function unlock() {
  const topic = document.getElementById('topicInput').value;
  if(!topic) { alert('Please enter a topic'); return; }
  
  if(isPaid) { 
    generateCaptions(topic);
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
      const topic = document.getElementById('topicInput').value;
      generateCaptions(topic);
      alert('Unlocked! Generate unlimited captions');
    }
  });
  handler.openIframe();
}

function generateCaptions(topic) {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const captions = getCaptions(topic, selectedStyle);
  const listEl = document.getElementById('captionsList');
  listEl.innerHTML = '';
  
  captions.forEach((caption, i) => {
    listEl.innerHTML += `
      <div class="caption-item">
        <p class="caption-text">${caption}</p>
        <button class="copy-btn" onclick="copyCaption('${caption.replace(/'/g, "\\'")}')">Copy</button>
      </div>
    `;
  });
}

function getCaptions(topic, style) {
  const templates = {
    viral: [
      `POV: You just discovered ${topic} and now you're obsessed 🔥`,
      `Nobody: \nMe: ${topic} 24/7 💅`,
      `This is your sign to start ${topic} today ✨`,
      `The way ${topic} changed my life...`,
      `If you know you know 👀 ${topic}`
    ],
    professional: [
      `Excited to share insights on ${topic}. Let's connect and grow together.`,
      `${topic} is reshaping the industry. Here's what you need to know:`,
      `Building the future with ${topic}. Join the movement.`,
      `Professional tip: Master ${topic} to stay ahead.`,
      `The impact of ${topic} on modern business cannot be overstated.`
    ],
    funny: [
      `Me trying to explain ${topic} to my mom 😂`,
      `${topic} at 2am: exists\nMe: this is fine 🔥`,
      `I didn't choose ${topic}, ${topic} chose me`,
      `Plot twist: ${topic} was the answer all along`,
      `When ${topic} hits different 💀`
    ],
    aesthetic: [
      `soft mornings & ${topic} ✨`,
      `romanticizing ${topic} today 🌙`,
      `in my ${topic} era 🩷`,
      `just me and ${topic} against the world`,
      `collecting moments with ${topic} 💫`
    ]
  };
  return templates[style] || templates.viral;
}

function copyCaption(text) {
  navigator.clipboard.writeText(text);
  alert('Caption Copied!');
}