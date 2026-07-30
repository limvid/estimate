function calculate() {
  const qtyInputs = document.querySelectorAll('.qty');
  let subtotal = 0;

  qtyInputs.forEach(input => {
    const qty = parseFloat(input.value) || 0;
    const price = parseFloat(input.dataset.price) || 0;
    const isFree = input.dataset.free === 'true';
    
    const row = input.closest('tr');
    const amountCell = row.querySelector('.amount-cell');

    if (qty > 0) {
      if (isFree) {
        amountCell.innerText = '무료';
        amountCell.classList.add('free-text');
      } else {
        const lineTotal = qty * price;
        amountCell.innerText = lineTotal.toLocaleString();
        amountCell.classList.remove('free-text');
        subtotal += lineTotal;
      }
    } else {
      amountCell.innerText = isFree ? '무료' : '0';
      if (!isFree) amountCell.classList.remove('free-text');
    }
  });

  // 부가세 10% 및 합계 계산
  const vat = Math.floor(subtotal * 0.1);
  const grandTotal = subtotal + vat;

  // 화면 출력
  document.getElementById('subtotalVal').innerText = subtotal.toLocaleString();
  document.getElementById('totalVatVal').innerText = grandTotal.toLocaleString();
  document.getElementById('bannerAmount').innerText = grandTotal.toLocaleString();
}

window.onload = function() {
  calculate();
};