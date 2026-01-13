import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgForOf } from '@angular/common';

import { socialMedia } from '../../SiteContent/ContactUs';
import { allPrograms, Course } from '../../Features/programs/programs';
import {socials} from '../../SiteContent/aboutUs';


@Component({
  selector: 'app-footer',
  standalone: true, // ✅ Required for `imports` to work
  imports: [
    RouterLink,
    RouterLinkActive,
    NgForOf,
    NgForOf,
  ],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'] // ✅ should be `styleUrls`, not `styleUrl`
})
export class FooterComponent {

  constructor(public router: Router) {}

  hiddenRoutes: string[] = ['/portal', '/staff-login', '/student-login', '/fees-and-charges'];

  isFooterHidden(): boolean {
    return this.hiddenRoutes.includes(this.router.url);
  }

  trackByCourseName(index: number, course: Course): string {
    return course.name;
  }

  protected readonly allPrograms = allPrograms;
  protected readonly socials = socials;
}
