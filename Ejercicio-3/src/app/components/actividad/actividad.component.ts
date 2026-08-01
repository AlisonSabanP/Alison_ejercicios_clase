import { Component, Input, OnInit } from '@angular/core';
import { IonBadge, IonItem, IonLabel, IonList } from '@ionic/angular/standalone';
import { Actividad } from 'src/app/models/actividad.model';


@Component({
  selector: 'app-actividad',
  templateUrl: './actividad.component.html',
  styleUrls: ['./actividad.component.scss'],
  imports: [IonBadge, IonItem, IonLabel, IonList],

})
export class ActividadComponent  implements OnInit {
  @Input({required: true})
  actividad!  : Actividad;
  ngOnInit() { }

}
