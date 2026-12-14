import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonBackButton, IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonInput, IonInputPasswordToggle,
  IonNote, IonSegment, IonSegmentButton, IonLabel, IonTitle, IonToolbar
} from '@ionic/angular/standalone';
import { AuthService } from '../../core/services/auth.service';
import { InteractionService } from '../../core/services/interaction.service';

const passwordsMatch = (group: AbstractControl): ValidationErrors | null =>
  group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true };

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    ReactiveFormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, IonSegment, IonSegmentButton, IonLabel,
    IonInput, IonInputPasswordToggle, IonButton, IonIcon, IonNote
  ]
})
export class LoginPage {
  private auth = inject(AuthService);
  private interaction = inject(InteractionService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  readonly mode = signal<'login' | 'register'>('login');

  readonly loginForm = this.fb.nonNullable.group({
    email: ['lector@infoverne.es', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(6)]]
  });

  readonly registerForm = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', [Validators.required]]
    },
    { validators: passwordsMatch }
  );

  onModeChange(ev: CustomEvent): void {
    this.mode.set(ev.detail.value);
  }

  async submitLogin(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const { email, password } = this.loginForm.getRawValue();
    await this.run(this.auth.login(email, password), 'Entrando...', '¡Bienvenido de nuevo!');
  }

  async submitRegister(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    const { name, email, password } = this.registerForm.getRawValue();
    await this.run(this.auth.register(name, email, password), 'Creando cuenta...', 'Cuenta creada. ¡Bienvenido a InfoVerne!');
  }

  private async run(task: Promise<void>, loadingMsg: string, okMsg: string): Promise<void> {
    try {
      await this.interaction.withLoading(task, loadingMsg);
      this.interaction.toast(okMsg, 'success', 'person-circle-outline');
      this.router.navigateByUrl('/tabs/profile', { replaceUrl: true });
    } catch (e) {
      this.interaction.toast((e as Error).message, 'danger', 'alert-circle-outline');
    }
  }
}
