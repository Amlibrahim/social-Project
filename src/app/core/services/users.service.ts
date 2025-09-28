import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
private readonly _HttpClient = inject(HttpClient);
private readonly _Router = inject(Router);
UserData : WritableSignal<any> = signal(null);
ImageProfile : WritableSignal<string> = signal('./assets/image/a.jpg')
Getsignup(data : object):Observable<any>{
  return this._HttpClient.post(`${enviroment.baseurl}/users/signup` , data)
}
GetsignIn(data : object):Observable<any>{
  return this._HttpClient.post(`${enviroment.baseurl}/users/signin` , data)
}
SavaDataUser(){
  
  if (localStorage.getItem('SocialToken') !== null) {  // found user
    this.UserData.set(jwtDecode(localStorage.getItem('SocialToken')!))
    console.log('User Data : ', this.UserData())
  }
}



GetUser(){
  return this.UserData();
}
GetchangePassword(data : object):Observable<any>{
  return this._HttpClient.patch(`${enviroment.baseurl}/users/change-password` , data)
}
GetuploadProfilePhoto(data : object):Observable<any>{
  return this._HttpClient.put(`${enviroment.baseurl}/users/upload-photo` , data)
}
GetLoggedUserData():Observable<any>{
  return this._HttpClient.get(`${enviroment.baseurl}/users/profile-data` )
}
getLogOut(){
localStorage.removeItem('SocialToken');
this.UserData.set(null);
this._Router.navigate(['/login'])
}
}
