# 🎄 Calendario de Adviento - Player 1 ❤️ Player 2

Un calendario de adviento interactivo con temática gaming/romántica, con una portada de regalo animado que se abre para revelar el calendario.

## 📁 Estructura de Archivos

```
christmas-joke/
├── portada.html      # Página de entrada con el regalo animado
├── portada.css       # Estilos para la portada
├── portada.js        # Lógica de la portada y redirección
├── index.html        # Calendario de adviento principal
├── styles.css        # Estilos del calendario
├── main.js           # Lógica del calendario
├── postales.js       # Contenido de cada día
└── assets/           # Carpeta para música y recursos
```

## 🚀 Cómo Usar

1. **Abrir la aplicación**: Abre `portada.html` en tu navegador
2. **Interactuar con el regalo**: Haz click en el regalo para abrirlo
3. **Ver el calendario**: Después de la animación, serás redirigido al calendario de adviento
4. **Explorar los días**: Click en cada día desbloqueado para ver el contenido

## ✨ Características

### Portada (portada.html)
- 🎁 Regalo 3D animado con tapa dorada y caja roja
- ✨ Efecto de partículas brillantes al abrir
- 🌟 Animación de apertura suave
- 🔄 Redirección automática al calendario
- ❄️ Nieve y corazones animados de fondo

### Calendario (index.html)
- 🎮 Temática gaming con estilo Warzone
- 📅 24 días de contenido personalizado
- 🎵 Música para cada día
- 🎆 Pantalla final con fuegos artificiales
- 📊 Barra de progreso XP
- ⏰ Cuenta regresiva hasta Navidad
- 🔒 Sistema de bloqueo por fechas

## 🎨 Personalización

### Cambiar Mensajes de los Días
Edita el archivo `postales.js` para personalizar el contenido de cada día.

### Modo Debug
En `main.js`, cambia `debugMode` a `true` para desbloquear todos los días:
```javascript
const debugMode = true; // Todos los días desbloqueados
```

### Agregar Música
Coloca archivos MP3 en la carpeta `assets/` y actualiza las rutas en `postales.js`.

## 🎯 Tecnologías Utilizadas

- HTML5
- CSS3 (Glassmorphism, Animaciones)
- JavaScript Vanilla
- Google Fonts (Press Start 2P, Dancing Script, Outfit)

## 💝 Créditos

Creado con amor para un regalo especial de Navidad 🎄

---

**¡Feliz Navidad! 🎅✨**
