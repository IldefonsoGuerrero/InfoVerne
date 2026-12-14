import { Injectable, computed, inject, signal } from '@angular/core';
import { ARTICLES } from '../data/articles.data';
import { Article, Category } from '../models/models';
import { StorageService } from './storage.service';

const SAVED_KEY = 'iv_saved';

export interface ArticleQuery {
  search?: string;
  category?: Category | 'Todas';
}

@Injectable({ providedIn: 'root' })
export class ArticlesService {
  private storage = inject(StorageService);

  private readonly all: Article[] = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

  /** Ids de artículos guardados en "Mi lista" */
  readonly savedIds = signal<number[]>(this.storage.get<number[]>(SAVED_KEY, []));
  readonly savedArticles = computed(() => this.savedIds().map((id) => this.getById(id)).filter((a): a is Article => !!a));

  /** Simula una petición HTTP con latencia. */
  async fetch(query: ArticleQuery = {}): Promise<Article[]> {
    await new Promise((r) => setTimeout(r, 450));
    return this.filter(query);
  }

  filter({ search, category }: ArticleQuery): Article[] {
    const term = (search ?? '').trim().toLowerCase();
    return this.all.filter((a) => {
      const byCat = !category || category === 'Todas' || a.category === category;
      const byText = !term || a.title.toLowerCase().includes(term) || a.summary.toLowerCase().includes(term);
      return byCat && byText;
    });
  }

  getById(id: number): Article | undefined {
    return this.all.find((a) => a.id === id);
  }

  related(article: Article, max = 3): Article[] {
    return this.all.filter((a) => a.id !== article.id && a.category === article.category).slice(0, max);
  }

  isSaved(id: number): boolean {
    return this.savedIds().includes(id);
  }

  /** Alterna guardado. Devuelve el nuevo estado (true = guardado). */
  toggleSaved(id: number): boolean {
    const exists = this.isSaved(id);
    const next = exists ? this.savedIds().filter((x) => x !== id) : [id, ...this.savedIds()];
    this.savedIds.set(next);
    this.storage.set(SAVED_KEY, next);
    return !exists;
  }

  removeSaved(id: number): void {
    if (this.isSaved(id)) {
      this.toggleSaved(id);
    }
  }
}
