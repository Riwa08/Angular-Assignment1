import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';

import { Quiz } from '../../../models/quiz.model';
import { McqQuestion } from '../questions/mcq-question/mcq-question';
import { TextQuestion } from '../questions/text-question/text-question';

@Component({
  standalone: true,
  selector: 'quiz-player',
  imports: [CommonModule, McqQuestion, TextQuestion],
  templateUrl: './quiz-player.html',
  styleUrls: ['./quiz-player.css']
})
export class QuizPlayer implements OnInit, OnDestroy {

  quiz!: Quiz;
  index = 0;
  answers: Record<number, string> = {};

  timeLeft = 60;
  timerSub!: Subscription;

  timeUp = false; // ✅ THIS IS REQUIRED

  constructor(
    private router: Router,
    private zone: NgZone
  ) {}

  ngOnInit() {
    const data = localStorage.getItem('quiz');
    if (!data) {
      this.router.navigate(['/']);
      return;
    }

    this.quiz = JSON.parse(data);

    this.zone.run(() => {
      this.timerSub = interval(1000).subscribe(() => {
        this.timeLeft--;

        if (this.timeLeft <= 0) {
          this.timeUp = true;
          this.finish();
        }
      });
    });
  }

  saveAnswer(value: string) {
    if (this.timeUp) return;
    this.answers[this.quiz.questions[this.index].id] = value;
  }

  next() {
    if (this.timeUp) return;

    if (this.index < this.quiz.questions.length - 1) {
      this.index++;
    } else {
      this.finish();
    }
  }

  finish() {
    this.timerSub?.unsubscribe();
    localStorage.setItem('answers', JSON.stringify(this.answers));
    localStorage.setItem('timeUp', this.timeUp ? 'yes' : 'no');
    this.router.navigate(['/result']);
  }

  ngOnDestroy() {
    this.timerSub?.unsubscribe();
  }
}
