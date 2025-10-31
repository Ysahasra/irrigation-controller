import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // Sensor APIs
  getLatestSensor(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sensors/latest`);
  }

  getSensorHistory(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sensors/history`);
  }

  simulateSensor(): Observable<any> {
    return this.http.post(`${this.baseUrl}/sensors/simulate`, {});
  }

  // Weather APIs
  getCurrentWeather(): Observable<any> {
    return this.http.get(`${this.baseUrl}/weather/current`);
  }

  getWeatherForecast(): Observable<any> {
    return this.http.get(`${this.baseUrl}/weather/forecast`);
  }

  // Irrigation APIs
  getIrrigationStatus(): Observable<any> {
    return this.http.get(`${this.baseUrl}/irrigation/status`);
  }

  getIrrigationRecommendation(): Observable<any> {
    return this.http.get(`${this.baseUrl}/irrigation/recommendation`);
  }

  controlIrrigation(status: string, mode: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/irrigation/control`, { status, mode });
  }

  getIrrigationLogs(): Observable<any> {
    return this.http.get(`${this.baseUrl}/irrigation/logs`);
  }

  // Settings APIs (CRUD)
  getSettings(): Observable<any> {
    return this.http.get(`${this.baseUrl}/settings`);
  }

  getSetting(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/settings/${id}`);
  }

  createSetting(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/settings`, data);
  }

  updateSetting(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/settings/${id}`, data);
  }

  deleteSetting(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/settings/${id}`);
  }
}
