import { MatDialog } from '@angular/material/dialog';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CreateProjectComponent } from '../create-project/create-project.component';

@Component({
  selector: 'app-card-project',
  templateUrl: './card-project.component.html',
  styleUrls: ['./card-project.component.scss'],
})
export class CardProjectComponent {
  @Input() project: any; //
  constructor(
    private readonly router: Router,
    private readonly matDialog: MatDialog
  ) {}

  viewDetailsProduct(id: string) {
    this.router.navigate(['/tasks', id]);
  }

  editProduct(dataProject: any) {
    const dialogRef = this.matDialog.open(CreateProjectComponent, {
      width: '400px',
      data: { dataProject, isEdit: true },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log(result);
        dialogRef.close(result)

      }
    });
  }
}
