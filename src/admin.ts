import { AuthService } from './services/AuthService.js';
import { StorageService } from './services/StorageService.js';
import { ValidationService } from './utils/validation.js';
import { Lugar } from './models/Lugar.js';
import { formatTags, parseTags, formatImagenes, parseImagenes } from './utils/helpers.js';

// Verificar autenticación
AuthService.requireAuth().catch(() => {
  // Si falla la verificación, ya se redirige en requireAuth
});

let lugares: Lugar[] = [];
let lugarEditando: Lugar | null = null;

document.addEventListener('DOMContentLoaded', () => {
  cargarLugares();
  setupEventListeners();
});

function setupEventListeners() {
  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn?.addEventListener('click', () => {
    AuthService.logout();
    window.location.href = 'index.html';
  });

  // Filtros
  const filterCiudad = document.getElementById('filterCiudad') as HTMLSelectElement;
  const filterCategoria = document.getElementById('filterCategoria') as HTMLSelectElement;
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;

  filterCiudad?.addEventListener('change', aplicarFiltros);
  filterCategoria?.addEventListener('change', aplicarFiltros);
  searchInput?.addEventListener('input', aplicarFiltros);

  // Modal
  const closeModal = document.getElementById('closeModal');
  const cancelEdit = document.getElementById('cancelEdit');
  const editModal = document.getElementById('editModal');

  closeModal?.addEventListener('click', cerrarModal);
  cancelEdit?.addEventListener('click', cerrarModal);
  editModal?.addEventListener('click', (e) => {
    if (e.target === editModal) {
      cerrarModal();
    }
  });

  // Formulario de edición
  const editForm = document.getElementById('editForm') as HTMLFormElement;
  editForm?.addEventListener('submit', handleEditSubmit);
}

async function cargarLugares() {
  lugares = await StorageService.getLugares();
  actualizarFiltroCiudades();
  renderizarLugares(lugares);
}

function actualizarFiltroCiudades() {
  const filterCiudad = document.getElementById('filterCiudad') as HTMLSelectElement;
  if (!filterCiudad) return;

  const ciudades = [...new Set(lugares.map(l => l.ciudad))].sort();
  filterCiudad.innerHTML = '<option value="">Todas las ciudades</option>';
  ciudades.forEach(ciudad => {
    const option = document.createElement('option');
    option.value = ciudad;
    option.textContent = ciudad;
    filterCiudad.appendChild(option);
  });
}

function aplicarFiltros() {
  const filterCiudad = document.getElementById('filterCiudad') as HTMLSelectElement;
  const filterCategoria = document.getElementById('filterCategoria') as HTMLSelectElement;
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;

  const ciudad = filterCiudad?.value || '';
  const categoria = filterCategoria?.value || '';
  const busqueda = searchInput?.value.toLowerCase() || '';

  let lugaresFiltrados = lugares;

  if (ciudad) {
    lugaresFiltrados = lugaresFiltrados.filter(l => l.ciudad === ciudad);
  }

  if (categoria) {
    lugaresFiltrados = lugaresFiltrados.filter(l => l.categoria === categoria);
  }

  if (busqueda) {
    lugaresFiltrados = lugaresFiltrados.filter(l =>
      l.nombre.toLowerCase().includes(busqueda) ||
      l.descripcion.toLowerCase().includes(busqueda)
    );
  }

  renderizarLugares(lugaresFiltrados);
}

function renderizarLugares(lugaresParaMostrar: Lugar[]) {
  const container = document.getElementById('lugaresContainer');
  if (!container) return;

  if (lugaresParaMostrar.length === 0) {
    container.innerHTML = '<p class="no-results">No se encontraron lugares</p>';
    return;
  }

  container.innerHTML = lugaresParaMostrar.map(lugar => `
    <div class="lugar-card" data-id="${lugar.id}">
      <div class="lugar-header">
        <div class="lugar-info">
          <h3>${escapeHtml(lugar.nombre)}</h3>
          <div class="lugar-meta">
            <span class="badge badge-ciudad">${escapeHtml(lugar.ciudad)}</span>
            <span class="badge badge-categoria">${escapeHtml(lugar.categoria)}</span>
          </div>
        </div>
        <button class="btn-expand" data-id="${lugar.id}">▼</button>
      </div>
      <div class="lugar-content" id="content-${lugar.id}" style="display: none;">
        <div class="lugar-imagenes">
          ${lugar.imagenes_url.length > 0 ? `
            <img src="${lugar.imagenes_url[0]}" alt="${escapeHtml(lugar.nombre)}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'300\'%3E%3Crect fill=\'%23ddd\' width=\'400\' height=\'300\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\'%3EImagen no disponible%3C/text%3E%3C/svg%3E'">
          ` : ''}
        </div>
        <p class="lugar-descripcion">${escapeHtml(lugar.descripcion)}</p>
        <div class="lugar-tags">
          <strong>Tags:</strong> ${lugar.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
        ${lugar.pagina_web ? `<p><strong>Página Web:</strong> <a href="${lugar.pagina_web}" target="_blank">${escapeHtml(lugar.pagina_web)}</a></p>` : ''}
        <div class="lugar-actions">
          <button class="btn btn-primary btn-edit" data-id="${lugar.id}">Editar</button>
          <button class="btn btn-danger btn-delete" data-id="${lugar.id}">Eliminar</button>
        </div>
      </div>
    </div>
  `).join('');

  // Event listeners para expandir/colapsar
  document.querySelectorAll('.btn-expand').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).getAttribute('data-id');
      if (id) {
        toggleLugar(id);
      }
    });
  });

  // Event listeners para editar
  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).getAttribute('data-id');
      if (id) {
        abrirModalEdicion(id);
      }
    });
  });

  // Event listeners para eliminar
  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).getAttribute('data-id');
      if (id) {
        eliminarLugar(id);
      }
    });
  });
}

function toggleLugar(id: string) {
  const content = document.getElementById(`content-${id}`);
  const btn = document.querySelector(`.btn-expand[data-id="${id}"]`);
  
  if (content && btn) {
    const isVisible = content.style.display !== 'none';
    content.style.display = isVisible ? 'none' : 'block';
    btn.textContent = isVisible ? '▼' : '▲';
  }
}

async function abrirModalEdicion(id: string) {
  const lugar = await StorageService.getLugarById(id);
  if (!lugar) return;

  lugarEditando = lugar;
  const modal = document.getElementById('editModal');
  if (!modal) return;

  // Llenar formulario
  (document.getElementById('editId') as HTMLInputElement).value = lugar.id;
  (document.getElementById('editCiudad') as HTMLInputElement).value = lugar.ciudad;
  (document.getElementById('editCategoria') as HTMLSelectElement).value = lugar.categoria;
  (document.getElementById('editNombre') as HTMLInputElement).value = lugar.nombre;
  (document.getElementById('editDescripcion') as HTMLTextAreaElement).value = lugar.descripcion;
  (document.getElementById('editUbicacion') as HTMLInputElement).value = lugar.ubicacion || '';
  (document.getElementById('editTags') as HTMLInputElement).value = formatTags(lugar.tags);
  (document.getElementById('editImagenes') as HTMLTextAreaElement).value = formatImagenes(lugar.imagenes_url);
  (document.getElementById('editPaginaWeb') as HTMLInputElement).value = lugar.pagina_web || '';

  const editErrors = document.getElementById('editErrors');
  if (editErrors) {
    editErrors.style.display = 'none';
    editErrors.textContent = '';
  }

  modal.style.display = 'flex';
}

function cerrarModal() {
  const modal = document.getElementById('editModal');
  if (modal) {
    modal.style.display = 'none';
  }
  lugarEditando = null;
}

async function handleEditSubmit(e: Event) {
  e.preventDefault();
  
  const editErrors = document.getElementById('editErrors');
  if (!lugarEditando || !editErrors) return;

  const lugarActualizado: Partial<Lugar> = {
    ciudad: (document.getElementById('editCiudad') as HTMLInputElement).value.trim(),
    categoria: (document.getElementById('editCategoria') as HTMLSelectElement).value,
    nombre: (document.getElementById('editNombre') as HTMLInputElement).value.trim(),
    descripcion: (document.getElementById('editDescripcion') as HTMLTextAreaElement).value.trim(),
    ubicacion: (document.getElementById('editUbicacion') as HTMLInputElement).value.trim() || undefined,
    tags: parseTags((document.getElementById('editTags') as HTMLInputElement).value),
    imagenes_url: parseImagenes((document.getElementById('editImagenes') as HTMLTextAreaElement).value),
    pagina_web: (document.getElementById('editPaginaWeb') as HTMLInputElement).value.trim() || undefined
  };

  const validation = ValidationService.validateLugar(lugarActualizado as any);
  
  if (!validation.isValid) {
    editErrors.textContent = validation.errors.join(', ');
    editErrors.style.display = 'block';
    return;
  }

  try {
    const success = await StorageService.updateLugar(lugarEditando.id, lugarActualizado);
    if (success) {
      await cargarLugares();
      cerrarModal();
    } else {
      editErrors.textContent = 'Error al actualizar el lugar';
      editErrors.style.display = 'block';
    }
  } catch (error) {
    editErrors.textContent = 'Error al actualizar el lugar: ' + (error as Error).message;
    editErrors.style.display = 'block';
  }
}

async function eliminarLugar(id: string) {
  if (confirm('¿Está seguro de que desea eliminar este lugar?')) {
    try {
      const success = await StorageService.deleteLugar(id);
      if (success) {
        await cargarLugares();
      } else {
        alert('Error al eliminar el lugar');
      }
    } catch (error) {
      alert('Error al eliminar el lugar: ' + (error as Error).message);
    }
  }
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

