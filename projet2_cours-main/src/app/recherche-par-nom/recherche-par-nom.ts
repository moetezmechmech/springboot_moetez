import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Cours } from '../modele/cours.model';
import { CoursService } from '../services/cours.service';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.html'
})
export class RechercheParNom implements OnInit {

  searchTerm: string = '';
  nomCours: string = '';
  cours: Cours[] = [];
  allCours: Cours[] = [];

  constructor(
    private coursService: CoursService,
    private router: Router,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.coursService.listeCours().subscribe(data => {
      this.allCours = data;
    });
    this.cours = [];
  }

  onKeyUp(filterText: string) {
    if (!filterText.trim()) {
      this.cours = [];
      return;
    }
    this.coursService.listeCours().subscribe(data => {
      this.allCours = data;
      this.cours = this.allCours.filter(c =>
        c.nomCours.toLowerCase().includes(filterText.toLowerCase())
      );
    });
  }

  rechercherCours() {
    if (!this.nomCours.trim()) {
      this.cours = [];
      return;
    }
    this.coursService.rechercherParNom(this.nomCours).subscribe(data => {
      this.cours = data;
    });
  }

  modifierCours(c: Cours) {
    this.router.navigate(['updateCours', c.idCours]);
  }

  supprimerCours(c: Cours) {
    if (confirm('Voulez-vous vraiment supprimer ce cours ?')) {
      this.coursService.supprimerCours(c.idCours).subscribe(() => {
        this.cours = this.cours.filter(item => item.idCours !== c.idCours);
      });
    }
  }
}
