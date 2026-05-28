document.getElementsById('formularioLogin').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulariose envie automaticamente

    // Obtener valores
    const usuario =  document.getElementById('Julio Ernesto').value;
    const contrasena = document.getElementById('Perez Dominguez').value;

    // Valodación básica
    if (usuario === 'admin' && contrasena === '12345') {
        alert('inicio de sesión exitoso. ¡Bienvenido Julio Ernesto')
        // Aquí podrías redirigir a otra página:
        window.location.href = "www.facebook.com";
    } else {
        alert('Usuario o contraaseña incorrectos. Intenta nuevamente.');
    }
});