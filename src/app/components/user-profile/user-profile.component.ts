import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../core/services/posts.service';
import { UsersService } from '../../core/services/users.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent implements OnInit{
private readonly _PostsService = inject(PostsService);
private readonly _UsersService= inject(UsersService);

ngOnInit(): void {
  this._PostsService.GetUserPosts().subscribe({
    next:(res)=>{
console.log(res)
    }
  })

  this._UsersService.GetLoggedUserData().subscribe({
    next:(res)=>{
console.log('User : ' , res)
    }
  })
}
}
