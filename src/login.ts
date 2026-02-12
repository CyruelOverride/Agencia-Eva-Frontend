import { AuthService } from './services/AuthService.js';

document.addEventListener('DOMContentLoaded', async () => {
  // Si ya está autenticado, redirigir a admin
  const authenticated = await AuthService.isAuthenticated();
  if (authenticated) {
    window.location.href = 'admin.html';
    return;
  }

  const loginForm = document.getElementById('loginForm') as HTMLFormElement;
  const errorMessage = document.getElementById('errorMessage') as HTMLDivElement;
  const submitButton = loginForm.querySelector('button[type="submit"]') as HTMLButtonElement;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    // Deshabilitar botón durante el login
    submitButton.disabled = true;
    submitButton.textContent = 'Iniciando sesión...';
    errorMessage.style.display = 'none';

    try {
      const success = await AuthService.login(email, password);
      
      if (success) {
        window.location.href = 'admin.html';
      } else {
        errorMessage.textContent = 'Email o contraseña incorrectos';
        errorMessage.style.display = 'block';
        submitButton.disabled = false;
        submitButton.textContent = 'Iniciar Sesión';
      }
    } catch (error) {
      console.error('Error en login:', error);
      errorMessage.textContent = 'Error al conectar con el servidor. Verifica que el servidor esté corriendo.';
      errorMessage.style.display = 'block';
      submitButton.disabled = false;
      submitButton.textContent = 'Iniciar Sesión';
    }
  });
});

