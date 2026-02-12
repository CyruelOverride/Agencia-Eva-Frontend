export interface Lugar {
  id: string;
  ciudad: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  ubicacion?: string;
  tags: string[];
  imagenes_url: string[];
  pagina_web?: string;
}

export const CATEGORIAS = [
  'restaurantes',
  'comercios',
  'compras',
  'cultural'
] as const;

export type Categoria = typeof CATEGORIAS[number];

