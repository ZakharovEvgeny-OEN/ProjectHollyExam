import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-serch-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './serch-form.component.html'
})
export class SearchFormComponent {
  @Output() search = new EventEmitter<number>();

  searchForm = new FormGroup({
    query: new FormControl('')
  });

  onSubmit() {
    const value = Number(this.searchForm.value.query);
    if (!isNaN(value)) {
      this.search.emit(value);
    }
  }
}