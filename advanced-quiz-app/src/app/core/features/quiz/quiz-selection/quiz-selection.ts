import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../../services/quiz.service';
import { Quiz } from '../../../models/quiz.model';

@Component({
  standalone: true,
  selector: 'quiz-selection',
  imports: [CommonModule, FormsModule],
  templateUrl: './quiz-selection.html',
  styleUrls: ['./quiz-selection.css']
})
export class QuizSelection implements OnInit {

  quizzes: Quiz[] = [];
  selected?: Quiz;
  countdown = 0;
  starting = false;

  constructor(
    private quizService: QuizService,
    private router: Router
  ) {}

  ngOnInit() {
    this.quizService.getQuizzes().subscribe((q: Quiz[]) => {
      this.quizzes = q;
    });
  }

  start() {
    if (!this.selected) return;

    this.starting = true;
    this.countdown = 3;

    const timer = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(timer);
        localStorage.setItem('quiz', JSON.stringify(this.selected));
        this.router.navigate(['/play']);
      }
    }, 1000);
  }
}
