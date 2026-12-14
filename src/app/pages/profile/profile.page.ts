import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonAccordion, IonAccordionGroup, IonAvatar, IonButton, IonButtons, IonChip, IonContent, IonHeader, IonIcon,
  IonInput, IonItem, IonLabel, IonList, IonListHeader, IonMenuButton, IonModal, IonNote, IonSelect,
  IonSelectOption, IonTextarea, IonTitle, IonToggle, IonToolbar
} from '@ionic/angular/standalone';
import { CATEGORIES } from '../../core/models/models';
import { ArticlesService } from '../../core/services/articles.service';
import { AuthService } from '../../core/services/auth.service';
import { InteractionService } from '../../core/services/interaction.service';
import { NotificationsService } from '../../core/services/notifications.service';
import { SettingsService } from '../../core/services/settings.service';
import { InitialsPipe } from '../../shared/pipes/initials.pipe';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [
    ReactiveFormsModule, RouterLink, InitialsPipe,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonButton, IonIcon, IonContent, IonList,
    IonListHeader, IonItem, IonLabel, IonAvatar, IonChip, IonToggle, IonModal, IonInput, IonTextarea, IonSelect,
    IonSelectOption, IonNote, IonAccordionGroup, IonAccordion
  ]
})
export class ProfilePage {
  readonly auth = inject(AuthService);
  readonly settings = inject(SettingsService);
  readonly articles = inject(ArticlesService);
  readonly notifications = inject(NotificationsService);
  private interaction = inject(InteractionService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  readonly categories = CATEGORIES;
  readonly editing = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    bio: ['', [Validators.maxLength(160)]],
    favoriteCategory: ['' as string]
  });

  openEdit(): void {
    const s = this.auth.session();
    if (!s) { return; }
    this.form.reset({ name: s.name, bio: s.bio, favoriteCategory: s.favoriteCategory });
    this.editing.set(true);
  }

  async save(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    try {
      await this.interaction.withLoading(
        this.auth.updateProfile(this.form.getRawValue() as { name: string; bio: string; favoriteCategory: any }),
        'Guardando cambios...'
      );
      this.editing.set(false);
      this.interaction.toast('Perfil actualizado', 'success', 'create-outline');
    } catch (e) {
      this.interaction.toast((e as Error).message, 'danger');
    }
  }

  onDarkChange(ev: CustomEvent): void {
    this.settings.setDarkMode(ev.detail.checked);
  }

  onPushChange(ev: CustomEvent): void {
    this.settings.setPush(ev.detail.checked);
    this.interaction.toast(ev.detail.checked ? 'Avisos push activados' : 'Avisos push desactivados', 'medium', 'notifications-outline');
  }

  async logout(): Promise<void> {
    const ok = await this.interaction.confirm('Cerrar sesión', '¿Seguro que quieres salir de tu cuenta?', 'Salir');
    if (ok) {
      this.auth.logout();
      this.interaction.toast('Sesión cerrada', 'medium');
      this.router.navigateByUrl('/tabs/home');
    }
  }
}
