import { FazendaRepository } from '../repositories/fazenda.repository';
import { Fazenda, NovaFazenda } from '../models/fazenda.model';

export class FazendaService {
  constructor(private readonly repo: FazendaRepository) {}

  async listar(): Promise<Fazenda[]> {
    console.log('[SERVICE] FazendaService.listar() - Iniciado');
    const result = await this.repo.findAll();
    console.log('[SERVICE] FazendaService.listar() - Obtido', result.length, 'fazendas do repository');
    return result;
  }

  async cadastrar(data: NovaFazenda): Promise<Fazenda> {
    console.log('[SERVICE] FazendaService.cadastrar() - Iniciado com dados', data);
    if (!data.nome || !data.nome.trim()) {
      console.log('[SERVICE] FazendaService.cadastrar() - Validação falhou: nome vazio');
      throw new Error('Nome é obrigatório');
    }
    if (!data.area_hectares || data.area_hectares <= 0) {
      console.log('[SERVICE] FazendaService.cadastrar() - Validação falhou: área inválida');
      throw new Error('Área deve ser maior que zero');
    }
    if (!data.estado || data.estado.length !== 2) {
      console.log('[SERVICE] FazendaService.cadastrar() - Validação falhou: estado inválido');
      throw new Error('Estado deve ter 2 letras');
    }
    console.log('[SERVICE] FazendaService.cadastrar() - Validação passou, chamando repository.create()');
    const result = await this.repo.create(data);
    console.log('[SERVICE] FazendaService.cadastrar() - Fazenda criada com sucesso, ID:', result.id);
    return result;
  }
}
