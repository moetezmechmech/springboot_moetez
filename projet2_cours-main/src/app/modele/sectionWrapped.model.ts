import { Section } from "./section.model";

export class SectionWrapper {
  _embedded!: { sections: Section[] };
}
