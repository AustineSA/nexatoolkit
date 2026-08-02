let isPaid = false;
let timer;
let timeLeft = 25 * 60; // 25 minutes
let isRunning = false;
let mode = 'work'; // work or break
let sessions = 0;

const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');

document.querySelectorAll('.btn-mode').forEach(btn => {
  btn.onclick = function() {
    if(isRunning) return;
    document.querySelectorAll('.btn-mode').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    mode = this.dataset.mode;
    timeLeft = mode === 'work' ? 25 * 60 : 5 * 60;
    updateDisplay();
  }
});

function unlock() {
  if(isPaid) { 
    startTimer();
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
      startTimer();
      alert('Unlocked! Unlimited focus sessions');
    }
  });
  handler.openIframe();
}

function startTimer() {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  
  if(isRunning) {
    clearInterval(timer);
    isRunning = false;
    startBtn.innerText = 'Start';
  } else {
    isRunning = true;
    startBtn.innerText = 'Pause';
    timer = setInterval(() => {
      timeLeft--;
      updateDisplay();
      if(timeLeft <= 0) {
        clearInterval(timer);
        isRunning = false;
        startBtn.innerText = 'Start';
        if(mode === 'work') {
          sessions++;
          document.getElementById('sessionCount').innerText = sessions;
          alert('Focus session complete! Time for a break');
          mode = 'break';
          timeLeft = 5 * 60;
        } else {
          alert('Break over! Back to focus');
          mode = 'work';
          timeLeft = 25 * 60;
        }
        updateDisplay();
        updateModeButton();
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  startBtn.innerText = 'Start';
  timeLeft = mode === 'work' ? 25 * 60 : 5 * 60;
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerEl.innerText = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function updateModeButton() {
  document.querySelectorAll('.btn-mode').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
}

updateDisplay();