export interface Taxon {
  id: number;
  taxonRank: string;
  scientificName: string;
  parentName?: string | null;
}