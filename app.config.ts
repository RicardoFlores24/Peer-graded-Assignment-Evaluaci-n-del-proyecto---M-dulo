import { InjectionToken } from '@angular/core';

export const APP_CONFIG = {
  apiUrl: 'http://localhost:3000/api'
};

export const API_URL = new InjectionToken<string>('API_URL');
