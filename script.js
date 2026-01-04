const tariffs = [
    { name: "Мой онлайн", gb: 30, min: 400, sms: 0, price: 450 },
    { name: "Мой онлайн+", gb: 50, min: 800, sms: 50, price: 650 },
    { name: "Везде онлайн", gb: 60, min: 600, sms: 100, price: 550 },
    { name: "Black", gb: 100, min: 1000, sms: 100, price: 900 },
    { name: "Игровой", gb: 40, min: 700, sms: 0, price: 800 },
    { name: "Премиум", gb: 150, min: 2000, sms: 500, price: 1500 },
    { name: "Социальный", gb: 3, min: 100, sms: 100, price: 150 },
    { name: "Классический", gb: 15, min: 200, sms: 50, price: 300 },
    { name: "Безлимит", gb: 200, min: 500, sms: 0, price: 700 },
    { name: "Старт", gb: 10, min: 150, sms: 20, price: 250 }
];

function renderTariffs() {
    const list = document.getElementById('tariffs-list');
    list.innerHTML = tariffs.map((t, index) => `
        <div class="tariff-card">
            <div>
                <div class="tariff-name">${t.name}</div>
                <div class="tariff-info">
                    <b>${t.gb} ГБ</b> Интернета<br>
                    <b>${t.min} мин</b> на все номера<br>
                    <b>${t.sms} SMS</b> включено
                </div>
            </div>
            <div class="price">${t.price} ₽/мес</div>
            <button onclick="buyTariff(${index})">Подключить</button>
        </div>
    `).join('');
}

function buyTariff(index) {
    const t = tariffs[index];
    let balance = parseInt(document.getElementById('balance').innerText);

    if (balance >= t.price) {
        balance -= t.price;
        document.getElementById('balance').innerText = balance;
        document.getElementById('current-gb').innerText = t.gb;
        document.getElementById('current-min').innerText = t.min;
        document.getElementById('current-sms').innerText = t.sms;
        alert(`Тариф "${t.name}" успешно подключен!`);
    } else {
        alert("Недостаточно средств на балансе!");
    }
}

// Инициализация при загрузке
renderTariffs();