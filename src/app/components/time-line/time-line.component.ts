import { Component, effect, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../core/services/posts.service';
import { Iposts } from '../../core/interface/iposts';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { CommentsComponent } from "../../shared/UI/comments/comments.component";
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-time-line',
  standalone: true,
  imports: [NgIf, DatePipe, CommentsComponent , RouterLink , FormsModule , NgFor],
  templateUrl: './time-line.component.html',
  styleUrl: './time-line.component.scss'
})
export class TimeLineComponent implements OnInit  {
 private readonly _PostsService = inject(PostsService);
 PostList : WritableSignal<Iposts[]> = signal([]);
 PostSubscription !: Subscription
 private readonly _ToastrService = inject(ToastrService);
 private readonly _NgxSpinnerService = inject(NgxSpinnerService);
 SaveFile! : File ;
 content : string = '';
 currentPage = signal(1);
paginationInfo = signal<any>(null);
ngOnInit(): void {

  this.getallPosts()
  }

  getallPosts(page: number = 1){
    this._NgxSpinnerService.show('loading-1');

    this.PostSubscription=  this._PostsService.GetAllPost(page).subscribe({
        next :(res)=>{
    //console.log('All Post' , res.posts);
    this.PostList.set(res.posts);
    this.paginationInfo.set(res.paginationInfo);
        this.currentPage.set(res.paginationInfo.currentPage);
        this._NgxSpinnerService.hide('loading-1');
    console.log('All Post TimeLine : ' , this.PostList());
    console.log('Requesting page:', page);
  
        },
        error:(err)=>{
          console.log(err)
        }
      })
    
   
  }
  
// ******* Create Post 
changeImage(e :Event){
console.log(e.target);
const InputImage = e.target as HTMLInputElement ; // event type handle type script
if(InputImage.files && InputImage.files.length > 0 ){ // check first find image or no
  console.log(InputImage.files[0]);
  this.SaveFile = InputImage.files[0]
}
}

CreatePost(){
  const formdata = new FormData();
  formdata.append('body' , this.content);
  formdata.append('image' , this.SaveFile);
  this._PostsService.GetCreatePost(formdata).subscribe({
    next:(res)=>{
console.log(res);
this.getallPosts();
if(res.message == "success"){
  document.getElementById('closeBtn')?.click();
setTimeout(() => {
  this._ToastrService.success('The post has been published successfully.')
}, 1000);

}
    }
  })
}
getPages(): number[] {
  const pages: number[] = [];
  const total = this.paginationInfo()?.numberOfPages || 1;
  const current = this.currentPage();

  const start = Math.max(1, current - 2);
  const end = Math.min(total, current + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
}
ngOnDestroy(): void {
    this.PostSubscription.unsubscribe();
  
}
}


