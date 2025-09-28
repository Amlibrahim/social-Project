import { fileURLToPath } from 'node:url';
import { AfterViewInit, Component, CSP_NONCE, ElementRef, inject, signal, ViewChild, WritableSignal } from '@angular/core';
import { PostsService } from '../../core/services/posts.service';
import { UsersService } from '../../core/services/users.service';
import { Iposts } from '../../core/interface/iposts';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { CommentsComponent } from '../../shared/UI/comments/comments.component';
import { Console } from 'console';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { Iuser } from '../../core/interface/iuser';
import { StickySidebarDirectiveDirective } from '../../sticky-sidebar.directive.directive';
import { StickySidebarDirective } from '../../core/directive/sticky-sidebar.directive.directive';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [NgIf, RouterLink , DatePipe , CommentsComponent , FormsModule , CommonModule, StickySidebarDirective],
  templateUrl: './my-profile.component.html',
  styleUrl: './my-profile.component.scss'
})
export class MyProfileComponent   {
private readonly _PostsService = inject(PostsService);
private readonly _UsersService= inject(UsersService);
MyPostList : WritableSignal<Iposts[]> = signal([]);
private readonly _ToastrService = inject(ToastrService);
private readonly _NgxSpinnerService = inject(NgxSpinnerService);
dataUser :Iuser = {} as Iuser
 SaveFile! : File ;
 SaveImgProfile ! : File
 content : string = '';
 isEdit: boolean = false; // Flag to check if we're editing
editPostId: string | null = null; // Store the post ID for editing
imageUrl: string | ArrayBuffer | null = '../../../assets/image/1.jpg';

@ViewChild('sidebar', { static: false }) sidebar!: ElementRef;

ngOnInit(): void {
  this._NgxSpinnerService.show()
 this.GetMyPost();
 this.GetUserData()
}
GetMyPost(){
  this._NgxSpinnerService.show('loading-1')
  this._PostsService.GetUserPosts().subscribe({
    next:(res)=>{
console.log('My Posts' , res);
this.MyPostList.set(res.posts.reverse());
this._NgxSpinnerService.hide('loading-1')


    }
  })
}
// info data aside nav
GetUserData(){
this._UsersService.GetLoggedUserData().subscribe({
  next:(res)=>{
console.log('User Data : ' , res.user);
this.dataUser = res.user
  }
})
}
changeImage(e :Event){
  console.log(e.target);
  const InputImage = e.target as HTMLInputElement ; // event type handle type script
  if(InputImage.files && InputImage.files.length > 0 ){ // check first find image or no
    console.log(InputImage.files[0]);
    this.SaveFile = InputImage.files[0]
  }
  }
  SetProfileImage(e : Event){
const imgprofile = e.target as HTMLInputElement;
if(imgprofile.files && imgprofile.files?.length > 0){
console.log(imgprofile.files[0]);
const reader = new FileReader();
      reader.onload = () => {
        this.imageUrl = reader.result;
      };
      reader.readAsDataURL(imgprofile.files[0]);
this.SaveImgProfile = imgprofile.files[0]
}
  }
  uploadImgProfile(){
    const FD = new FormData();
    FD.append('photo' , this.SaveImgProfile);
    this._UsersService.GetuploadProfilePhoto(FD).subscribe({
      next:(res)=>{
        console.log(res);
        document.getElementById('closeBtn2')?.click();
       this.GetUserData();
      this.GetMyPost() 
      }
    })
  }
// Delete MY post
DeletePost(id : string){
  console.log(id);
  this._PostsService.GetDeletePost(id).subscribe({
    next:(res)=>{
console.log('Delete Post : ' , res);
this.GetMyPost()
    }
  })
}
openModal(post?: any) {
  if (post) {
    // Editing existing post
    this.isEdit = true;
    this.editPostId = post._id; // Assuming post has _id
    this.content = post.body;
    
  } else {
    // Creating new post
    this.isEdit = false;
    this.editPostId = null;
    this.content = '';

  }
}

submitPost() {
  const formData = new FormData();
  formData.append('body', this.content);
  if (this.SaveFile) {
    formData.append('image', this.SaveFile);
  }
  if (this.isEdit && this.editPostId) {
    // Edit Post
    this._PostsService.GetUpdatePost(this.editPostId, formData).subscribe({
      next: (res) => {
        console.log(res);
        if (res.message == "success") {
          document.getElementById('closeBtn')?.click();
          this._ToastrService.success('Post updated successfully.');
          this.GetMyPost();
        }
      }
    });
  } else {
    // Create Post
    this._PostsService.GetCreatePost(formData).subscribe({
      next: (res) => {
        console.log(res);
        if (res.message == "success") {
          document.getElementById('closeBtn')?.click();
          this._ToastrService.success('The post has been published successfully.');
          this.GetMyPost();
        }
      }
    });
  }
}

}
