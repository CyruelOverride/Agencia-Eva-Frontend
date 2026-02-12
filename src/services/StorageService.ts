import { Lugar } from '../models/Lugar';
import { AuthService } from './AuthService.js';

// Para el frontend, la URL de la API debe ser relativa o configurada en tiempo de ejecución
// En desarrollo, usar localhost:3000, en producción usar la URL del servidor
const getApiBaseUrl = (): string => {
  // Si estamos en el navegador, intentar obtener de window o usar default
  if (typeof window !== 'undefined') {
    // Prioridad 1: Variable global configurada en el HTML
    const apiUrl = (window as any).API_BASE_URL;
    if (apiUrl) return apiUrl;
    
    // Prioridad 2: Detectar si estamos en producción (hostname no es localhost)
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return 'https://agencia-eva-backend.onrender.com';
    }
  }
  // Default para desarrollo local
  return 'http://localhost:3000';
};

const API_BASE_URL = getApiBaseUrl();

export class StorageService {
  /**
   * Obtiene todos los lugares desde la API
   */
  static async getLugares(): Promise<Lugar[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/lugares`, {
        headers: AuthService.getAuthHeaders()
      });
      if (!response.ok) {
        if (response.status === 401) {
          // No autenticado, redirigir al login
          window.location.href = 'index.html';
          return [];
        }
        throw new Error('Error al obtener lugares');
      }
      return await response.json();
    } catch (error) {
      console.error('Error en getLugares:', error);
      // Fallback a localStorage si la API no está disponible
      return this.getLugaresFromLocalStorage();
    }
  }

  /**
   * Obtiene un lugar por ID desde la API
   */
  static async getLugarById(id: string): Promise<Lugar | undefined> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/lugares/${id}`, {
        headers: AuthService.getAuthHeaders()
      });
      if (!response.ok) {
        if (response.status === 404) {
          return undefined;
        }
        if (response.status === 401) {
          window.location.href = 'index.html';
          return undefined;
        }
        throw new Error('Error al obtener lugar');
      }
      return await response.json();
    } catch (error) {
      console.error('Error en getLugarById:', error);
      // Fallback a localStorage
      const lugares = this.getLugaresFromLocalStorage();
      return lugares.find(l => l.id === id);
    }
  }

  /**
   * Agrega un nuevo lugar a través de la API
   */
  static async addLugar(lugar: Lugar): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/lugares`, {
        method: 'POST',
        headers: AuthService.getAuthHeaders(),
        body: JSON.stringify(lugar),
      });
      if (!response.ok) {
        if (response.status === 401) {
          window.location.href = 'index.html';
          throw new Error('No autenticado');
        }
        throw new Error('Error al crear lugar');
      }
    } catch (error) {
      console.error('Error en addLugar:', error);
      // Fallback a localStorage
      this.addLugarToLocalStorage(lugar);
      throw error;
    }
  }

  /**
   * Actualiza un lugar existente a través de la API
   */
  static async updateLugar(id: string, lugarActualizado: Partial<Lugar>): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/lugares/${id}`, {
        method: 'PUT',
        headers: AuthService.getAuthHeaders(),
        body: JSON.stringify(lugarActualizado),
      });
      if (!response.ok) {
        if (response.status === 404) {
          return false;
        }
        if (response.status === 401) {
          window.location.href = 'index.html';
          return false;
        }
        throw new Error('Error al actualizar lugar');
      }
      return true;
    } catch (error) {
      console.error('Error en updateLugar:', error);
      // Fallback a localStorage
      return this.updateLugarInLocalStorage(id, lugarActualizado);
    }
  }

  /**
   * Elimina un lugar a través de la API
   */
  static async deleteLugar(id: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/lugares/${id}`, {
        method: 'DELETE',
        headers: AuthService.getAuthHeaders()
      });
      if (!response.ok) {
        if (response.status === 404) {
          return false;
        }
        if (response.status === 401) {
          window.location.href = 'index.html';
          return false;
        }
        throw new Error('Error al eliminar lugar');
      }
      return true;
    } catch (error) {
      console.error('Error en deleteLugar:', error);
      // Fallback a localStorage
      return this.deleteLugarFromLocalStorage(id);
    }
  }

  // ============================================================
  // MÉTODOS DE FALLBACK A LOCALSTORAGE
  // ============================================================

  private static STORAGE_KEY = 'lugares_data';

  private static getLugaresFromLocalStorage(): Lugar[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) {
      return [];
    }
    return JSON.parse(data);
  }

  private static saveLugaresToLocalStorage(lugares: Lugar[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(lugares));
  }

  private static addLugarToLocalStorage(lugar: Lugar): void {
    const lugares = this.getLugaresFromLocalStorage();
    lugares.push(lugar);
    this.saveLugaresToLocalStorage(lugares);
  }

  private static updateLugarInLocalStorage(id: string, lugarActualizado: Partial<Lugar>): boolean {
    const lugares = this.getLugaresFromLocalStorage();
    const index = lugares.findIndex(l => l.id === id);
    if (index === -1) return false;
    
    lugares[index] = { ...lugares[index], ...lugarActualizado };
    this.saveLugaresToLocalStorage(lugares);
    return true;
  }

  private static deleteLugarFromLocalStorage(id: string): boolean {
    const lugares = this.getLugaresFromLocalStorage();
    const filtered = lugares.filter(l => l.id !== id);
    if (filtered.length === lugares.length) return false;
    
    this.saveLugaresToLocalStorage(filtered);
    return true;
  }
}

