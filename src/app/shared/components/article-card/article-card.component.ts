import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { Article } from '../../../core/models/models';

@Component({
  selector: 'app-article-card',
  standalone: true,
  templateUrl: './article-card.component.html',
  styleUrls: ['./article-card.component.scss'],
  imports: [RouterLink, DatePipe, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonChip, IonLabel, IonButton, IonIcon]
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: Article;
  @Input() saved = false;
  @Input() featured = false;
  @Output() toggleSave = new EventEmitter<Article>();

  readonly fallback = 'assets/images/default.webp';

  get image(): string {
    return `https://picsum.photos/seed/${this.article.imageSeed}/900/500`;
  }

  onImgError(ev: Event): void {
    (ev.target as HTMLImageElement).src = this.fallback;
  }

  onSave(ev: Event): void {
    ev.preventDefault();
    ev.stopPropagation();
    this.toggleSave.emit(this.article);
  }
}
