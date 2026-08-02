let isPaid = false;
let todos = JSON.parse(localStorage.getItem('nexaTodos')) || [];

function unlock() {
  const input = document.getElementById('todoInput');
  if(!input.value) { alert('Please enter a task'); return; }
  
  if(isPaid) { 
    addTodo(input.value);
    input.value = '';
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
      const input = document.getElementById('todoInput');
      addTodo(input.value);
      input.value = '';
      alert('Unlocked! Unlimited tasks');
    }
  });
  handler.openIframe();
}

function addTodo(text) {
  if(!isPaid) { alert('Please pay ₦1,000 first'); unlock(); return; }
  todos.push({text, completed: false});
  saveTodos();
  renderTodos();
}

function toggleTodo(index) {
  todos[index].completed =!todos[index].completed;
  saveTodos();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

function saveTodos() {
  localStorage.setItem('nexaTodos', JSON.stringify(todos));
}

function renderTodos() {
  const list = document.getElementById('todoList');
  if(todos.length === 0) {
    list.innerHTML = '<p style="color:#666; text-align:center">No tasks yet</p>';
  } else {
    list.innerHTML = todos.map((todo, i) => `
      <div class="todo-item ${todo.completed? 'completed' : ''}">
        <p class="todo-text" onclick="toggleTodo(${i})">${todo.text}</p>
        <button class="btn-delete" onclick="deleteTodo(${i})">X</button>
      </div>
    `).join('');
  }
  document.getElementById('stats').innerText = `${todos.filter(t=>!t.completed).length} tasks remaining`;
}

renderTodos();