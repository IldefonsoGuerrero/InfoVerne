import { Pipe, PipeTransform } from '@angular/core';

/** "Lucía Márquez" -> "LM" (para el avatar cuando no hay foto) */
@Pipe({ name: 'initials', standalone: true })
export class InitialsPipe implements PipeTransform {
  transform(name: string | undefined | null): string {
    if (!name) { return '?'; }
    return name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('');
  }
}
