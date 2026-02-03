import { Component } from '@angular/core'
import { map, Observable } from 'rxjs'
import { DataService } from '../data'
import { CommonModule, NgForOf, UpperCasePipe } from '@angular/common'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgForOf, UpperCasePipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  latestPosts$!: Observable<any>

  constructor(private data: DataService) {
    this.latestPosts$ = this.data.posts$.pipe(
      map(posts => posts.slice(0, 5))
    )
  }

}
