let isPaid = false;
let notes = JSON.parse(localStorage.getItem('nexaNotes')) || [];

function unlock() {
  const title = document.getElementById('noteTitle').value;
  const content = document.getElementById('noteContent').value;
  if(!title || !content) { alert('Please enter Title and Content'); return; }
  
  if(isPaid) { 
    saveNote(title, content);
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
      const title = document.getElementById('noteTitle').value;
      const content = document.getElementById('noteContent').value;
      saveNote(title, content);
      alert('Unlocked! Unlimited notes');
    }
  });
  handler.openIframe();
}

function saveNote(title, content) {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  notes.unshift({id: Date.now(), title, content, date: new Date().toLocaleString()});
  localStorage.setItem('nexaNotes', JSON.stringify(notes));
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteContent').value = '';
  renderNotes();
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  localStorage.setItem('nexaNotes', JSON.stringify(notes));
  renderNotes();
}

function renderNotes() {
  const list = document.getElementById('notesList');
  if(notes.length === 0) {
    list.innerHTML = '<h2>Your Notes</h2><p style="color:#666">No notes yet</p>';
  } else {
    list.innerHTML = '<h2>Your Notes</h2>' + notes.map(note => `
      <div class="note-item">
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <small style="opacity:0.5">${note.date}</small>
        <div class="note-actions">
          <button class="btn-small" onclick="copyNote('${note.title}', \`${note.content}\`)">Copy</button>
          <button class="btn-small" onclick="deleteNote(${note.id})">Delete</button>
        </div>
      </div>
    `).join('');
  }
}

function copyNote(title, content) {
  navigator.clipboard.writeText(`${title}\n\n${content}`);
  alert('Note Copied!');
}

renderNotes();