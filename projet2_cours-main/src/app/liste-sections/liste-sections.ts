import { Component, OnInit } from '@angular/core';
import { Section } from '../modele/section.model';
import { CoursService } from '../services/cours.service';
import { CommonModule } from '@angular/common';
import { UpdateSection } from '../update-section/update-section';

@Component({
  selector: 'app-liste-sections',
  standalone: true,
  imports: [CommonModule, UpdateSection],
  templateUrl: './liste-sections.html'
})
export class ListeSections implements OnInit {

  sections!: Section[];
  updatedSec: Section = { idSection: 0, nomSection: '', descriptionSection: '' };
  ajout: boolean = true;

  constructor(private coursService: CoursService) {}

  ngOnInit(): void {
    this.chargerSections();
  }

  chargerSections() {
    this.coursService.listeSection().subscribe(sec => {
      this.sections = sec._embedded.sections;
    });
  }

  sectionUpdated(sec: Section) {
    if (this.ajout) {
      this.coursService.ajouterSection(sec).subscribe(() => this.chargerSections());
    } else {
      this.coursService.updateSection(sec).subscribe(() => this.chargerSections());
    }
    this.updatedSec = { idSection: 0, nomSection: '', descriptionSection: '' };
    this.ajout = true;
  }

  updateSec(sec: Section) {
    this.updatedSec = { ...sec };
    this.ajout = false;
  }
}
