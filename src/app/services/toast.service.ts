import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  readonly message = signal<string | null>(null);
  private timeoutId?: number;

  show(message: string, duration: number = 3000): void {
    // Muestra el mensaje
    this.message.set(message);

    // Si ya hay un timeout pendiente, lo limpia para resetear el timer
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    // Oculta el mensaje después de la duración especificada
    this.timeoutId = window.setTimeout(() => {
      this.message.set(null);
    }, duration);
  }
}
