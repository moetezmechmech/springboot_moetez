import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cours } from '../modele/cours.model';
import { Section } from '../modele/section.model';
import { CoursService } from '../services/cours.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-cours',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-cours.html'
})
export class AddCours implements OnInit {

  newCours = new Cours();
  sections!: Section[];
  newIdSection!: number;

  constructor(private coursService: CoursService,
              private router: Router) {}

  ngOnInit() {
    this.coursService.listeSection().subscribe(secs => {
      this.sections = secs._embedded.sections;
    });
  }

  addCours() {
    if (!this.newIdSection) return;
    this.newCours.section = this.sections.find(s => s.idSection == this.newIdSection)!;
    this.coursService.ajouterCours(this.newCours).subscribe(c => {
      this.router.navigate(['cours']);
    });
  }
}
