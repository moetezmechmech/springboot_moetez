import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Section } from '../modele/section.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoursService } from '../services/cours.service';

@Component({
  selector: 'app-update-section',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './update-section.html',
  styles: ``
})
export class UpdateSection implements OnInit {

  @Input() section!: Section;
  @Input() ajout!: boolean;
  @Output() sectionUpdated = new EventEmitter<Section>();

  constructor(private coursService: CoursService) {}

  ngOnInit(): void {}

  saveSection() {
    if (this.ajout) {
      const newSec: Partial<Section> = {
        nomSection: this.section.nomSection,
        descriptionSection: this.section.descriptionSection
      };
      this.coursService.ajouterSection(newSec).subscribe(
        sec => {
          this.sectionUpdated.emit(sec);
          this.section.nomSection = '';
          this.section.descriptionSection = '';
        },
        err => console.error('Erreur ajout section', err)
      );
    } else {
      this.coursService.updateSection(this.section).subscribe(
        sec => this.sectionUpdated.emit(sec),
        err => console.error('Erreur mise à jour section', err)
      );
    }
  }
}
