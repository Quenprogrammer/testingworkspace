import {Component, input} from '@angular/core';
import {Course} from '../programs';
import {TruncateTextPipe} from '../../../shared/truncate-text-pipe/truncate-text.pipe';
import {RouterLink} from '@angular/router';

@Component({
    selector: 'app-program-card',
    standalone: true,
  imports: [
    TruncateTextPipe,
    RouterLink
  ],
    templateUrl: './program-card.component.html',
    styleUrl: './program-card.component.css'
})
export class ProgramCardComponent {
  course = input.required<Course>();
}
