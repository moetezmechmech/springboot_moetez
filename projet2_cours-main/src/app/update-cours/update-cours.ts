import { Component, OnInit } from '@angular/core';
import { Cours } from '../modele/cours.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursService } from '../services/cours.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Section } from '../modele/section.model';

@Component({
  selector: 'app-update-cours',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-cours.html'
})
export class UpdateCours implements OnInit {
  currentCours = new Cours();
  sections!: Section[];
  updatedSecId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private coursService: CoursService
  ) {}

  ngOnInit(): void {
    this.coursService.listeSection().subscribe(secs => {
      this.sections = secs._embedded.sections;
    });
    this.coursService.consulterCours(
      this.activatedRoute.snapshot.params['id']
    ).subscribe(c => {
      this.currentCours = c;
      this.updatedSecId = this.currentCours.section?.idSection!;
    });
  }

  updateCours() {
    this.currentCours.section = this.sections.find(s => s.idSection == this.updatedSecId)!;
    this.coursService.updateCours(this.currentCours).subscribe(() => {
      this.router.navigate(['cours']);
    });
  }
}
