let isPaid = false;
let originalFile = null;
let convertedBlob = null;
let selectedFormat = 'image/jpeg';

function unlock() {
  if(isPaid) return;
  document.getElementById('paywallCard').style.display = 'block';
}

document.getElementById('payBtn').onclick = function() {
  var handler = PaystackPay.setup({
    key: 'pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d', // CHANGE TO LIVE KEY
    email: 'customer@nexa.com',
    amount: 100000,
    currency: 'NGN',
    callback: function(response){
      isPaid = true;
      document.getElementById('paywallCard').style.display = 'none';
      alert('Unlocked! Convert unlimited images now');
      if(originalFile) convertImage();
    }
  });
  handler.openIframe();
}

document.getElementById('fileInput').onchange = function(e) {
  originalFile = e.target.files[0];
  if(!originalFile) return;
  
  document.getElementById('formatSelector').style.display = 'block';
  
  if(!isPaid) { unlock(); return; }
  convertImage();
}

document.querySelectorAll('.btn-format').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.btn-format').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    selectedFormat = this.dataset.format;
    if(isPaid && originalFile) convertImage();
  }
});
document.querySelector('.btn-format[data-format="image/jpeg"]').classList.add('active');

function convertImage() {
  const reader = new FileReader();
  reader.readAsDataURL(originalFile);
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      canvas.toBlob((blob) => {
        convertedBlob = blob;
        const ext = selectedFormat.split('/')[1].toUpperCase();
        
        document.getElementById('previewContainer').innerHTML = `
          <img src="${URL.createObjectURL(blob)}">
          <p>Converted to ${ext} - Ready to download</p>
        `;
        document.getElementById('downloadBtn').style.display = 'block';
      }, selectedFormat, 0.9);
    }
  }
}

document.getElementById('downloadBtn').onclick = function() {
  if(!convertedBlob) return;
  const ext = selectedFormat.split('/')[1];
  const link = document.createElement('a');
  link.download = `nexa-converted.${ext}`;
  link.href = URL.createObjectURL(convertedBlob);
  link.click();
}