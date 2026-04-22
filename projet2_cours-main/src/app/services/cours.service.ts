import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cours } from '../modele/cours.model';
import { Section } from '../modele/section.model';
import { SectionWrapper } from '../modele/sectionWrapped.model';
import { Auth } from './auth';

@Injectable({ providedIn: 'root' })
export class CoursService {

  apiURL = 'http://localhost:8082/cours/api';
  apiURLSec = 'http://localhost:8082/cours/sec';

  constructor(private http: HttpClient, private authService: Auth) {}

  getAuthHeaders(): HttpHeaders {
    let jwt = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': 'Bearer ' + jwt });
  }

  listeCours(): Observable<Cours[]> {
    return this.http.get<Cours[]>(this.apiURL + '/all');
  }

  ajouterCours(cours: Cours): Observable<Cours> {
    return this.http.post<Cours>(`${this.apiURL}/addcours`, cours,
      { headers: this.getAuthHeaders() });
  }

  consulterCours(id: number): Observable<Cours> {
    return this.http.get<Cours>(`${this.apiURL}/getbyid/${id}`,
      { headers: this.getAuthHeaders() });
  }

  updateCours(cours: Cours): Observable<Cours> {
    return this.http.put<Cours>(`${this.apiURL}/updatecours`, cours,
      { headers: this.getAuthHeaders() });
  }

  supprimerCours(id: number) {
    return this.http.delete(`${this.apiURL}/delcours/${id}`,
      { headers: this.getAuthHeaders() });
  }

  listeSection(): Observable<SectionWrapper> {
    return this.http.get<SectionWrapper>(this.apiURLSec,
      { headers: this.getAuthHeaders() });
  }

  ajouterSection(sec: Partial<Section>): Observable<Section> {
    return this.http.post<Section>(this.apiURLSec, sec,
      { headers: this.getAuthHeaders() });
  }

  updateSection(sec: Section): Observable<Section> {
    return this.http.put<Section>(`${this.apiURLSec}/${sec.idSection}`, sec,
      { headers: this.getAuthHeaders() });
  }

  rechercherParNom(nom: string): Observable<Cours[]> {
    return this.http.get<Cours[]>(`${this.apiURL}/coursByName/${nom}`,
      { headers: this.getAuthHeaders() });
  }

  rechercherParSection(idSection: number): Observable<Cours[]> {
    return this.http.get<Cours[]>(`${this.apiURL}/courssec/${idSection}`,
      { headers: this.getAuthHeaders() });
  }
}
