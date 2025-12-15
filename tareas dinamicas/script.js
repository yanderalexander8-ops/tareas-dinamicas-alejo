const taskInput = document.getElementById('taskInput');
const statusSelect = document.getElementById('statusSelect');
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');

addBtn.addEventListener('click', addTask);


const tareasIniciales = [
  { texto: 'Estudiar JS', estado: 'pendiente' },
  { texto: 'Estudiar DOM', estado: 'proceso' },
  { texto: 'Dar clase a la 651', estado: 'finalizado' }
];


window.onload = () => {
  tareasIniciales.forEach(t => crearTarea(t.texto, t.estado));
};

function addTask() {
  const text = taskInput.value;
  const status = statusSelect.value;

  if (text === '') return;

  crearTarea(text, status);
  taskInput.value = '';
}

function crearTarea(text, status) {
  const task = document.createElement('div');
  task.classList.add('task', status);

  task.innerHTML = `
    <div>${text}</div>
    <div class="estado">${status.toUpperCase()}</div>
  `;

  task.addEventListener('click', () => changeStatus(task));
  taskList.appendChild(task);
}

function changeStatus(task) {
  const estado = task.querySelector('.estado');

  if (task.classList.contains('pendiente')) {
    task.classList.replace('pendiente', 'proceso');
    estado.innerText = 'EN PROCESO';
  } else if (task.classList.contains('proceso')) {
    task.classList.replace('proceso', 'finalizado');
    estado.innerText = 'FINALIZADO';
  } else {
    task.classList.replace('finalizado', 'pendiente');
    estado.innerText = 'PENDIENTE';
  }
}