import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BtnLikeComponent } from './btn-like/btn-like.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MirrorInputClearComponent } from './mirror-input-clear/mirror-input-clear.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    BtnLikeComponent,
    MirrorInputClearComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
