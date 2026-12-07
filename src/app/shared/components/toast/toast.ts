import { Component, DestroyRef, inject, input, output } from '@angular/core';
import { ToastItem, ToastType } from '../../../core/services/toast/toaster-service';

@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  toast = input.required<ToastItem>();
  dismiss = output<string>();

  private readonly destroyRef = inject(DestroyRef);
  private timerId?: ReturnType<typeof setTimeout>;

  readonly icons: Record<ToastType, string> = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  readonly typeStyles: Record<ToastType, string> = {
    success: 'bg-emerald-50 border-emerald-500 text-emerald-900',
    error: 'bg-rose-50 border-rose-500 text-rose-900',
    warning: 'bg-amber-50 border-amber-500 text-amber-900',
    info: 'bg-sky-50 border-sky-500 text-sky-900',
  };

  ngOnInit(): void {
    this.startTimer();
    this.destroyRef.onDestroy(() => this.pauseTimer());
  }

  startTimer(): void {
    const duration = this.toast().duration;
    if (duration === 0) return;

    this.timerId = setTimeout(() => {
      this.dismiss.emit(this.toast().id);
    }, duration);
  }

  pauseTimer(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = undefined;
    }
  }
}
