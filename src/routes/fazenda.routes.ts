import { Router } from 'express';
import { FazendaController } from '../controllers/fazenda.controller';
import { FazendaService } from '../services/fazenda.service';
import { FazendaRepository } from '../repositories/fazenda.repository';

const repo = new FazendaRepository();
const service = new FazendaService(repo);
const controller = new FazendaController(service);

const router = Router();

router.get('/fazendas', (req, res, next) => {
  console.log('[ROUTE] GET /fazendas - Requisição recebida');
  controller.listar(req, res).catch(next);
});

router.get('/fazendas/novo', (req, res, next) => {
  console.log('[ROUTE] GET /fazendas/novo - Requisição recebida');
  controller.exibirForm(req, res);
});

router.post('/fazendas', (req, res, next) => {
  console.log('[ROUTE] POST /fazendas - Requisição recebida', { body: req.body });
  controller.criar(req, res).catch(next);
});

export default router;
