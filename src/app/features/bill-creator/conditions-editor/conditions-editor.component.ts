import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { type BillFormGroup, createConditionControl } from '../../../core/forms/bill-form';
import {
  conditionValueFromInput,
  displayedCondition,
} from '../../../core/utils/conditions';

@Component({
  selector: 'app-conditions-editor',
  imports: [ReactiveFormsModule],
  templateUrl: './conditions-editor.component.html',
  styleUrl: './conditions-editor.component.scss',
})
export class ConditionsEditor {
  readonly form = input.required<BillFormGroup>();

  protected conditions() {
    return this.form().controls.conditions;
  }

  protected customerName(): string {
    return this.form().controls.customerName.value;
  }

  protected displayed(index: number): string {
    return displayedCondition(this.conditions().at(index).value, index, this.customerName());
  }

  protected onInput(index: number, value: string): void {
    this.conditions()
      .at(index)
      .setValue(conditionValueFromInput(index, value, this.customerName()));
  }

  protected add(): void {
    this.conditions().push(createConditionControl(''));
  }

  protected remove(index: number): void {
    this.conditions().removeAt(index);
  }
}
