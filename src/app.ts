import express from 'express';
import path from 'path';
import fazendaRoutes from './routes/fazenda.routes';

export const app = express();

// Middleware de log para todas as requisições
app.use((req, res, next) => {
  console.log(`[SERVER] ${req.method} ${req.path} - Requisição recebida`);
  next();
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => res.redirect('/fazendas/novo'));
app.use(fazendaRoutes);
