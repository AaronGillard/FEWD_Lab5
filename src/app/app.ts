import { Component, OnInit } from '@angular/core';
import { Data, RouterOutlet } from '@angular/router';
//Creates data services
import { ServicesDataService } from './services-data-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
//Creates async methods to fetch data from API, updates on change
export class App implements OnInit {
  students:any[]=[];
  weather:any[]=[];
  constructor(private dataService:ServicesDataService){}

  ngOnInit(): void {
    this.dataService.GetStudentData().subscribe(
      (data)=>{
        this.students = data.students;
        console.log(this.students);
      }
    );

    this.dataService.GetWeatherData().subscribe(
      (data)=>{
        this.weather = data.weather;
        console.log(this.weather);
      }
    );
  }
}

