import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
private _HttpClient= inject(HttpClient);
GetCreatePost(data : object):Observable<any>{
  return this._HttpClient.post(`${enviroment.baseurl}/posts` , data)
}
GetAllPost(page: number = 1, limit: number = 10):Observable<any>{
  return this._HttpClient.get(`${enviroment.baseurl}/posts?page=${page}&limit=${limit}`)
}
GetUserPosts():Observable<any>{
  return this._HttpClient.get(`${enviroment.baseurl}/users/664bcf3e33da217c4af21f00/posts`)
}
GetSinglePost(PostId:string | null):Observable<any>{
  return this._HttpClient.get(`${enviroment.baseurl}/posts/${PostId}`)
}
GetUpdatePost(PostId:string , data : Object):Observable<any>{
  return this._HttpClient.put(`${enviroment.baseurl}/posts/${PostId}` , data)
}
GetDeletePost(PostId:string ):Observable<any>{
  return this._HttpClient.delete(`${enviroment.baseurl}/posts/${PostId}` )
}
}
