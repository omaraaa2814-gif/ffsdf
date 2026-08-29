# Men's Fitness

**Men's Fitness** es una PWA mobile-first diseñada para sentirse como una app de iPhone: interfaz inspirada en iOS 26, superficies translúcidas, navegación fija, safe areas, modo oscuro, funcionamiento offline y almacenamiento local.

## Qué resuelve

Elimina la fricción de planear qué entrenar, recordar pesos y decidir cuándo progresar. El usuario configura objetivo, experiencia, días disponibles y equipamiento; la app genera un plan, registra cada serie y usa el desempeño anterior para recomendar la siguiente carga.

## Funciones

- Rutinas personalizadas para 2–6 días por semana.
- Objetivos: ganar músculo, fuerza, recomposición y salud general.
- Biblioteca local de más de 300 ejercicios y variantes con búsqueda y filtros.
- Sobrecarga progresiva automática mediante doble progresión.
- Recomendaciones explicables: subir, mantener o reducir carga.
- Registro de peso, repeticiones y series completadas.
- Gamificación con XP, niveles, rangos y récords personales.
- Historial y gráficas de volumen.
- Modo Light / Dark / System.
- IndexedDB para datos estructurados.
- Backup JSON completo: exportar, validar e importar.
- Service Worker con App Shell y cache offline.
- Aviso de nueva versión del Service Worker.
- Ayuda de instalación específica para Safari en iPhone.
- Sin cuentas obligatorias y sin API keys.

## Motor de progresión

La recomendación de carga se basa en la última sesión registrada de cada ejercicio:

1. **Subir:** si todas las series completadas alcanzan el límite alto del rango, se propone un incremento pequeño.
2. **Mantener:** si el rendimiento sigue dentro del rango objetivo, se conserva la carga.
3. **Reducir:** si dos o más series quedan por debajo del mínimo, se recomienda aproximadamente un 5% menos.

El usuario siempre puede editar manualmente la carga. La app es una herramienta de organización y entrenamiento, no una evaluación médica.

## Privacidad y almacenamiento

Los datos permanecen en el navegador/dispositivo mediante IndexedDB y LocalStorage. No se envían a ningún servidor. Los datos pueden perderse si el usuario borra los datos del sitio, limpia almacenamiento del navegador o elimina la app web; por eso existe exportación de backup.

## Estructura

```text
Mens-Fitness/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── README.md
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── database.js
│   ├── exercises.js
│   ├── storage.js
│   ├── training.js
│   └── ui.js
└── assets/
    └── icons/
        ├── icon-192.png
        ├── icon-512.png
        ├── icon-maskable-512.png
        └── apple-touch-icon.png
```

## Desarrollo local

Los Service Workers requieren un origen seguro (`https://`) o `localhost`. Para probar localmente:

```bash
python -m http.server 8080
```

Después abre `http://localhost:8080/Mens-Fitness/`.

## Publicar en GitHub Pages

1. Crea un repositorio, por ejemplo `Mens-Fitness`.
2. Sube **el contenido dentro de la carpeta `Mens-Fitness`** a la raíz del repositorio.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`.
6. Guarda y espera a que GitHub muestre la URL publicada.
7. Abre `https://TU-USUARIO.github.io/Mens-Fitness/`.

Todas las rutas son relativas y están preparadas para ejecutarse desde un subdirectorio de GitHub Pages.

## Instalar en iPhone

1. Abre la URL publicada en **Safari**.
2. Toca **Compartir**.
3. Selecciona **Añadir a pantalla de inicio**.
4. Toca **Añadir**.
5. Abre Men's Fitness desde su icono.

La PWA usa `viewport-fit=cover` y `env(safe-area-inset-*)` para respetar notch, Dynamic Island y Home Indicator.

## Android y escritorio

En navegadores Chromium compatibles aparecerá la opción de instalar la PWA. La interfaz responde también a tablet y escritorio, aunque la experiencia principal está optimizada para iPhone.

## Offline

Después de una primera carga online, el Service Worker conserva el App Shell, JavaScript, estilos, manifest e iconos. Perfil, planes y entrenamientos se guardan en IndexedDB, por lo que pueden seguir editándose sin conexión.

## Actualizaciones

Cuando el navegador descarga una versión nueva del Service Worker, la app muestra un aviso discreto **“Nueva versión disponible”**. Al tocar **Actualizar**, activa el nuevo worker y recarga.

## Backup

En **Ajustes → Datos y almacenamiento**:

- **Exportar backup:** crea un JSON con versión de esquema, fecha, datos y preferencias.
- **Importar backup:** valida que el archivo pertenezca a Men's Fitness y que use un esquema compatible antes de restaurar.
- **Restablecer aplicación:** borra los datos locales con confirmación.

## Compatibilidad

Diseñado para Safari iOS moderno, Chrome/Edge/Brave basados en Chromium y navegadores compatibles con IndexedDB y Service Workers. `backdrop-filter` utiliza también el prefijo `-webkit-`.

## Solución de problemas

**No aparece como PWA:** confirma que la URL usa HTTPS y que `manifest.webmanifest` / `service-worker.js` cargan sin 404.

**Veo una versión anterior:** usa el aviso de actualización o cierra y vuelve a abrir la app. Si hiciste cambios manuales, aumenta la constante `VERSION` en `service-worker.js`.

**Perdí datos locales:** restaura el último backup JSON disponible. GitHub Pages aloja el código, no sincroniza el historial del usuario.

**No se instala en iPhone:** en iOS la instalación se hace desde Safari mediante Compartir → Añadir a pantalla de inicio.

---

Versión 1.2.0


## Novedades 1.2.0
- 53 guías visuales SVG ahora son **animadas** y específicas por movimiento base.
- Cada animación alterna postura inicial/final y muestra una flecha de recorrido.
- Equipo visible según el ejercicio: barra, mancuernas, polea, banco o máquina.
- Músculo principal resaltado durante la demostración.
- Compatible con funcionamiento offline; no descarga animaciones desde Internet.
- Respeta `prefers-reduced-motion` y presenta una guía estática cuando el usuario reduce movimiento.

- Navegación inferior con cinco botones Liquid Glass independientes.
- 53 ilustraciones SVG offline para los movimientos base; las 424 variantes muestran automáticamente la imagen correspondiente.
- Vista ampliada de la técnica desde Biblioteca y durante el entrenamiento.
- Recursos visuales cacheados por el Service Worker para uso offline.
