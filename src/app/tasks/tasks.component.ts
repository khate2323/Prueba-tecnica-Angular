import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TasksService } from '../services/tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
export class TasksComponent {
  private idParam: string = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly tasksservice: TasksService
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
  getTasks(id: string) {
    this.tasksservice.getTasksbyProjectId(id).subscribe((data) => {
      this.listTasks = data;
    });
  }
}
