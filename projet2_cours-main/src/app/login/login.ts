import { Component, OnInit } from '@angular/core';
import { User } from '../modele/user';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styles: ``
})
export class Login implements OnInit {
  err: number = 0;
  user = new User();

  constructor(private authService: Auth, private router: Router) {}

  ngOnInit(): void {}

  onLoggedin() {
    this.authService.login(this.user).subscribe({
      next: (data) => {
        let jwToken = data.headers.get('Authorization')!;
        this.authService.saveToken(jwToken);
        this.router.navigate(['/cours']);
      },
      error: () => {
        this.err = 1;
      }
    });
  }
}
