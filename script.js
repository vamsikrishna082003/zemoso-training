let tableOrders = {};

fetch('data.json')
  .then(response => response.json())
  .then(data => {
    displayTables(data.tables);
    displayMenu(data.menu);

    const tableSearchInput = document.querySelector('.table-search');
    const menuSearchInput = document.querySelector('.menu-search');
    const clearTableBtn = document.querySelector('.clear-table-search');
    const clearMenuBtn = document.querySelector('.clear-menu-search');

    tableSearchInput.addEventListener('input', () => {
      filterTables(data.tables, tableSearchInput.value);
      clearTableBtn.style.display = tableSearchInput.value ? 'inline' : 'none';
    });

    menuSearchInput.addEventListener('input', () => {
      filterMenu(data.menu, menuSearchInput.value);
      clearMenuBtn.style.display = menuSearchInput.value ? 'inline' : 'none';
    });

    clearTableBtn.addEventListener('click', () => {
      tableSearchInput.value = '';
      filterTables(data.tables, '');
      clearTableBtn.style.display = 'none';
    });

    clearMenuBtn.addEventListener('click', () => {
      menuSearchInput.value = '';
      filterMenu(data.menu, '');
      clearMenuBtn.style.display = 'none';
    });
  });

  function displayTables(tables) {
    const section = document.querySelector('.tables-section');
    section.querySelectorAll('.table-card').forEach(card => card.remove());
  
    tables.forEach(table => {
      const div = document.createElement('div');
      div.className = 'table-card';
      div.id = `table-${table.id}`;
      div.innerHTML = `
        <h3>${table.name}:</h3>
        <h5>
          <p id="table${table.id}price">Rs.0</p>
          <p id="table${table.id}totalitems">Total items: 0</p>
        </h5>
      `;
  
      div.addEventListener('dragover', e => e.preventDefault());
  
      div.addEventListener('drop', e => {
        e.preventDefault();
        const item = JSON.parse(e.dataTransfer.getData("text/plain"));
        const tableId = table.id;
        if (!tableOrders[tableId]) tableOrders[tableId] = {};
        if (tableOrders[tableId][item.id]) {
          tableOrders[tableId][item.id].quantity += 1;
        } else {
          tableOrders[tableId][item.id] = {
            name: item.name,
            price: item.price,
            quantity: 1
          };
        }
        updateTableDisplay(tableId);
      });
  
      div.addEventListener('click', () => openModal(table.id, table.name));
  
      section.appendChild(div);
  
      updateTableDisplay(table.id);
    });
  }
  

function displayMenu(menu) {
  const section = document.querySelector('.menu-section');
  section.querySelectorAll('.menu-card').forEach(card => card.remove());

  menu.forEach(item => {
    const div = document.createElement('div');
    div.className = 'menu-card';
    div.draggable = true;
    div.innerHTML = `<h3>${item.name}</h3><p>Rs.${item.price}</p>`;

    div.addEventListener('dragstart', e => {
      e.dataTransfer.setData("text/plain", JSON.stringify(item));
    });

    section.appendChild(div);
  });
}

function filterTables(tables, query) {
  const filtered = tables.filter(t => t.name.toLowerCase().includes(query.toLowerCase()));
  displayTables(filtered);
}

function filterMenu(menu, query) {
  const lowerQuery = query.toLowerCase();
  const filtered = menu.filter(m =>
    m.name.toLowerCase().includes(lowerQuery) ||
    m.course.toLowerCase().includes(lowerQuery)
  );
  displayMenu(filtered);
}


function updateTableDisplay(tableId) {
  const priceEl = document.getElementById(`table${tableId}price`);
  const itemsEl = document.getElementById(`table${tableId}totalitems`);
  const orders = tableOrders[tableId] || {};
  let total = 0;
  let itemCount = 0;
  for (const id in orders) {
    total += orders[id].price * orders[id].quantity;
    itemCount += orders[id].quantity;
  }
  priceEl.textContent = `Rs.${total}`;
  itemsEl.textContent = `Total items: ${itemCount}`;
}

function openModal(tableId, tableName) {
  const modal = document.getElementById("order-modal");
  const modalTitle = document.getElementById("modal-title");
  const tbody = document.getElementById("order-items-body");
  const totalPriceEl = document.getElementById("total-price");
  modalTitle.textContent = `${tableName} - Order Details`;
  tbody.innerHTML = '';
  let total = 0;

  const orders = tableOrders[tableId] || {};
  for (const [id, item] of Object.entries(orders)) {
    const row = document.createElement('tr');

    const nameTd = document.createElement('td');
    nameTd.textContent = item.name;

    const priceTd = document.createElement('td');
    priceTd.textContent = item.price;

    const qtyTd = document.createElement('td');
    const input = document.createElement('input');
    input.type = 'number';
    input.min = 1;
    input.value = item.quantity;
    input.addEventListener('change', e => {
      let val = parseInt(e.target.value);
      if (val < 1) val = 1;
      item.quantity = val;
      updateTableDisplay(tableId);
      openModal(tableId, tableName);
    });
    qtyTd.appendChild(input);

    const deleteTd = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.addEventListener('click', () => {
      delete orders[id];
      updateTableDisplay(tableId);
      openModal(tableId, tableName);
    });
    deleteTd.appendChild(delBtn);

    total += item.price * item.quantity;

    row.appendChild(nameTd);
    row.appendChild(priceTd);
    row.appendChild(qtyTd);
    row.appendChild(deleteTd);

    tbody.appendChild(row);
  }

  totalPriceEl.textContent = `Total: Rs.${total}`;
  modal.style.display = "block";

  document.querySelector('.close-btn').onclick = () => modal.style.display = "none";
  window.onclick = e => { if (e.target === modal) modal.style.display = "none"; }

  document.getElementById('generate-bill').onclick = () => {
    const orders=tableOrders[tableId]||{};
    let total=0;

    for(const item of Object.values(orders)){
      total +=item.price*item.quantity;
    }
    alert(`Generating Bill for ${tableName}.\nTotal amount:${total}`);
    delete tableOrders[tableId];
    updateTableDisplay(tableId);
    modal.style.display = "none";
  };
}
