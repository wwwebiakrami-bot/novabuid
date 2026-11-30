document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const area = document.getElementById('area').value;
    const price = area * 5; // مثال: ۵ دلار برای هر متر
    document.getElementById('result').innerHTML = `<h3>Estimated Fee: ${price} USDT</h3>`;
});
