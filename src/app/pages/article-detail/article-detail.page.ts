import { DatePipe } from '@angular/common';
import { Component, Input, ViewChild, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonBackButton, IonButton, IonButtons, IonChip, IonContent, IonFab, IonFabButton, IonHeader, IonIcon, IonItem,
  IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList, IonListHeader, IonNote, IonProgressBar, IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { Article } from '../../core/models/models';
import { ArticlesService } from '../../core/services/articles.service';
import { InteractionService } from '../../core/services/interaction.service';

@Component({
  selector: 'app-article-detail',
  standalone: true,
  templateUrl: './article-detail.page.html',
  styleUrls: ['./article-detail.page.scss'],
  imports: [
    DatePipe, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonIcon, IonContent, IonProgressBar,
    IonChip, IonLabel, IonFab, IonFabButton, IonList, IonListHeader, IonItem, IonItemSliding, IonItemOptions,
    IonItemOption, IonNote
  ]
})
export class ArticleDetailPage {
  private articlesService = inject(ArticlesService);
  private interaction = inject(InteractionService);
  private router = inject(Router);

  @ViewChild(IonContent) content!: IonContent;

  private readonly idSignal = signal(0);

  /** Parámetro de la ruta /tabs/article/:id (withComponentInputBinding) */
  @Input() set id(value: string) {
    this.idSignal.set(Number(value));
    this.progress.set(0);
    this.content?.scrollToTop(0);
  }

  readonly progress = signal(0);
  readonly article = computed<Article | undefined>(() => this.articlesService.getById(this.idSignal()));
  readonly related = computed(() => {
    const a = this.article();
    return a ? this.articlesService.related(a) : [];
  });
  readonly saved = computed(() => this.articlesService.savedIds().includes(this.idSignal()));

  readonly fallback = 'assets/images/default.webp';

  imageOf(a: Article, w = 1200, h = 600): string {
    return `https://picsum.photos/seed/${a.imageSeed}/${w}/${h}`;
  }

  onImgError(ev: Event): void {
    (ev.target as HTMLImageElement).src = this.fallback;
  }

  /** Barra de progreso de lectura según el scroll */
  async onScroll(ev: CustomEvent): Promise<void> {
    const el = await this.content.getScrollElement();
    const max = el.scrollHeight - el.clientHeight;
    this.progress.set(max > 0 ? Math.min(1, ev.detail.scrollTop / max) : 0);
  }

  toggleSave(article: Article = this.article()!): void {
    const saved = this.articlesService.toggleSaved(article.id);
    this.interaction.toast(saved ? 'Guardado en tu lista de lectura' : 'Quitado de tu lista', saved ? 'success' : 'medium', saved ? 'bookmark' : 'bookmark-outline');
  }

  async share(article: Article = this.article()!): Promise<void> {
    const url = location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.summary, url });
      } else {
        await navigator.clipboard.writeText(url);
        this.interaction.toast('Enlace copiado al portapapeles', 'success', 'copy-outline');
      }
    } catch {
      /* el usuario canceló el diálogo de compartir */
    }
  }

  openMenu(): void {
    const article = this.article()!;
    this.interaction.actionSheet('Opciones del artículo', [
      { text: this.saved() ? 'Quitar de mi lista' : 'Guardar en mi lista', icon: 'bookmark-outline', handler: () => this.toggleSave(article) },
      { text: 'Compartir', icon: 'share-social-outline', handler: () => this.share(article) },
      { text: 'Copiar enlace', icon: 'copy-outline', handler: () => this.share(article) }
    ]);
  }

  slidingSave(sliding: IonItemSliding, a: Article): void {
    this.toggleSave(a);
    sliding.close();
  }

  open(a: Article): void {
    this.router.navigate(['/tabs/article', a.id]);
  }
}
