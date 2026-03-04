import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmallCardComponent } from '../small-card/small-card.component';
import { ButtonComponent } from '../button/button.component';
import { ExtendedCardComponent } from '../extended-card/extended-card.component';
import { LoginFormComponent } from '../login-form/login-form.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    SmallCardComponent,
    ExtendedCardComponent,
    ButtonComponent,
    LoginFormComponent
  ],
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    CommonModule
  ],
  exports: [
    SmallCardComponent,
    ExtendedCardComponent,
    ButtonComponent,
    LoginFormComponent
  ]
})
export class UiModule { }
