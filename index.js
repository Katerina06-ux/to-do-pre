const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const listElement = document.querySelector('.to-do__list');
const templateElement = document.querySelector('#to-do__item-template');

let items = [
  'Сделать красоту',
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Проверить почту',
  'Выпить кофе'
];

function loadTasks() {
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    return JSON.parse(savedTasks);
  } else {
    return items;
  }
}

function createItem(item) {
  const clone = templateElement.content.cloneNode(true);

  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item;

  deleteButton.addEventListener('click', () => {
    const itemElement = deleteButton.closest('.to-do__item');
    itemElement.remove();
    
    const currentTasks = getTasksFromDOM();
    saveTasks(currentTasks);
  });

  duplicateButton.addEventListener('click', () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    
    listElement.prepend(newItem);
    
    const currentTasks = getTasksFromDOM();
    saveTasks(currentTasks);
  });

  editButton.addEventListener('click', () => {
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('blur', () => {
    textElement.setAttribute('contenteditable', 'false');
    const currentTasks = getTasksFromDOM();
    saveTasks(currentTasks);
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll('.to-do__item-text');
  const tasks = [];
  itemsNamesElements.forEach((el) => {
    tasks.push(el.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

items = loadTasks();

items.forEach((item) => {
  const itemElement = createItem(item);
  listElement.append(itemElement);
});

formElement.addEventListener('submit', (event) => {
  event.preventDefault(); 
  
  const itemText = inputElement.value.trim();
  if (!itemText) return; 

  const newItem = createItem(itemText);
  listElement.prepend(newItem);

  items = getTasksFromDOM();
  saveTasks(items);

  inputElement.value = '';
});