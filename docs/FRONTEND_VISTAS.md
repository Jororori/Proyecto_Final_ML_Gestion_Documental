# Arquitectura de Vistas en React

El controlador rontend/src/App.jsx gestiona la navegación sin recarga mediante el estado istaActiva:
- inicio (HomePage.jsx): Portada institucional con accesos rápidos y avisos.
- 	racking (TrackingPublico.jsx): Búsqueda pública de expedientes y línea de tiempo.
- convocatorias (ConvocatoriasPage.jsx): Postulación a plazas CAS y visualización de puntajes ML.
- uth (AuthPage.jsx): Inicio de sesión y registro de ciudadanos.
- panel (PanelGestion.jsx): Gestión documental interna y notificaciones en vivo vía Socket.IO.