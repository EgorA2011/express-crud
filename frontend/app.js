const baseUrl = 'http://localhost:3000';

const list = document.getElementById('list');
const addBtn = document.getElementById('add');

// Завантажуємо всі продукти
async function load() {
  try {
    const res = await fetch(`${baseUrl}/api/products`);
    const data = await res.json();

    list.innerHTML = '';

    data.forEach(p => {
      const li = document.createElement('li');
      li.textContent = `${p.name} — $${p.price} `;

      // Кнопка Delete
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => del(p.id));
      li.appendChild(delBtn);

      // Кнопка Edit
      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => edit(p));
      li.appendChild(editBtn);

      list.appendChild(li);
    });
  } catch (err) {
    console.error(err);
    alert('Cannot load products. Is the server running?');
  }
}

// Додаємо продукт
async function add() {
  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);

  if (!name || isNaN(price)) {
    alert('Please enter valid name and price');
    return;
  }

  await fetch(`${baseUrl}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });

  document.getElementById('name').value = '';
  document.getElementById('price').value = '';
  load();
}

// Видалення продукту
async function del(id) {
  await fetch(`${baseUrl}/api/products/${id}`, { method: 'DELETE' });
  load();
}

// Редагування продукту
async function edit(product) {
  const name = prompt('Name:', product.name);
  const price = parseFloat(prompt('Price:', product.price));

  if (!name || isNaN(price)) {
    alert('Invalid input');
    return;
  }

  await fetch(`${baseUrl}/api/products/${product.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });

  load();
}

// Прив’язуємо кнопку Add
addBtn.addEventListener('click', add);

// Завантаження списку продуктів при старті
load();
