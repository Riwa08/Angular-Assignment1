import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Question } from '../../../../models/question.model';

@Component({
  standalone: true,
  selector: 'text-question',
  imports: [CommonModule, FormsModule],
  templateUrl: './text-question.html'
})
export class TextQuestion {
  @Input() question!: Question;
  @Output() answer = new EventEmitter<string>();

  value = '';

  emit() {
    this.answer.emit(this.value);
  }
}
