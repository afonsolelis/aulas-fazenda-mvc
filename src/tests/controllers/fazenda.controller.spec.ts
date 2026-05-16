import { Request, Response } from 'express';
import { FazendaController } from '../../controllers/fazenda.controller';
import { FazendaService } from '../../services/fazenda.service';

describe('FazendaController', () => {
  const makeService = () =>
    ({ cadastrar: jest.fn(), listar: jest.fn() } as unknown as jest.Mocked<FazendaService>);

  const makeRes = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    res.render = jest.fn().mockReturnValue(res);
    res.redirect = jest.fn().mockReturnValue(res);
    return res;
  };

  const makeReqJson = (body: object) =>
    ({ body, is: jest.fn().mockReturnValue(false) } as unknown as Request);

  const makeReqForm = (body: object) =>
    ({ body, is: jest.fn().mockReturnValue('urlencoded') } as unknown as Request);

  it('deve retornar 201 com a fazenda criada (requisição JSON)', async () => {
    const service = makeService();
    const criada = {
      id: 1,
      nome: 'Santa Clara',
      proprietario: 'João',
      area_hectares: 120.5,
      cidade: 'Ribeirão Preto',
      estado: 'SP',
      created_at: new Date(),
    };
    service.cadastrar.mockResolvedValueOnce(criada);

    const controller = new FazendaController(service);
    const req = makeReqJson({
      nome: 'Santa Clara',
      proprietario: 'João',
      area_hectares: '120.5',
      cidade: 'Ribeirão Preto',
      estado: 'SP',
    });
    const res = makeRes();

    await controller.criar(req, res);

    expect(service.cadastrar).toHaveBeenCalledWith({
      nome: 'Santa Clara',
      proprietario: 'João',
      area_hectares: 120.5,
      cidade: 'Ribeirão Preto',
      estado: 'SP',
    });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ message: 'Fazenda cadastrada com sucesso' });
  });

  it('deve redirecionar para /fazendas após cadastro via formulário HTML', async () => {
    const service = makeService();
    service.cadastrar.mockResolvedValueOnce({
      id: 2, nome: 'Boa Vista', proprietario: 'Maria',
      area_hectares: 85, cidade: 'Uberaba', estado: 'MG', created_at: new Date(),
    });

    const controller = new FazendaController(service);
    const res = makeRes();

    await controller.criar(makeReqForm({ nome: 'Boa Vista', proprietario: 'Maria', area_hectares: '85', cidade: 'Uberaba', estado: 'MG' }), res);

    expect(res.redirect).toHaveBeenCalledWith('/fazendas');
  });

  it('deve retornar 400 quando o service lançar erro de validação (JSON)', async () => {
    const service = makeService();
    service.cadastrar.mockRejectedValueOnce(new Error('Nome é obrigatório'));

    const controller = new FazendaController(service);
    const res = makeRes();

    await controller.criar(makeReqJson({ area_hectares: '10' }), res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Nome é obrigatório' });
  });

  it('deve renderizar o formulário com erro quando validação falha via formulário HTML', async () => {
    const service = makeService();
    service.cadastrar.mockRejectedValueOnce(new Error('Nome é obrigatório'));

    const controller = new FazendaController(service);
    const res = makeRes();

    await controller.criar(makeReqForm({ area_hectares: '10' }), res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.render).toHaveBeenCalledWith('fazenda-form', { error: 'Nome é obrigatório' });
  });

  it('deve renderizar o formulário em GET', () => {
    const controller = new FazendaController(makeService());
    const res = makeRes();
    controller.exibirForm({} as Request, res);
    expect(res.render).toHaveBeenCalledWith('fazenda-form', { error: null });
  });

  it('deve renderizar a lista de fazendas em GET /fazendas', async () => {
    const service = makeService();
    service.listar.mockResolvedValueOnce([]);

    const controller = new FazendaController(service);
    const res = makeRes();

    await controller.listar({} as Request, res);

    expect(service.listar).toHaveBeenCalled();
    expect(res.render).toHaveBeenCalledWith('fazenda-lista', { fazendas: [] });
  });
});
