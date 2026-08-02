const PRICE = 1000;
const PAYSTACK_PUBLIC_KEY = "pk_live_3f2858c04676d6049985c59e2cc9a3db67420f2d";
let hasPaid = false;
let resultData = {};

function payAndGenerate(){
  let selling = parseFloat(document.getElementById('selling').value) || 0;
  let cost = parseFloat(document.getElementById('cost').value) || 0;
  let qty = parseFloat(document.getElementById('qty').value) || 0;
  let expenses = parseFloat(document.getElementById('expenses').value) || 0;
  
  if(!selling || !cost || !qty){ alert("Please fill Selling Price, Cost Price and Quantity"); return; }
  
  let handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email: 'customer@nexatoolkit.com',
    amount: PRICE * 100,
    currency: "NGN",
    ref: 'nexa_profit_' + Date.now(),
    callback: function(response){
      hasPaid = true;
      document.getElementById('paywallNote').style.display = 'none';
      calculate(selling, cost, qty, expenses);
    },
    onClose: function(){ alert('Payment cancelled'); }
  });
  handler.openIframe();
}

function calculate(selling, cost, qty, expenses){
  let revenue = selling * qty;
  let cogs = cost * qty;
  let totalExpenses = cogs + expenses;
  let netProfit = revenue - totalExpenses;
  let margin = revenue > 0 ? ((netProfit / revenue) * 100).toFixed(2) : 0;
  
  resultData = {revenue, cogs, expenses, totalExpenses, netProfit, margin};
  
  document.getElementById('revenue').innerText = revenue.toLocaleString();
  document.getElementById('cogs').innerText = cogs.toLocaleString();
  document.getElementById('totalExpenses').innerText = totalExpenses.toLocaleString();
  document.getElementById('netProfit').innerText = netProfit.toLocaleString();
  document.getElementById('margin').innerText = margin;
  
  let insightDiv = document.getElementById('insight');
  if(netProfit < 0){
    insightDiv.className = 'insight red';
    insightDiv.innerText = '🔴 You’re operating at a loss. Review your pricing and expenses.';
  } else if(margin < 20){
    insightDiv.className = 'insight yellow';
    insightDiv.innerText = '🟡 Your margin is moderate. Consider reducing costs or increasing your selling price.';
  } else {
    insightDiv.className = 'insight green';
    insightDiv.innerText = '🟢 Excellent! Your profit margin is healthy.';
  }
  
  document.getElementById('result').style.display = 'block';
}

function copyResult(){
  if(!hasPaid) return alert("Pay ₦1,000 first");
  let text = `NEXA Profit Calculator\nRevenue: ₦${resultData.revenue.toLocaleString()}\nCost of Goods: ₦${resultData.cogs.toLocaleString()}\nTotal Expenses: ₦${resultData.totalExpenses.toLocaleString()}\nNet Profit: ₦${resultData.netProfit.toLocaleString()}\nProfit Margin: ${resultData.margin}%`;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}

function downloadResult(){
  if(!hasPaid) return alert("Pay ₦1,000 first");
  const element = document.getElementById('result');
  html2pdf().from(element).save('NEXA-Profit-Report.pdf');
}

function shareWhatsApp(){
  let url = window.location.href;
  window.open(`https://wa.me/?text=Check this Profit Calculator by NEXA DIGITALS: ${url}`);
}