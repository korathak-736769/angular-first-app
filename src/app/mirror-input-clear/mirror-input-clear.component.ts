import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-mirror-input-clear',
  templateUrl: './mirror-input-clear.component.html',
  styleUrls: ['./mirror-input-clear.component.scss']
})

export class MirrorInputClearComponent {
  msgControl = new FormControl('');

  onClearTextInput() {
    this.msgControl.setValue('');
  }

}
