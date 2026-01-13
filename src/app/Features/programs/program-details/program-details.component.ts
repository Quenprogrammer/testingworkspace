import {Component, inject, Input, OnInit} from '@angular/core';
import {Course, findCourseById} from "../programs";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";

import {NgbNav, NgbNavContent, NgbNavItem, NgbNavLink, NgbNavOutlet} from '@ng-bootstrap/ng-bootstrap';
import {TruncateTextPipe} from '../../../shared/truncate-text-pipe/truncate-text.pipe';
import {NgForOf, NgStyle} from '@angular/common';
@Component({
  selector: 'app-program-details',
  standalone: true,
  imports: [

    NgStyle,
    RouterLink,
    TruncateTextPipe,
    NgStyle,
    NgForOf,

  ],
  templateUrl: './program-details.component.html',
  styleUrl: './program-details.component.css'
})
export class ProgramDetailsComponent  {
  course: Course | null = null;
  isLoading: boolean = true;


  constructor(private route: ActivatedRoute, private router: Router) {}

  @Input()
  set id(courseId: string) {
    if (courseId) {
      const course = findCourseById(courseId);
      if (course) {
        this.course = course;
        this.isLoading = false;
      } else {
        this.router.navigateByUrl('/notfound'); // Redirect if course not found
      }
    }
  }

}
