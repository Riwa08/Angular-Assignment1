import { Routes } from '@angular/router';
import { QuizSelection } from './core/features/quiz/quiz-selection/quiz-selection';
import { QuizPlayer } from './core/features/quiz/quiz-player/quiz-player';
import { QuizResult } from './core/features/quiz/quiz-result/quiz-result';

export const routes: Routes = [
  { path: '', component: QuizSelection },
  { path: 'play', component: QuizPlayer },
  { path: 'result', component: QuizResult }
];
