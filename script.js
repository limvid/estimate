function calculate() {
  const qtys = document.querySelectorAll('.qty');
  const prices = document.querySelectorAll('.price');
  const amounts = document.querySelectorAll('.amount');

  let subtotal = 0;

  qtys.forEach((qtyInput, index) => {
    const qty = parseFloat(qtyInput.value) || 0;
    const price = parseFloat(prices[index].value) || 0;
    const amount = qty * price;

    amounts[index].innerText = amount.toLocaleString();
    subtotal += amount;
  });

  const vat = Math.floor(subtotal * 0.1);
  const grandTotal = subtotal + vat;

  document.getElementById('subtotal').innerText = subtotal.toLocaleString();
  document.getElementById('vat').innerText = vat.toLocaleString();
  document.getElementById('grandTotal').innerText = grandTotal.toLocaleString();
}

// 페이지 로드 시 초기 계산 실행
window.onload = calculate;