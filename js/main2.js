const apiiURL = 'http://localhost:3333/pacientes';
const table = document.getElementById('tabla-pacientes');
const model = document.getElementById('model');
const tituloModel = document.getElementById('model-titulo');


let mode = 'crear';
let pacienteEditando = null;


 async function cargarPacientes() {
    table.innerHTML = '';
    const res = await fetch(apiiURL);
    const pacientes = await res.json();

    pacientes.forEach(paciente => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${paciente.idpaciente}</td>
        <td>${paciente.nombres}</td>
        <td>${paciente.documento}</td>
        <td>${paciente.telefono}</td>
        <td>${paciente.correo}</td>
        <td>${paciente.direccion}</td>
        <td>
          <button class="btn-editar" onclick="abrirModelEditar(${paciente.idpaciente})">✏️</button>
          <button class="btn-eliminar" onclick="eliminarPaciente(${paciente.idpaciente})">🗑️</button>
        </td>
      `;
      table.appendChild(fila);
    });
  }

  function abrirModelCrear() {
    mode = 'crear';
    pacienteEditando = null;
    tituloModel.textContent = 'Crear Paciente';
    limpiarFormularioPacientes(); 
    model.style.display = 'flex';
  }

 
  async function abrirModelEditar(id) {
    mode = 'editar';
    const res = await fetch(`${apiiURL}/${id}`);
    const paciente = await res.json();
    pacienteEditando = id;

    tituloModel.textContent = 'Editar Paciente';
    document.getElementById('documentoPaciente').value = paciente.documento;
    document.getElementById('nombrePaciente').value = paciente.nombres;
    document.getElementById('telefonoPaciente').value = paciente.telefono;
    document.getElementById('correoPaciente').value = paciente.correo;
    document.getElementById('direccionPaciente').value = paciente.direccion;

    model.style.display = 'flex';
  }

  function cerrarModel() {
    model.style.display = 'none';
  }

  function limpiarFormularioPacientes () {
    document.getElementById('documentoPaciente').value = '';
    document.getElementById('nombrePaciente').value = '';
    document.getElementById('telefonoPaciente').value = '';
    document.getElementById('correoPaciente').value = '';
    document.getElementById('direccionPaciente').value = '';
  }

async function guardarPaciente() {
  const documento = document.getElementById('documentoPaciente').value;
  const nombre = document.getElementById('nombrePaciente').value;
  const telefono = document.getElementById('telefonoPaciente').value;
  const correo = document.getElementById('correoPaciente').value;
  const direccion = document.getElementById('direccionPaciente').value;

  const datos = {
    t1: documento,
    t2: nombre,
    t3: telefono,
    t4: correo,
    t5: direccion
  };

  if (mode === 'crear') {
    await fetch(apiiURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
  } else if (mode === 'editar') {
    await fetch(`${apiiURL}/${pacienteEditando}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)  // <== USAMOS MISMA ESTRUCTURA
    });
  }

  cerrarModel();
  cargarPacientes();
}

  async function eliminarPaciente(id) {
    const confirmar = confirm('¿Estás seguro de que deseas eliminar este paciente?');
    if (!confirmar) return;

    await fetch(`${apiiURL}/${id}`, {
      method: 'DELETE'
    });

    cargarPacientes();
  }

  // Inicializa
  cargarPacientes();