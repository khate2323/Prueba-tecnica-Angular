import { Component, Input } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-card-project',
  templateUrl: './card-project.component.html',
  styleUrls: ['./card-project.component.scss'],
})
export class CardProjectComponent {
  @Input() project: any; //
constructor (private readonly router:Router) {

}
  viewDetailsProduct(id:string) {
this.router.navigate(['/tasks',id])
  }
}

