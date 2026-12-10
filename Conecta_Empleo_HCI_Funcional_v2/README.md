# Conecta Empleo — prototipo funcional HCI

## Qué funciona
- Tres perfiles con nombres propios: Estudiantes y recién egresados, Profesionales con experiencia y Personas que desean cambiar de sector.
- Búsqueda y filtros que modifican los resultados.
- Botón **Postular**: abre un formulario obligatorio con datos de contacto, formación, habilidades y carga de CV PDF. Al validarlo muestra confirmación dentro del prototipo.
- **Ver detalles / Ver ruta**: muestra información ampliada de la oportunidad.
- Guardar y quitar oportunidades de favoritos.
- Notificaciones con ventana y acción para marcarlas como leídas.
- Perfil editable con formulario.
- Navegación entre Inicio, Empleos, Cursos y Perfil.
- Recomendaciones de IA simuladas para demostrar la interacción.

## Ejecutar
Descomprime el ZIP y abre `index.html` en Chrome o Firefox. No requiere instalación.

## Publicar en GitHub Pages
1. Crea un repositorio público.
2. Sube `index.html`, `styles.css`, `script.js` y `README.md`.
3. Ve a Settings → Pages.
4. Selecciona Deploy from a branch, rama `main` y carpeta `/ (root)`.
5. Guarda y espera el enlace público.

## Nota académica
Este es un prototipo de front-end. La postulación, el perfil, los favoritos y las notificaciones funcionan localmente en la demostración; no se envían a empresas ni se guardan en una base de datos. La recomendación de IA está simulada y no llama a un modelo externo.


## Mejoras de navegación
- **Inicio** es un panel resumen con saludo, indicadores, recomendación y acceso rápido.
- **Empleos** es una sección separada con buscador, filtros, resultados y postulación.
- El asistente IA abre una conversación simulada que responde consultas sobre filtros, postulaciones y cursos.
