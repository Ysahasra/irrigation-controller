import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  sensorData: any = null;
  weatherData: any = null;
  irrigationStatus: any = null;
  recommendation: any = null;
  irrigationLogs: any[] = [];
  settings: any[] = [];
  loading = true;
  
  // CRUD form data
  showSettingsForm = false;
  editingSettingId: string | null = null;
  settingForm = {
    name: '',
    description: '',
    value: ''
  };

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadAllData();
    // Refresh data every 30 seconds
    setInterval(() => this.loadAllData(), 30000);
  }

  loadAllData(): void {
    this.loadSensorData();
    this.loadWeatherData();
    this.loadIrrigationStatus();
    this.loadRecommendation();
    this.loadIrrigationLogs();
    this.loadSettings();
  }
  
  loadSettings(): void {
    this.apiService.getSettings().subscribe({
      next: (data) => {
        this.settings = data;
      },
      error: (error) => console.error('Error loading settings:', error)
    });
  }

  loadSensorData(): void {
    this.apiService.getLatestSensor().subscribe({
      next: (data) => {
        this.sensorData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading sensor data:', error);
        this.loading = false;
      }
    });
  }

  loadWeatherData(): void {
    this.apiService.getCurrentWeather().subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: (error) => console.error('Error loading weather data:', error)
    });
  }

  loadIrrigationStatus(): void {
    this.apiService.getIrrigationStatus().subscribe({
      next: (data) => {
        this.irrigationStatus = data;
      },
      error: (error) => console.error('Error loading irrigation status:', error)
    });
  }

  loadRecommendation(): void {
    this.apiService.getIrrigationRecommendation().subscribe({
      next: (data) => {
        this.recommendation = data;
      },
      error: (error) => console.error('Error loading recommendation:', error)
    });
  }

  loadIrrigationLogs(): void {
    this.apiService.getIrrigationLogs().subscribe({
      next: (data) => {
        this.irrigationLogs = data;
      },
      error: (error) => console.error('Error loading logs:', error)
    });
  }

  simulateReading(): void {
    this.apiService.simulateSensor().subscribe({
      next: () => {
        this.loadAllData();
        alert('New sensor reading simulated!');
      },
      error: (error) => console.error('Error simulating:', error)
    });
  }

  toggleIrrigation(status: string): void {
    this.apiService.controlIrrigation(status, 'MANUAL').subscribe({
      next: () => {
        this.loadAllData();
        alert(`Irrigation turned ${status}!`);
      },
      error: (error) => console.error('Error controlling irrigation:', error)
    });
  }

  autoIrrigate(): void {
    const status = this.recommendation?.shouldIrrigate ? 'ON' : 'OFF';
    this.apiService.controlIrrigation(status, 'AUTO').subscribe({
      next: () => {
        this.loadAllData();
        alert(`Auto irrigation executed: ${status}`);
      },
      error: (error) => console.error('Error with auto irrigation:', error)
    });
  }

  getHumidityColor(humidity: number): string {
    if (humidity < 30) return '#f56565';
    if (humidity < 50) return '#ed8936';
    return '#48bb78';
  }

  // CRUD Operations for Settings
  openAddSettingForm(): void {
    this.showSettingsForm = true;
    this.editingSettingId = null;
    this.settingForm = { name: '', description: '', value: '' };
  }

  openEditSettingForm(setting: any): void {
    this.showSettingsForm = true;
    this.editingSettingId = setting._id;
    this.settingForm = {
      name: setting.name,
      description: setting.description,
      value: setting.value
    };
  }

  closeSettingForm(): void {
    this.showSettingsForm = false;
    this.editingSettingId = null;
    this.settingForm = { name: '', description: '', value: '' };
  }

  saveSetting(): void {
    if (this.editingSettingId) {
      // UPDATE
      this.apiService.updateSetting(this.editingSettingId, this.settingForm).subscribe({
        next: () => {
          this.loadSettings();
          this.closeSettingForm();
          alert('Setting updated successfully!');
        },
        error: (error) => {
          console.error('Error updating setting:', error);
          alert('Failed to update setting');
        }
      });
    } else {
      // CREATE
      this.apiService.createSetting(this.settingForm).subscribe({
        next: () => {
          this.loadSettings();
          this.closeSettingForm();
          alert('Setting added successfully!');
        },
        error: (error) => {
          console.error('Error creating setting:', error);
          alert('Failed to add setting');
        }
      });
    }
  }

  deleteSetting(id: string, name: string): void {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      this.apiService.deleteSetting(id).subscribe({
        next: () => {
          this.loadSettings();
          alert('Setting deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting setting:', error);
          alert('Failed to delete setting');
        }
      });
    }
  }
}
