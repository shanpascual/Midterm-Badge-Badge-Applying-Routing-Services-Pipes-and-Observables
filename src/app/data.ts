import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, catchError, shareReplay, throwError } from 'rxjs'
import { Post } from './post'

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private url = 'https://jsonplaceholder.typicode.com/posts'

  posts$: Observable<Post[]>;

  constructor(private http: HttpClient) {
    this.posts$ = this.http.get<Post[]>(this.url).pipe(
      shareReplay(1),
      catchError(() => throwError(() => 'Failed to load posts'))
    )
  }
}
