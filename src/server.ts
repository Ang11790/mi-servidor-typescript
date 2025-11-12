import express, { Request, Response, NextFunction } from "express";
const app = express();
// Simulación de autenticación
let usuarioAutenticado = true; // cambia a false para probar
// Middleware de protección
function verificarAutenticacion(req: Request, res: Response, next: NextFunction) {
  console.log("Estado actual del usuario:", usuarioAutenticado);
  if (usuarioAutenticado) {
    next();
  } else {
    res.status(401).setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send("Acceso denegado. Debes iniciar sesión.");
  }
}

// Ruta principal
app.get("/", (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send("Servidor web en ejecución");
});
// Ruta protegida
app.get("/protegido", verificarAutenticacion, (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send("Acceso permitido");
});
// Puerto y arranque
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor web en ejecución en http://localhost:${PORT}`);
});
