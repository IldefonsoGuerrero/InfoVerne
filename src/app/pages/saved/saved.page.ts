import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonBadge, IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonItemOption, IonItemOptions,
  IonItemSliding, IonLabel, IonList, IonMenuButton, IonNote, IonThumbnail, IonTitle, IonToolbar
} from '@ionic/angular/standalone';
import { Article } from '../../core/models/models';
import { ArticlesService } from '../../core/services/articles.service';
import { InteractionService } from '../../core/services/interaction.service';

@Component({
  selector: 'app-saved',
  standalone: true,
  templateUrl: './saved.page.html',
  styleUrls: ['./saved.page.scss'],
  imports: [
    DatePipe, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonButton, IonIcon, IonContent, IonList, IonItem,
    IonItemSliding, IonItemOptions, IonItemOption, IonLabel, IonThumbnail, IonNote, IonBadge
  ]
})
export class SavedPage {
  readonly articlesService = inject(ArticlesService);
  private interaction = inject(InteractionService);
  private router = inject(Router);

  imageOf(a: Article): string {
    return `https://picsum.photos/seed/${a.imageSeed}/200/200`;
  }

  onImgError(ev: Event): void {
    (ev.target as HTMLImageElement).src = 'assets/images/default.webp';
  }

  open(a: Article): void {
    this.router.navigate(['/tabs/article', a.id]);
  }

  async remove(sliding: IonItemSliding, a: Article): Promise<void> {
    await sliding.close();
    this.articlesService.removeSaved(a.id);
    this.interaction.toast('Quitado de tu lista', 'medium', 'trash-outline');
  }

  async share(sliding: IonItemSliding, a: Article): Promise<void> {
    await sliding.close();
    const url = `${location.origin}/tabs/article/${a.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: a.title, text: a.summary, url });
      } else {
        await navigator.clipboard.writeText(url);
        this.interaction.toast('Enlace copiado al portapapeles', 'success', 'copy-outline');
      }
    } catch {
      /* cancelado */
    }
  }

  async clearAll(): Promise<void> {
    const ok = await this.interaction.confirm('Vaciar lista', '¿Quitar todos los artículos guardados?', 'Vaciar');
    if (ok) {
      [...this.articlesService.savedIds()].forEach((id) => this.articlesService.removeSaved(id));
      this.interaction.toast('Lista vaciada', 'medium');
    }
  }
}
