const express = require("express");
const router = express.Router();
const { verificarToken, permitirRoles } = require("../middlewares/authMiddleware");
const { crearUploader } = require("../middlewares/uploadMiddleware");
const { registrarCiudadano, login } = require("../controllers/authController");
const {
  crearTramite,
  listarTramites,
  consultarTrackingPublico,
  actualizarEstadoTramite,
  listarAreas,
} = require("../controllers/tramitesController");
const {
  listarConvocatorias,
  crearConvocatoria,
  postularConvocatoria,
  obtenerRankingPostulantes,
} = require("../controllers/rrhhController");

const uploadTramite = crearUploader("tramites");
const uploadCv = crearUploader("cvs");

// Rutas Públicas
router.post("/auth/registro", registrarCiudadano);
router.post("/auth/login", login);
router.get("/tramites/tracking/:codigo", consultarTrackingPublico);
router.get("/areas", listarAreas);
router.get("/convocatorias", listarConvocatorias);

// Rutas de Trámites (Protegidas)
router.post("/tramites", verificarToken, uploadTramite.single("archivo"), crearTramite);
router.get("/tramites", verificarToken, listarTramites);
router.patch(
  "/tramites/:id/estado",
  verificarToken,
  permitirRoles("OPERADOR_MP", "ADMIN"),
  actualizarEstadoTramite
);

// Rutas de RRHH y Selección de CVs (Protegidas)
router.post(
  "/convocatorias",
  verificarToken,
  permitirRoles("EVALUADOR_RRHH", "ADMIN"),
  crearConvocatoria
);
router.post(
  "/convocatorias/:convocatoriaId/postular",
  verificarToken,
  uploadCv.single("cv"),
  postularConvocatoria
);
router.get(
  "/convocatorias/:convocatoriaId/ranking",
  verificarToken,
  permitirRoles("EVALUADOR_RRHH", "ADMIN"),
  obtenerRankingPostulantes
);

module.exports = router;
