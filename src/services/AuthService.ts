const AUTH_KEY = 'auth_token';
const API_BASE_URL = (() => {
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
})();

export interface LoginResponse {
  success: boolean;
  token?: string;
  administrador?: {
    id: string;
    email: string;
    nombre?: string;
  };
  error?: string;
}

export class AuthService {
  /**
   * Realiza el login contra el backend
   */
  static async login(email: string, password: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data: LoginResponse = await response.json();

      if (data.success && data.token) {
        localStorage.setItem(AUTH_KEY, data.token);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error en login:', error);
      return false;
    }
  }

  /**
   * Cierra la sesión
   */
  static logout(): void {
    localStorage.removeItem(AUTH_KEY);
  }

  /**
   * Obtiene el token almacenado
   */
  static getToken(): string | null {
    return localStorage.getItem(AUTH_KEY);
  }

  /**
   * Verifica si el usuario está autenticado
   */
  static async isAuthenticated(): Promise<boolean> {
    const token = this.getToken();
    
    if (!token) {
      return false;
    }

    // Verificar el token con el backend
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        return data.success === true;
      }

      // Si el token es inválido, limpiarlo
      this.logout();
      return false;
    } catch (error) {
      console.error('Error verificando autenticación:', error);
      // En caso de error de red, asumir que no está autenticado
      this.logout();
      return false;
    }
  }

  /**
   * Requiere autenticación, redirige si no está autenticado
   */
  static async requireAuth(): Promise<void> {
    const authenticated = await this.isAuthenticated();
    if (!authenticated) {
      window.location.href = 'index.html';
    }
  }

  /**
   * Obtiene los headers con autenticación para las peticiones
   */
  static getAuthHeaders(): HeadersInit {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }
}
