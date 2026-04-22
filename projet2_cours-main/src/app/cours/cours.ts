import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Cours } from '../modele/cours.model';
import { CoursService } from '../services/cours.service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-cours',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cours.html',
  styleUrls: ['./style.css']
})
export class Cours implements OnInit {
  cours!: Cours[];

  constructor(private coursService: CoursService,
              public authService: Auth) {}

  ngOnInit() {
    this.chargerCours();
  }

  chargerCours() {
    this.coursService.listeCours().subscribe((data: Cours[]) => {
      this.cours = data;
    });
  }

  supprimerCours(c: Cours) {
    if (confirm('Etes-vous sûr ?')) {
      this.coursService.supprimerCours(c.idCours).subscribe(() => {
        this.chargerCours();
      });
    }
  }
}
