import { Injectable, inject } from '@angular/core';
import { ActionSheetButton, ActionSheetController, AlertController, LoadingController, ToastController } from '@ionic/angular/standalone';

/**
 * Centraliza el feedback al usuario: toast, alert, loading y action sheet.
 * Así los componentes no repiten configuración (buena práctica: un único punto de cambio).
 */
@Injectable({ providedIn: 'root' })
export class InteractionService {
  private toastCtrl = inject(ToastController);
  private alertCtrl = inject(AlertController);
  private loadingCtrl = inject(LoadingController);
  private actionSheetCtrl = inject(ActionSheetController);

  async toast(message: string, color: 'success' | 'danger' | 'primary' | 'warning' | 'medium' = 'primary', icon?: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      color,
      icon,
      duration: 2500,
      position: 'bottom',
      buttons: [{ icon: 'close', role: 'cancel' }]
    });
    await toast.present();
  }

  /** Diálogo de confirmación. Devuelve true si el usuario acepta. */
  async confirm(header: string, message: string, confirmText = 'Aceptar'): Promise<boolean> {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: confirmText, role: 'confirm' }
      ]
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    return role === 'confirm';
  }

  async alert(header: string, message: string): Promise<void> {
    const alert = await this.alertCtrl.create({ header, message, buttons: ['Vale'] });
    await alert.present();
  }

  /** Muestra un loading mientras se resuelve la promesa. */
  async withLoading<T>(task: Promise<T>, message = 'Cargando...'): Promise<T> {
    const loading = await this.loadingCtrl.create({ message, spinner: 'crescent' });
    await loading.present();
    try {
      return await task;
    } finally {
      await loading.dismiss();
    }
  }

  async actionSheet(header: string, buttons: ActionSheetButton[]): Promise<void> {
    const sheet = await this.actionSheetCtrl.create({
      header,
      buttons: [...buttons, { text: 'Cancelar', role: 'cancel', icon: 'close' }]
    });
    await sheet.present();
  }
}
