let isPaid = false;
let selectedPlatform = 'instagram';
let allHashtags = '';

document.querySelectorAll('.btn-platform').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-platform').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedPlatform = this.dataset.platform;
  }
});

function unlock() {
  const keyword = document.getElementById('keywordInput').value;
  if(!keyword) { alert('Please enter a keyword'); return; }
  
  if(isPaid) { 
    generateHashtags(keyword);
    return;
  }
  document.getElementById('paywallCard').style.display = 'block';
}

document.getElementById('payBtn').onclick = function() {
  var handler = PaystackPop.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d, // CHANGE TO LIVE KEY
    email: 'customer@nexa.com',
    amount: 100000,
    currency: 'NGN',
    callback: function(response){
      isPaid = true;
      document.getElementById('paywallCard').style.display = 'none';
      const keyword = document.getElementById('keywordInput').value;
      generateHashtags(keyword);
      alert('Unlocked! Generate unlimited hashtags');
    }
  });
  handler.openIframe();
}

function generateHashtags(keyword) {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  const data = getHashtags(keyword.toLowerCase(), selectedPlatform);
  const container = document.getElementById('hashtagCategories');
  container.innerHTML = '';
  allHashtags = '';
  
  for(const [category, tags] of Object.entries(data)) {
    let tagsHTML = '';
    tags.forEach(tag => {
      tagsHTML += `<span class="hashtag" onclick="copyTag('${tag}')">${tag}</span>`;
      allHashtags += tag + ' ';
    });
    
    container.innerHTML += `
      <div class="category">
        <h3>${category}</h3>
        <div class="hashtag-wrap">${tagsHTML}</div>
      </div>
    `;
  }
  
  document.getElementById('copyAllBtn').style.display = 'block';
}

function getHashtags(keyword, platform) {
  // Base hashtags + keyword variations
  return {
    'Popular': [
      `#${keyword}`, `#${keyword}love`, `#${keyword}gram`, `#instagood`, `#photooftheday`
    ],
    'Niche': [
      `#${keyword}community`, `#${keyword}daily`, `#${keyword}lovers`, `#${keyword}life`, `#${keyword}vibes`
    ],
    'Trending': [
      `#trending${keyword}`, `#viral${keyword}`, `#fyp${keyword}`, `#explore${keyword}`, `#reels${keyword}`
    ],
    'Brand': [
      `#${keyword}brand`, `#${keyword}business`, `#${keyword}marketing`, `#${keyword}growth`, `#${keyword}success`
    ]
  };
}

function copyTag(tag) {
  navigator.clipboard.writeText(tag);
  alert(`Copied: ${tag}`);
}

document.getElementById('copyAllBtn').onclick = function() {
  navigator.clipboard.writeText(allHashtags.trim());
  alert('All Hashtags Copied!');
}