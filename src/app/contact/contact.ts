import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { CommonModule, UpperCasePipe } from '@angular/common'
import { TruncatePipe } from '../truncate-pipe'

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, UpperCasePipe, TruncatePipe],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  form = {
    name: '',
    email: '',
    message: ''
  }
}
