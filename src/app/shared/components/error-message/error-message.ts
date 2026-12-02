import { Component, computed, input } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-error-message',
  styleUrl: './error-message.css',
  templateUrl: './error-message.html',
})
export class ErrorMessage {
  readonly control = input.required<FieldState<unknown>>();

  protected readonly showError = computed(() => {
    const field = this.control();
    return field.invalid() && field.touched();
  });
}
