export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class ValidationService {
  static validateLugar(lugar: {
    ciudad: string;
    categoria: string;
    nombre: string;
    descripcion: string;
    tags: string[];
    imagenes_url: string[];
    pagina_web?: string;
  }): ValidationResult {
    const errors: string[] = [];

    if (!lugar.ciudad || lugar.ciudad.trim().length === 0) {
      errors.push('La ciudad es requerida');
    }

    if (!lugar.categoria || lugar.categoria.trim().length === 0) {
      errors.push('La categoría es requerida');
    }

    if (!lugar.nombre || lugar.nombre.trim().length === 0) {
      errors.push('El nombre es requerido');
    }

    if (!lugar.descripcion || lugar.descripcion.trim().length === 0) {
      errors.push('La descripción es requerida');
    }

    if (lugar.descripcion && lugar.descripcion.trim().length < 10) {
      errors.push('La descripción debe tener al menos 10 caracteres');
    }

    if (!Array.isArray(lugar.tags) || lugar.tags.length === 0) {
      errors.push('Debe tener al menos un tag');
    }

    if (!Array.isArray(lugar.imagenes_url) || lugar.imagenes_url.length === 0) {
      errors.push('Debe tener al menos una imagen');
    }

    // Validar URLs de imágenes
    lugar.imagenes_url.forEach((url, index) => {
      if (!this.isValidUrl(url)) {
        errors.push(`La URL de imagen ${index + 1} no es válida`);
      }
    });

    // Validar página web si está presente
    if (lugar.pagina_web && lugar.pagina_web.trim().length > 0) {
      if (lugar.pagina_web !== 'no cuenta con sitio web actualmente' && !this.isValidUrl(lugar.pagina_web)) {
        errors.push('La URL de la página web no es válida');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private static isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

