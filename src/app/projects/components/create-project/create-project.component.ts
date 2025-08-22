import { ProjectsService } from './../../../services/projects.service';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss'],
})
export class CreateProjectComponent {
  myForm: FormGroup;
  isEdit: boolean = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<CreateProjectComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private readonly projectsService: ProjectsService
  ) {
    this.myForm = this.fb.group({
      id: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.data.isEdit) {
      this.isEdit = true;
      this.getInfoProject();
    }
  }

  getInfoProject() {
    // this.projectsService.getProject(this.data.id).subscribe((data) => {
    //   const dataProject = {
    //     id: data.id,
    //     title: data.name,
    //     description: data.username,
    //   };
    //   this.putDataForm(dataProject);
    // });

    const dataProject = {
      id: this.data.dataProject.id,
      title: this.data.dataProject.name,
      description: this.data.dataProject.username,
    };

    this.putDataForm(dataProject);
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
