import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TasksService } from '../services/tasks.service';
import { MatDialog } from '@angular/material/dialog';
import { CreateTaskComponent } from './components/create-task/create-task.component';
import { ConfirmDeleteComponent } from '../shared/components/confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
export class TasksComponent {
  private idParam: string = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly tasksservice: TasksService,
    private readonly matDialog: MatDialog
  ) {}
  listTasks: any[] = [];

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idParam = id;
      this.getTasks(this.idParam);
    } else {
      alert('Tarea no encontrada');
    }
  }

  createTask() {
    const dialogRef = this.matDialog.open(CreateTaskComponent, {
      width: '400px',
      data: { isEdit: false },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const exist = this.listTasks.find((task) => task.id == result.id);
        if (exist) {
          alert(`La tarea con el id ${result.id} ya existe`);
          return;
        }
        const newTask = {
          id: result.id,
          title: result.title,
          completed: result.completed,
          userId: this.idParam,
        };

        this.listTasks.push(newTask);
      }
    });
  }

  editTask(dataTask: any) {
    const dialogRef = this.matDialog.open(CreateTaskComponent, {
      width: '400px',
      data: { dataTask, isEdit: true },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const index = this.listTasks.findIndex(
          (product) => product.id === dataTask.id
        );

        const dataResult = {
          id: result.id,
          title: result.title,
          completed: result.completed,
          userId: this.idParam,
        };

        if (index !== -1) {
          this.listTasks[index] = dataResult;
        }

        this.listTasks = [...this.listTasks];
      }
    });
  }

  deleteProduct(id: number) {
    const dialogRef = this.matDialog.open(ConfirmDeleteComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.listTasks = this.listTasks.filter((product) => product.id !== id);
      }
    });
  }

  getTasks(id: string) {
    this.tasksservice.getTasksByProjectId(id).subscribe((data) => {
      this.listTasks = data;
    });
  }
}
