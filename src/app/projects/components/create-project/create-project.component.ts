import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss'],
})
export class CreateProjectComponent {
  myForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateProjectComponent>
  ) {
    this.myForm = this.fb.group({
      id: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.myForm.valid) {
      console.log(this.myForm.value);

      this.dialogRef.close(this.myForm.value);
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
