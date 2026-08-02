let isPaid = false;
let compressedBlob = null;

function unlock() {
  if(isPaid) return;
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
      alert('Unlocked! You can now compress unlimited images');
    }
  });
  handler.openIframe();
}

document.getElementById('fileInput').onchange = function(e) {
  const file = e.target.files[0];
  if(!file) return;
  
  if(!isPaid) { unlock(); return; }
  
  compressImage(file);
}

function compressImage(file) {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Reduce size by 50%
      canvas.width = img.width * 0.5;
      canvas.height = img.height * 0.5;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob((blob) => {
        compressedBlob = blob;
        const originalSize = (file.size / 1024).toFixed(2);
        const compressedSize = (blob.size / 1024).toFixed(2);
        const saved = (100 - (blob.size / file.size * 100)).toFixed(0);
        
        document.getElementById('previewContainer').innerHTML = `
          <div class="preview-grid">
            <div class="preview-item">
              <img src="${URL.createObjectURL(file)}">
              <p>Original: ${originalSize} KB</p>
            </div>
            <div class="preview-item">
              <img src="${URL.createObjectURL(blob)}">
              <p>Compressed: ${compressedSize} KB - ${saved}% saved</p>
            </div>
          </div>
        `;
        document.getElementById('downloadBtn').style.display = 'block';
      }, 'image/jpeg', 0.7); // 70% quality
    }
  }
}

document.getElementById('downloadBtn').onclick = function() {
  if(!compressedBlob) return;
  const link = document.createElement('a');
  link.download = 'nexa-compressed.jpg';
  link.href = URL.createObjectURL(compressedBlob);
  link.click();
}