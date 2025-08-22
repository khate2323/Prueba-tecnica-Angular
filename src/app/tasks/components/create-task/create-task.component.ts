import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CreateProjectComponent } from 'src/app/projects/components/create-project/create-project.component';
import { ProjectsService } from 'src/app/services/projects.service';

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.component.html',
  styleUrls: ['./create-task.component.scss'],
})
export class CreateTaskComponent {
  myForm: FormGroup;
  isEdit: boolean = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<CreateTaskComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private readonly projectsService: ProjectsService
  ) {
    this.myForm = this.fb.group({
      id: ['', Validators.required],
      title: ['', Validators.required],
      completed: [false], // ✅ suficiente
    });
  }

  ngOnInit(): void {
    if (this.data.isEdit) {
      this.isEdit = true;
      this.getInfoTask();
    }
  }

  getInfoTask() {
    const dataTask = {
      id: this.data.dataTask.id,
      title: this.data.dataTask.title,
      completed: this.data.dataTask.completed,
    };

    this.putDataForm(dataTask);
  }

  putDataForm(data: any) {
    this.myForm.patchValue(data);
  }

  onSubmit() {
    if (this.myForm.valid) {
      console.log();

      this.dialogRef.close(this.myForm.value);
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
