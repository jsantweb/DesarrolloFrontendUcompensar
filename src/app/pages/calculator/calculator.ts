import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';

@Component({
  selector: 'app-calculator',
  imports: [ReactiveFormsModule],
  templateUrl: './calculator.html',
  styleUrls: ['./calculator.scss']
})
export class Calculator {
  private readonly fb = inject(FormBuilder);

  protected calculatorForm = this.fb.group({
    num1: [0],
    num2: [0],
    operation: ['add']
  });

  // Convert the form's valueChanges observable to a signal
  private formValues = toSignal(
    this.calculatorForm.valueChanges.pipe(startWith(this.calculatorForm.value))
  );

  protected setOperation(operation: string): void {
    this.calculatorForm.patchValue({ operation });
  }

  protected result = computed(() => {
    // Read the values from the new signal
    const values = this.formValues();
    if (!values) {
      return 0;
    }

    const n1 = values.num1 ?? 0;
    const n2 = values.num2 ?? 0;

    switch (values.operation) {
      case 'add':
        return n1 + n2;
      case 'subtract':
        return n1 - n2;
      case 'multiply':
        return n1 * n2;
      case 'divide':
        return n2 !== 0 ? n1 / n2 : 'Error: División por cero';
      default:
        return 0;
    }
  });
}