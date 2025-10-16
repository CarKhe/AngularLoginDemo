import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({providedIn: 'root'})
export class AuthService{
  private localStorageUserItem: string = 'user';
  private users = [
    {email: 'admin@test.com',password: '1234', role:'admin'},
    {email: 'user@test.com',password: '1234', role:'user'}
  ];
  private currentUser: any = null;
  
  constructor(private router: Router){}

  login(email:string, password: string):boolean{
    const user = this.users.find(u => u.email == email && u.password==password);
    if(user){
      this.currentUser = user;
      localStorage.setItem(this.localStorageUserItem, JSON.stringify(user));
      if(user.role == 'admin') this.router.navigate(['/admin']);
      else this.router.navigate(['/user']);
    }
    return false;
  }

  logout():void{
    this.currentUser = null;
    localStorage.removeItem(this.localStorageUserItem);
    this.router.navigate(['/login']);
  }

  getUser(){
    if(!this.currentUser){
      const user = localStorage.getItem(this.localStorageUserItem);
      if(user) this.currentUser = JSON.parse(user);
    }
    return this.currentUser;
  }

  isAuthenticated():boolean{
    return !!this.getUser();
  }

  hasRole(role:string):boolean{
    const user = this.getUser();
    return user && user.role === role;
  }
}
