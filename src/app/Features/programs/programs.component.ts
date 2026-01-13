import {RouterLink} from '@angular/router';
import { ProgramCardComponent } from './program-card/program-card.component';
import { allPrograms, Course } from "./programs";
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import { interval } from 'rxjs';
import {NgOptimizedImage} from "@angular/common";

import {Component, ElementRef, AfterViewInit, ViewChild, OnInit} from '@angular/core';
import Typed from 'typed.js';
@Component({
  selector: 'app-programs',
  standalone: true,
  imports: [
    ProgramCardComponent,
    NgForOf, RouterLink,

  ],
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.css'] // Corrected from styleUrl to styleUrls
})
export class ProgramsComponent implements AfterViewInit,OnInit {
  imageUrls: string[] = [
    'BAF/hero/14.jpg',
    'BAF/hero/13.jpg',
    'BAF/project/1.jpg',
    'BAF/project/2.jpg',
    'BAF/project/3.jpg',

    'BAF/1.jpg',
    'BAF/2.jpg',
    'BAF/3.jpg',
    'BAF/4.jpg',
    'BAF/5.jpg',
    'BAF/6.jpg',
    'BAF/7.jpg',
    'BAF/8.jpg',
    'BAF/9.jpg',
    'BAF/10.jpg',

  ];
  randomImageUrl!: string;

  constructor() { }
  ngOnInit(): void {
    this.setRandomImage();
    // Change image every 10 seconds
    interval(3000).subscribe(() => {
      this.setRandomImage();
    });
  }

  setRandomImage(): void {
    const randomIndex = Math.floor(Math.random() * this.imageUrls.length);
    this.randomImageUrl = this.imageUrls[randomIndex];
  }

  coursesList: Course[] = allPrograms;
  course: Course | undefined; // Declare course property for detailed view

  // Optional: Method to select a course (e.g., when a user clicks on a program card)
  selectCourse(selectedCourse: Course): void {
    this.course = selectedCourse; // Set the selected course to display its details
  }

  // Define the trackBy function to improve performance
  trackByCourseName(index: number, course: Course): string {
    return course.name; // or any unique identifier (e.g., course.id)
  }

  ngAfterViewInit(): void {
    const options = {
      strings: [
        "Muhimman Darussa na Qur’ani",
        "Tsarkakakken Tarbiyya ta Addini",
        "Fahimtar Hadisai da Tafsiri",
        "Ingantaccen Ilimin Islamiyya",
        "Shiryayyun Dalibai Masu Ladabi",
        "Karfafa Hangen Addini da Rayuwa",
        "Tarbiyyar Zamani bisa Addini",
        "Neman Ilimi da Tsoron Allah",
        "Rayuwa Bisa Alkur’ani da Sunnah",
        "Gina Al’umma Mai Kyakkyawan Halayya"
      ],
      typeSpeed: 120,
      backSpeed: 100,
      loop: true,
    };

    new Typed('.js-typedjs', options);
  }

}
