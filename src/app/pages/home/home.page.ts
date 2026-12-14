import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import type { InfiniteScrollCustomEvent, RefresherCustomEvent, SearchbarCustomEvent } from '@ionic/angular';
import {
  IonBadge, IonButton, IonButtons, IonChip, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll,
  IonInfiniteScrollContent, IonLabel, IonMenuButton, IonRefresher, IonRefresherContent, IonRow, IonSearchbar,
  IonSkeletonText, IonTitle, IonToolbar
} from '@ionic/angular/standalone';
import { Article, CATEGORIES, Category } from '../../core/models/models';
import { ArticlesService } from '../../core/services/articles.service';
import { InteractionService } from '../../core/services/interaction.service';
import { NotificationsService } from '../../core/services/notifications.service';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';

const PAGE_SIZE = 6;

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    FormsModule, RouterLink, ArticleCardComponent,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonButton, IonIcon, IonBadge,
    IonSearchbar, IonChip, IonLabel, IonGrid, IonRow, IonCol, IonRefresher, IonRefresherContent,
    IonInfiniteScroll, IonInfiniteScrollContent, IonSkeletonText
  ]
})
export class HomePage implements OnInit {
  readonly articlesService = inject(ArticlesService);
  readonly notifications = inject(NotificationsService);
  private interaction = inject(InteractionService);

  readonly categories: (Category | 'Todas')[] = ['Todas', ...CATEGORIES];
  readonly skeletons = [1, 2, 3, 4, 5, 6];

  readonly loading = signal(true);
  readonly category = signal<Category | 'Todas'>('Todas');
  readonly search = signal('');
  readonly limit = signal(PAGE_SIZE);

  readonly filtered = computed<Article[]>(() =>
    this.articlesService.filter({ search: this.search(), category: this.category() })
  );
  readonly visible = computed(() => this.filtered().slice(0, this.limit()));
  readonly hasMore = computed(() => this.limit() < this.filtered().length);

  async ngOnInit(): Promise<void> {
    await this.articlesService.fetch(); // simula la carga inicial
    this.loading.set(false);
  }

  selectCategory(cat: Category | 'Todas'): void {
    this.category.set(cat);
    this.limit.set(PAGE_SIZE);
  }

  onSearch(ev: SearchbarCustomEvent): void {
    this.search.set(ev.detail.value ?? '');
    this.limit.set(PAGE_SIZE);
  }

  async refresh(ev: RefresherCustomEvent): Promise<void> {
    await this.articlesService.fetch();
    this.limit.set(PAGE_SIZE);
    await ev.target.complete();
    this.interaction.toast('Portada actualizada', 'success', 'refresh-outline');
  }

  loadMore(ev: InfiniteScrollCustomEvent): void {
    setTimeout(() => {
      this.limit.update((l) => l + PAGE_SIZE);
      ev.target.complete();
      if (!this.hasMore()) {
        ev.target.disabled = true;
      }
    }, 500);
  }

  onToggleSave(article: Article): void {
    const saved = this.articlesService.toggleSaved(article.id);
    this.interaction.toast(saved ? 'Guardado en tu lista' : 'Quitado de tu lista', saved ? 'success' : 'medium', saved ? 'bookmark' : 'bookmark-outline');
  }

  trackId(_: number, a: Article): number {
    return a.id;
  }
}
