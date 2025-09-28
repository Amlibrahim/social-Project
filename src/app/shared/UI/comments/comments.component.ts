import { User } from './../../../core/interface/iposts';
import { Component, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { CommentsService } from '../../../core/services/comments.service';
import { Icomments } from '../../../core/interface/icomments';
import { NgClass, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UsersService } from '../../../core/services/users.service';
import { Iuser } from '../../../core/interface/iuser';

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [NgIf , ReactiveFormsModule , NgClass],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss'
})
export class CommentsComponent implements OnInit{
  private readonly _CommentsService = inject(CommentsService);
  private readonly _Fb = inject(FormBuilder);
  private readonly _UsersService = inject(UsersService);


  @Input({required:true}) PostId !:string;
  commentList :WritableSignal<Icomments[]> = signal([]);
  CommentForm !: FormGroup ;
  userId :string ='' ;
  infoUser !: Iuser;
  userData: any;
localstorage: any;
ngOnInit(): void {
  this.CommentForm= this._Fb.group({
    content   : [null],
    post    : [this.PostId ?? null ] // @input property out ngonit return undefined
  })

  this.GetAllComments()
  this._UsersService.SavaDataUser();
  this.userData = this._UsersService.GetUser();
  console.log(this.userData.user)
  if(localStorage.getItem('SocialToken') !==null){
this.userId = this.userData.user;
  }
 console.log('User Id :' , this.userId)
}
defaultImage = './assets/image/a.jpg';
setDefaultImage(event: Event) {
  (event.target as HTMLImageElement).src = this.defaultImage;
}

GetAllComments(){
  this._CommentsService.GetPostComment(this.PostId).subscribe({
    next:(res)=>{

this.commentList.set(res.comments);
console.log('Comments :' ,  this.PostId , this.commentList() );
    }
  })
}
DeleteComment(id:string){
  console.log('Comment ID :' , id);
this._CommentsService.GetDeleteComment(id).subscribe({
  next:(res)=>{
console.log(res);
this.GetAllComments()
  }
})
}
isEdit : boolean = false ;
EditCommentId : string | null = null
EditComment(comment : any){
  this.isEdit = true ;
  //console.log('edit comment');
 this.EditCommentId = comment._id;
 // console.log(this.EditCommentId )
  // this.CommentForm.get('content')?.setValue(comment.content);
   this.CommentForm.patchValue({ content: comment.content });


}
PostComment(){
  
  if(this.isEdit && this.EditCommentId ){
    console.log('edit ff : ' , this.isEdit , this.EditCommentId)
    // Edit Comment
    this.CommentForm.removeControl('post');
    this._CommentsService.GetUpateComment(this.EditCommentId , this.CommentForm.value).subscribe({
next:(res)=>{
  console.log('Edited:', res);
  this.resetForm();
 this.GetAllComments();


},
error:(err)=>{
console.log(err)
}
    })

  }else{
    
     this._CommentsService.GetCreateComment(this.CommentForm.value).subscribe({
      next:(res)=>{
  console.log('Create :', res);
  this.commentList.set(res.comments)
    this.resetForm();

    
      }
    }) 
      console.log('Create Response')
  }
  
}
resetForm(){
  this.isEdit = false ;
  console.log('Create comment');
  this.EditCommentId = null ;
  //this.CommentForm.get('content')?.reset()
  this.CommentForm.reset({ content: '', post: this.PostId });
}
}
