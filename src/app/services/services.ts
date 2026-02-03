import { Component } from '@angular/core'
import { BehaviorSubject, combineLatest, map, startWith } from 'rxjs'
import { DataService } from '../data'
import { CommonModule, NgIf, NgForOf, UpperCasePipe } from '@angular/common'
import { TruncatePipe } from '../truncate-pipe'

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, NgIf, NgForOf, UpperCasePipe, TruncatePipe],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent {

  private searchSubject = new BehaviorSubject<string>('')
  search$ = this.searchSubject.asObservable()
  filteredPosts$!: any
  loading = true
  error: string | null = null

  constructor(private data: DataService) {

    this.filteredPosts$ = combineLatest([
      this.data.posts$,
      this.search$.pipe(startWith(''))
    ]).pipe(
      map(([posts, term]) =>
        posts.filter(p =>
          p.title.toLowerCase().includes(term.toLowerCase()) ||
          p.body.toLowerCase().includes(term.toLowerCase())
        )
      )
    )

    this.data.posts$.subscribe({
      next: () => this.loading = false,
      error: err => {
        this.error = err
        this.loading = false
      }
    })

  }

  onSearch(value: string) {
    this.searchSubject.next(value)
  }

}
