import { Component, computed, inject, OnInit, Signal } from '@angular/core';
import { UsersService } from '../../core/services/users.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Iuser } from '../../core/interface/iuser';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit{
 _UsersService = inject(UsersService);
 UserProfileImage:Signal<string >=computed(()=>this._UsersService.ImageProfile())
dataUser :Iuser = {} as Iuser
ngOnInit(): void {
  this._UsersService.GetLoggedUserData().subscribe({
    next:(res)=>{
console.log('User Data Navbar: ' , res.user);
const x = this._UsersService.ImageProfile.set(res.user.photo);
this.dataUser = res.user;
console.log('image : ' , this.UserProfileImage())
 
    }
  })

}

}
