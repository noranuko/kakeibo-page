const form = document.querySelector('form');
const tbody = document.querySelector('tbody');
const totalOutput = document.querySelector('output');
const entries = [];
let loadSucceeded = true;

// localStorageの読み込み
try {
    const savedEntriesJson = localStorage.getItem('key');

    if (savedEntriesJson) {
        const savedEntries = JSON.parse(savedEntriesJson);
        entries.push(...savedEntries);
    }
} catch {
    loadSucceeded = false;
    alert('読み込みに失敗しました');
}

// レンダリング
renderEntries();

// localStorageに登録（送信ボタン）
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const dateInput = document.getElementById('date');
    const itemInput = document.getElementById('item');
    const itemValue = itemInput.value.trim();
    const typeInput = document.getElementById('type');
    const amountInput = document.getElementById('amount');
    const amountValue = Number(amountInput.value);

    if (itemValue.length === 0) {
        alert('品目を入力してください');
        return;
    }

    const entry = {
        "date": dateInput.value,
        "item": itemValue,
        "type": typeInput.value,
        "amount": amountValue,
    }

    if (!loadSucceeded) {
        alert('読み込みに失敗しました');
        return;
    }

    entries.push(entry);
    const entriesJson = JSON.stringify(entries);

    try {
        localStorage.setItem('key', entriesJson);
    } catch {
        entries.pop();
        alert('登録に失敗しました');
        return;
    }

    renderEntries();
    form.reset();
});

// 画面レンダリング
function renderEntries() {
    let totalAmount = 0;
    tbody.textContent = '';

    if (entries.length) {
        entries.forEach((entry) => {
            const row = document.createElement('tr');
            const dateCell = document.createElement('td');
            dateCell.textContent = entry.date;

            const itemCell = document.createElement('td');
            itemCell.textContent = entry.item;

            const amountCell = document.createElement('td');
            amountCell.textContent = entry.amount + '円';

            const typeCell = document.createElement('td');
            if (entry.type === 'expense') {
                typeCell.textContent = '支出';
                totalAmount -= entry.amount;
            } else if (entry.type === 'income') {
                typeCell.textContent = '収入';
                totalAmount += entry.amount;
            }

            row.appendChild(dateCell);
            row.appendChild(itemCell);
            row.appendChild(typeCell);
            row.appendChild(amountCell);
            tbody.appendChild(row);
        });
    }

    totalOutput.textContent = totalAmount + '円';
}