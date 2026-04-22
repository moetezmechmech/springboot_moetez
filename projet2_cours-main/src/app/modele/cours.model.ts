import { Section } from "./section.model";

export class Cours {
  idCours!: number;
  nomCours!: string;
  section?: Section;
  prixCours!: number;
  dateCreation!: Date;
}
