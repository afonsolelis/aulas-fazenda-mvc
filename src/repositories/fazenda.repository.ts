import { pool } from '../database/connection';
import { Fazenda, NovaFazenda } from '../models/fazenda.model';

export class FazendaRepository {
  async findAll(): Promise<Fazenda[]> {
    console.log('[REPOSITORY] FazendaRepository.findAll() - Executando query SELECT');
    const result = await pool.query<Fazenda>(
      'SELECT id, nome, proprietario, area_hectares, cidade, estado, created_at FROM fazendas ORDER BY created_at DESC;',
    );
    console.log('[REPOSITORY] FazendaRepository.findAll() - Query executada com sucesso, retornando', result.rows.length, 'registros');
    return result.rows;
  }

  async create(data: NovaFazenda): Promise<Fazenda> {
    console.log('[REPOSITORY] FazendaRepository.create() - Iniciado com dados', data);
    const sql = `
      INSERT INTO fazendas (nome, proprietario, area_hectares, cidade, estado)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const params = [
      data.nome,
      data.proprietario,
      data.area_hectares,
      data.cidade,
      data.estado,
    ];
    console.log('[REPOSITORY] FazendaRepository.create() - Executando INSERT com parâmetros', params);
    const result = await pool.query<Fazenda>(sql, params);
    console.log('[REPOSITORY] FazendaRepository.create() - INSERT executado com sucesso, ID:', result.rows[0].id);
    return result.rows[0];
  }
}
