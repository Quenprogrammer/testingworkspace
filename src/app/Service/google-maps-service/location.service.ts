import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { catchError, map, Observable, throwError } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(private http: HttpClient) {}

  private apiKey = 'AIzaSyBrDgzY-kGH-Pip_MgSQDy9Vs-fhJdBwU0';
  private apiUrl = 'https://maps.googleapis.com/maps/api/geocode/json';

  getCoordinatesFromPlaceId(placeId: string): Observable<any> {
    const url = `${this.apiUrl}?place_id=${placeId}&key=${this.apiKey}`;

    return this.http.get(url).pipe(
      map((response: any) => {
        console.log(response);
        if (response.status === 'OK') {
          return {
            lat: response.results[0].geometry.location.lat,
            lng: response.results[0].geometry.location.lng
          };
        } else {
          throw new Error('Error getting coordinates');
        }
      }),
      catchError(error => {
        // Handle the error appropriately
        console.error(error);
        return throwError('Error retrieving coordinates from Google Maps API.');
      })
    );
  }
}
