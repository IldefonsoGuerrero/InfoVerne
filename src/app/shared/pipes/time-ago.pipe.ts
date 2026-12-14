import { Pipe, PipeTransform } from '@angular/core';

/** Convierte una fecha ISO en un texto relativo: "hace 5 min", "hace 3 h", "ayer"... */
@Pipe({ name: 'timeAgo', standalone: true })
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | Date): string {
    const diff = Date.now() - new Date(value).getTime();
    const min = Math.floor(diff / 60_000);
    if (min < 1) { return 'ahora mismo'; }
    if (min < 60) { return `hace ${min} min`; }
    const h = Math.floor(min / 60);
    if (h < 24) { return `hace ${h} h`; }
    const d = Math.floor(h / 24);
    if (d === 1) { return 'ayer'; }
    if (d < 7) { return `hace ${d} días`; }
    return new Date(value).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }
}
