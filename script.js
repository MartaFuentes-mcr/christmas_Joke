document.getElementById('openGift').addEventListener('click', function() {
  const audio = document.getElementById('prankAudio');
  audio.play().catch(e => console.log("Autoplay bloqueado, pero la broma sigue en pie 😉"));

  // Opcional: cambiar el mensaje después del clic
  document.querySelector('.card').innerHTML = `
    <h1>¡JAJA! 🎅</h1>
    <p>¡Te pillé con la clásica broma navideña!</p>
    <p>¡Feliz Navidad de todas formas! 🥳</p>
  `;
});