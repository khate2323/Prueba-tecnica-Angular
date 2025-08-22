import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalStorageService } from 'src/app/services/local-storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  constructor(
    private readonly router: Router,
    private readonly localstorage: LocalStorageService
  ) {}

  private readonly dataUser = {
    name: 'diana idrobo',
    age: 22,
  }
  private readonly email = 'dianaidrobo@gmail.com';
  private readonly password = 'Hola23';

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  onSubmit() {
    if (this.loginForm.valid) {
      if (
        this.loginForm.value.email == this.email &&
        this.loginForm.value.password == this.password
      ) {
        alert('Bienvenido');
        this.localstorage.saveSession(this.dataUser)
        this.router.navigate(['/projects']);
      } else {
        alert('Usuario o contraseña invalido');
      }
    } else {
      alert('Por favor llene los campos requeridos');
    }
  }
}
