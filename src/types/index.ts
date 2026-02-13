export type BuildingType = '民居' | '官府' | '皇宫' | '桥梁' | '宗教' | '防御';

export interface Source {
  title: string;
  author?: string;
  year?: string;
  link?: string;
}

export interface Media {
  url: string;
  type: 'image' | 'diagram';
  credit: string;
}

export interface BuildingCase {
  id: string;
  name_zh: string;
  name_en: string;
  type: BuildingType;
  year_start: number;
  year_end: number;
  region: string;
  province?: string;
  latitude?: number;
  longitude?: number;
  structure_tags: string[];
  material_tags: string[];
  function_tags: string[];
  summary_zh: string;
  summary_en: string;
  sources: Source[];
  media: Media[];
}
