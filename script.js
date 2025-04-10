fetch('data.json')
  .then(response => response.json())
  .then(data => {
    displayTables(data.tables);
    displayMenu(data.menu);

    // Search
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
  const existingCards = section.querySelectorAll('.table-card');
  existingCards.forEach(card => card.remove());

  tables.forEach(table => {
    const div = document.createElement('div');
    div.className = 'table-card';
    div.innerHTML = `<h3 id="table${table.id}">${table.name}:</h3>
                      <h5>
                          <p id="table${table.id}price">Rs.0</p>
                          <p id="table${table.id}totalitems">Total items: 0</p>
                      </h5>`;
    section.appendChild(div);
  });
}

function displayMenu(menu) {
  const section = document.querySelector('.menu-section');
  const existingCards = section.querySelectorAll('.menu-card');
  existingCards.forEach(card => card.remove());

  menu.forEach(item => {
    const div = document.createElement('div');
    div.className = 'menu-card';
    div.innerHTML = `<h3 id="item${item.id}">${item.name}</h3>
                    <p id="item${item.id}price">Rs.${item.price}</p>`;
    section.appendChild(div);
  });
}

function filterTables(tables, query) {
  const filtered = tables.filter(t => t.name.toLowerCase().includes(query.toLowerCase()));
  displayTables(filtered);
}
function filterMenu(menu, query) {
    const lowerQuery = query.toLowerCase();
  
    let filtered;
  
    // Filter by course type
    const validCourses = ["food", "desserts", "appetizers", "beverages"];
    if (validCourses.includes(lowerQuery)) {
      filtered = menu.filter(m => m.course.toLowerCase() === lowerQuery);
    } else {
      // Filter by item name
      filtered = menu.filter(m => m.name.toLowerCase().includes(lowerQuery));
    }
  
    displayMenu(filtered);
  }
  