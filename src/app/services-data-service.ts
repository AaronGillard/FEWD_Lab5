import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
//Data services class pulls back data from an API
export class ServicesDataService {
  constructor(private httpClient:HttpClient){}

  //Gets data from students API from JsonBlob
  GetStudentData():Observable<any>{
    return this.httpClient.get('https://api.jsonblob.com/019cb856-e8ec-728d-bec6-201aa315eb3b')
  }

  //Gets data from OpenWeather on current forecasts
  GetWeatherData():Observable<any>{
return this.httpClient.get('https://api.openweathermap.org/data/2.5/weather?q=Galway&appid=6a66416403ed8e5e6e762cb8c261f303')
  }
}
