import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Quiz } from '../../../models/quiz.model';
import { Question } from '../../../models/question.model';

@Component({
  standalone: true,
  selector: 'quiz-result',
  imports: [CommonModule],
  templateUrl: './quiz-result.html',
  styleUrls: ['./quiz-result.css']
})
export class QuizResult implements OnInit {

  quiz!: Quiz;
  answers: Record<number, string> = {};
  score = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    const quizData = localStorage.getItem('quiz');
    const answerData = localStorage.getItem('answers');

    if (!quizData || !answerData) {
      this.router.navigate(['/']);
      return;
    }

    this.quiz = JSON.parse(quizData);
    this.answers = JSON.parse(answerData);

    this.calculateScore();
  }

  calculateScore() {
    this.score = 0;

    this.quiz.questions.forEach((q: Question) => {
      const userAnswer = this.answers[q.id];

      if (!userAnswer) return;

      if (userAnswer === q.correctAnswer) {
        this.score += q.marksIfCorrect;
      } else {
        this.score -= q.negativeMark;
      }
    });
  }

  restart() {
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
