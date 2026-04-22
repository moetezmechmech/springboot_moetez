import { Routes } from '@angular/router';
import { Cours } from './cours/cours';
import { AddCours } from './add-cours/add-cours';
import { UpdateCours } from './update-cours/update-cours';
import { RechercheParSection } from './recherche-par-section/recherche-par-section';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { coursGuard } from './services/cours-guard';
import { ListeSections } from './liste-sections/liste-sections';

export const routes: Routes = [
  { path: 'cours', component: Cours },
  { path: 'add-cours', component: AddCours, canActivate: [coursGuard] },
  { path: 'updateCours/:id', component: UpdateCours, canActivate: [coursGuard] },
  { path: 'RechercheParSection', component: RechercheParSection },
  { path: 'rechercheParNom', component: RechercheParNom },
  { path: 'login', component: Login },
  { path: 'app-forbidden', component: Forbidden },
  { path: 'ListeSections', component: ListeSections, canActivate: [coursGuard] },
  { path: '', redirectTo: 'cours', pathMatch: 'full' }
];
