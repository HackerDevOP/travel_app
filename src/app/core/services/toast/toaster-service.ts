import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  title?: string;
  message: string;
  type?: ToastType;
  duration?: number; // in ms; 0 = persistent
}

export interface ToastItem extends Required<Omit<ToastOptions, 'title'>> {
  id: string;
  title?: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  // Private writable signal, exposed as read-only
  private readonly _toasts = signal<ToastItem[]>([]);
  readonly toasts = this._toasts.asReadonly();

  show(options: ToastOptions): string {
    const id = crypto.randomUUID();
    const toast: ToastItem = {
      id,
      title: options.title,
      message: options.message,
      type: options.type ?? 'info',
      duration: options.duration ?? 4000,
    };

    this._toasts.update((current) => [...current, toast]);
    return id;
  }

  dismiss(id: string): void {
    this._toasts.update((current) => current.filter((t) => t.id !== id));
  }

  success(message: string, title?: string, duration?: number): string {
    return this.show({ message, title, type: 'success', duration });
  }

  error(message: string, title?: string, duration?: number): string {
    return this.show({ message, title, type: 'error', duration });
  }

  warning(message: string, title?: string, duration?: number): string {
    return this.show({ message, title, type: 'warning', duration });
  }

  info(message: string, title?: string, duration?: number): string {
    return this.show({ message, title, type: 'info', duration });
  }
}
