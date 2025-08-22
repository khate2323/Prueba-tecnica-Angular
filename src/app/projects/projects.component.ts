import { MatDialog } from '@angular/material/dialog';
import { ProjectsService } from './../services/projects.service';
import { Component } from '@angular/core';
import { CreateProjectComponent } from './components/create-project/create-project.component';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly dialog: MatDialog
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
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const newProject = {
          id: result.id,
          name: result.title,
          username: result.description,
        };
        this.listProjects.push(newProject);
        console.log('Datos recibidos:', result);
      }
    });
  }
}
