document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const area = document.getElementById('area').value;
    const fee = area * 15; // نرخ هر متر مربع
    
    const resultBox = document.getElementById('result');
    resultBox.style.display = 'block';
    resultBox.innerHTML = `Estimated Fee: <strong style="color: #d4af37;">${fee} USDT (TRC20)</strong>`;
});
