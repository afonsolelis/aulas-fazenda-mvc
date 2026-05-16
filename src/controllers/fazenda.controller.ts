import { Request, Response } from 'express';
import { FazendaService } from '../services/fazenda.service';

export class FazendaController {
  constructor(private readonly service: FazendaService) {}

  listar = async (_req: Request, res: Response): Promise<void> => {
    console.log('[CONTROLLER] FazendaController.listar() - Iniciado');
    const fazendas = await this.service.listar();
    console.log('[CONTROLLER] FazendaController.listar() - Recebido', fazendas.length, 'fazendas');
    res.render('fazenda-lista', { fazendas });
  };

  exibirForm = (_req: Request, res: Response): void => {
    console.log('[CONTROLLER] FazendaController.exibirForm() - Renderizando formulário');
    res.render('fazenda-form', { error: null });
  };

  criar = async (req: Request, res: Response): Promise<void> => {
    console.log('[CONTROLLER] FazendaController.criar() - Iniciado');
    const { nome, proprietario, area_hectares, cidade, estado } = req.body;
    const isFormRequest = req.is('urlencoded') || req.is('multipart');
    console.log('[CONTROLLER] FazendaController.criar() - Dados recebidos', { nome, proprietario, area_hectares, cidade, estado });

    try {
      await this.service.cadastrar({
        nome,
        proprietario,
        area_hectares: Number(area_hectares),
        cidade,
        estado,
      });

      console.log('[CONTROLLER] FazendaController.criar() - Cadastro bem-sucedido');
      if (isFormRequest) {
        res.redirect('/fazendas');
      } else {
        res.status(201).json({ message: 'Fazenda cadastrada com sucesso' });
      }
    } catch (err) {
      console.log('[CONTROLLER] FazendaController.criar() - Erro:', err);
      const message = err instanceof Error ? err.message : 'Erro inesperado';
      if (isFormRequest) {
        res.status(400).render('fazenda-form', { error: message });
      } else {
        res.status(400).json({ error: message });
      }
    }
  };
}
