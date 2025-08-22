import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor() {}

  saveSession(infoUser: any) {
    localStorage.setItem('userInfo', JSON.stringify(infoUser));
    localStorage.setItem('active', '1');
  }
  clearSession() {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('active');
  }
  isSessionActive() {
    const active = localStorage.getItem('active');
    if (active && active == '1') {
      return true;
    } else {
      return false;
    }
  }

  getInfoUser() {
    const dataUser = localStorage.getItem('userInfo');
    if (dataUser) {
      return dataUser;
    } else {
      return null;
    }
  }
}
