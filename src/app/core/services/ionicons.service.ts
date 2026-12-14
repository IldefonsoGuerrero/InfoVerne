import { Injectable } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  alertCircleOutline, appsOutline, archiveOutline, bookmark, bookmarkOutline, bookmarksOutline, calendarOutline,
  checkmarkDoneOutline, chevronForward, close, copyOutline, createOutline, ellipsisVertical, flash,
  helpCircleOutline, homeOutline, informationCircleOutline, logInOutline, logOutOutline, mailOpenOutline,
  megaphoneOutline, moonOutline, newspaperOutline, notificationsOutline, personCircleOutline, personOutline,
  search, settingsOutline, shareSocialOutline, timeOutline, trashOutline, home, personCircle, notifications,
  bookmarks, mailOutline, lockClosedOutline, sunnyOutline, refreshOutline
} from 'ionicons/icons';

/**
 * En Ionic standalone hay que registrar los iconos que se usan por nombre en las plantillas.
 * Registrar solo los necesarios (y no `all`) reduce mucho el tamaño final de la app.
 */
@Injectable({ providedIn: 'root' })
export class IoniconsService {
  loadIcons(): void {
    addIcons({
      alertCircleOutline, appsOutline, archiveOutline, bookmark, bookmarkOutline, bookmarksOutline, calendarOutline,
      checkmarkDoneOutline, chevronForward, close, copyOutline, createOutline, ellipsisVertical, flash,
      helpCircleOutline, homeOutline, informationCircleOutline, logInOutline, logOutOutline, mailOpenOutline,
      megaphoneOutline, moonOutline, newspaperOutline, notificationsOutline, personCircleOutline, personOutline,
      search, settingsOutline, shareSocialOutline, timeOutline, trashOutline, home, personCircle, notifications,
      bookmarks, mailOutline, lockClosedOutline, sunnyOutline, refreshOutline
    });
  }
}
