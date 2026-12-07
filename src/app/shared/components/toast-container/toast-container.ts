import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast/toaster-service';
import { Toast } from '../toast/toast';

@Component({
  imports: [Toast],
  selector: 'app-toast-container',
  styleUrl: './toast-container.css',
  templateUrl: './toast-container.html',
})
export class ToastContainer {
  protected readonly toastService = inject(ToastService);
}
