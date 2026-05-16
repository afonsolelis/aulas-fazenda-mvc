export interface Fazenda {
  id: number;
  nome: string;
  proprietario: string;
  area_hectares: number;
  cidade: string;
  estado: string;
  created_at: Date;
}

export type NovaFazenda = Omit<Fazenda, 'id' | 'created_at'>;