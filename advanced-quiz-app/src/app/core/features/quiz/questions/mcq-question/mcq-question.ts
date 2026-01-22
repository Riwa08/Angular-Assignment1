import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Question } from '../../../../models/question.model';

@Component({
  standalone: true,
  selector: 'mcq-question',
  imports: [CommonModule, FormsModule],
  templateUrl: './mcq-question.html'
})
export class McqQuestion {
  @Input() question!: Question;
  @Output() answer = new EventEmitter<string>();

  selected = '';

  onSelect() {
    this.answer.emit(this.selected);
  }
}
