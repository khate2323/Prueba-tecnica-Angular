import { MatDialog } from '@angular/material/dialog';
import { ProjectsService } from './../services/projects.service';
import { Component } from '@angular/core';
import { CreateProjectComponent } from './components/create-project/create-project.component';
import { Router } from '@angular/router';
import { ConfirmDeleteComponent } from '../shared/components/confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly dialog: MatDialog,
    private readonly router: Router
  ) {}
  listProjects: any[] = [];
  ngOnInit(): void {
    this.projectsService.getProjects().subscribe((data) => {
      this.listProjects = data;

      console.log(this.listProjects);
    });
  }
  openDialog() {
    const dialogRef = this.dialog.open(CreateProjectComponent, {
      width: '400px',
      data: { isEdit: false },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const exist = this.listProjects.find(
          (product) => product.id == result.id
        );
        if (exist) {
          alert(`El proyecto con el id ${result.id} ya existe`);
          return;
        }
        const newProject = {
          id: result.id,
          name: result.title,
          username: result.description,
        };

        this.listProjects.push(newProject);
      }
    });
  }

  viewDetailsProduct(id: string) {
    this.router.navigate(['/tasks', id]);
  }

  editProduct(dataProject: any) {
    const dialogRef = this.dialog.open(CreateProjectComponent, {
      width: '400px',
      data: { dataProject, isEdit: true },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const index = this.listProjects.findIndex(
          (product) => product.id === dataProject.id
        );

        const dataResult = {
          id: result.id,
          name: result.title,
          username: result.description,
        };

        if (index !== -1) {
          this.listProjects[index] = dataResult;
        }

        this.listProjects = [...this.listProjects];
      }
    });
  }

  deleteProduct(id: number) {
    const dialogRef = this.dialog.open(ConfirmDeleteComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.listProjects = this.listProjects.filter(
          (product) => product.id !== id
        );
      }
    });
  }
}
