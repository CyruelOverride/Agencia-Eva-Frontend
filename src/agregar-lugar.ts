import { AuthService } from './services/AuthService.js';
import { StorageService } from './services/StorageService.js';
import { ValidationService } from './utils/validation.js';
import { Lugar } from './models/Lugar.js';
import { generateId, parseTags, parseImagenes } from './utils/helpers.js';

// Verificar autenticación
AuthService.requireAuth();

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addForm') as HTMLFormElement;
  const formErrors = document.getElementById('formErrors') as HTMLDivElement;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const lugar: Partial<Lugar> = {
      ciudad: (document.getElementById('ciudad') as HTMLInputElement).value.trim(),
      categoria: (document.getElementById('categoria') as HTMLSelectElement).value,
      nombre: (document.getElementById('nombre') as HTMLInputElement).value.trim(),
      descripcion: (document.getElementById('descripcion') as HTMLTextAreaElement).value.trim(),
      ubicacion: (document.getElementById('ubicacion') as HTMLInputElement).value.trim() || undefined,
      tags: parseTags((document.getElementById('tags') as HTMLInputElement).value),
      imagenes_url: parseImagenes((document.getElementById('imagenes') as HTMLTextAreaElement).value),
      pagina_web: (document.getElementById('paginaWeb') as HTMLInputElement).value.trim() || undefined
    };

    // Validar
    const validation = ValidationService.validateLugar(lugar as any);
    
    if (!validation.isValid) {
      formErrors.textContent = validation.errors.join(', ');
      formErrors.style.display = 'block';
      return;
    }

    // Generar ID
    const prefix = lugar.categoria?.substring(0, 4) || 'lugar';
    const { id, ...lugarSinId } = lugar as Lugar;
    const nuevoLugar: Lugar = {
      ...lugarSinId,
      id: generateId(prefix),
    };

    // Guardar
    try {
      await StorageService.addLugar(nuevoLugar);
      // Redirigir a admin
      window.location.href = 'admin.html';
    } catch (error) {
      formErrors.textContent = 'Error al guardar el lugar: ' + (error as Error).message;
      formErrors.style.display = 'block';
    }
  });
});
