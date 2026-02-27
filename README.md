# Generador de CV Dinámico (Google Antigravity)

Este proyecto es un generador de currículums profesional y dinámico que separa estrictamente los **datos** de la **presentación**. Utiliza una arquitectura basada en Vanilla JS para renderizar información desde un archivo JSON con una estética premium de tipo Glassmorphism.

## Estructura del Proyecto

```
cv-dinamico/
├── data/
│   └── cv_data.json         # Modifica este archivo para actualizar tu CV
├── css/
│   └── styles.css           # Estilos premium (Glassmorphism)
├── js/
│   └── renderer.js          # Motor de renderizado dinámico
├── index.html               # Punto de entrada / Estructura base
└── schema/
    └── cv_schema.json       # Esquema de validación de datos
```

## Guía de Uso

### 1. Actualiza tus Datos
Edita el archivo `data/cv_data.json` siguiendo la estructura definida. Puedes usar el archivo `schema/cv_schema.json` como referencia para conocer los campos permitidos (personal_info, experience, education, skills).

### 2. Personalización de Estilos
El sistema utiliza **variables CSS** en `css/styles.css`. Puedes cambiar el look & feel modificando los valores en `:root`:
- `--primary`: Color principal (botones, títulos).
- `--secondary`: Color de acento para gradientes.
- `--text`: Color del cuerpo de texto.

### 3. Visualización
Simplemente abre `index.html` en cualquier navegador moderno. El sistema cargará automáticamente los datos del JSON.

### 4. Exportar a PDF
El proyecto incluye un `media query` optimizado para impresión. Para generar tu PDF:
1. Abre el CV en el navegador.
2. Presiona `Ctrl + P` (o `Cmd + P`).
3. Asegúrate de activar la opción **"Gráficos de fondo"** en los ajustes de impresión para mantener el estilo premium.

## Características Técnicas
- **Zero Dependencias**: No requiere Node.js, React ni librerías externas.
- **Responsive**: Adaptable a móviles y tablets.
- **Glassmorphic Design**: Efectos de desenfoque de fondo y transparencias modernos.
- **Agnóstico**: El motor de renderizado puede adaptarse a cualquier otro esquema de datos con cambios mínimos.

---
*Generado automáticamente mediante el sistema multi-agente de Google Antigravity.*
