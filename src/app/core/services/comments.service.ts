import { PostsService } from './posts.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class CommentsService {
private readonly _HttpClient = inject(HttpClient);
getAuthHeaders() {
  const token = localStorage.getItem('SocialToken'); // أو استخدم أي طريقة لحفظ التوكن
  return new HttpHeaders({
    Authorization: `Bearer ${token}` // أضف التوكن هنا
  });
}
GetCreateComment(data : object):Observable<any>{
  return this._HttpClient.post(`${enviroment.baseurl}/comments` , data)
}
GetPostComment(PostId : string):Observable<any>{
  return this._HttpClient.get(`${enviroment.baseurl}/posts/${PostId}/comments`)
}
GetUpateComment(CommentId : string , data : object):Observable<any>{
  return this._HttpClient.put(`${enviroment.baseurl}/comments/${CommentId}` , data ,
    {
      headers: this.getAuthHeaders()
    }
  )
}
GetDeleteComment(CommentId : string ):Observable<any>{
  return this._HttpClient.delete(`${enviroment.baseurl}/comments/${CommentId}`)
}
} 