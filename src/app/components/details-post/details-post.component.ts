import { ActivatedRoute } from '@angular/router';
import { PostsService } from './../../core/services/posts.service';
import { Component, inject, OnInit, signal, WritableSignal, OnDestroy } from '@angular/core';
import { Iposts } from '../../core/interface/iposts';
import { DatePipe, NgIf } from '@angular/common';
import { CommentsComponent } from "../../shared/UI/comments/comments.component";
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-details-post',
  standalone: true,
  imports: [DatePipe, NgIf, CommentsComponent],
  templateUrl: './details-post.component.html',
  styleUrl: './details-post.component.scss'
})
export class DetailsPostComponent implements OnInit{
private readonly _PostsService = inject(PostsService);
private readonly _ActivatedRoute = inject(ActivatedRoute);
PostDetils : WritableSignal<Iposts>= signal({ } as Iposts)
PostId : string | null= '' ;
postDetailsSubscription !: Subscription
ngOnInit(): void {
  this._ActivatedRoute.paramMap.subscribe({
    next:(param)=>{
      this.PostId = param.get('id');
console.log('IdPost : ' , this.PostId)
    }
  })
 this.postDetailsSubscription = this._PostsService.GetSinglePost(this.PostId).subscribe({
next :(res)=>{
console.log(res.post);
this.PostDetils.set(res.post)
},
error:(error)=>{
console.log(error)
}
  })
}
OnDestroy(){
  this.postDetailsSubscription.unsubscribe()
}
}
