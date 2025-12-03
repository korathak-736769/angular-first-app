import { Component } from '@angular/core';

@Component({
  selector: 'app-btn-like',
  templateUrl: './btn-like.component.html',
  styleUrls: ['./btn-like.component.scss']
})
export class BtnLikeComponent {
  likesCount: number = 0;
  isLiked: boolean = false;

  toggleLike() {
    this.isLiked = !this.isLiked

    if (this.isLiked) {
      this.likesCount++
    } else {
      this.likesCount--
    }

  }
}
