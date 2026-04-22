import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Cours } from '../modele/cours.model';
import { Section } from '../modele/section.model';
import { CoursService } from '../services/cours.service';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-section.html'
})
export class RechercheParSection implements OnInit {

  cours!: Cours[];
  sections!: Section[];
  idSection!: number;

  constructor(
    private coursService: CoursService,
    private router: Router,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.coursService.listeSection().subscribe(sec => {
      this.sections = sec._embedded.sections;
    });
  }

  onChange() {
    this.coursService.rechercherParSection(this.idSection).subscribe(data => {
      this.cours = data;
    });
  }

  supprimerCours(c: Cours) {
    if (confirm('Voulez-vous vraiment supprimer ce cours ?')) {
      this.coursService.supprimerCours(c.idCours).subscribe(() => {
        this.cours = this.cours.filter(item => item.idCours !== c.idCours);
      });
    }
  }

  modifierCours(c: Cours) {
    this.router.navigate(['updateCours', c.idCours]);
  }
}
