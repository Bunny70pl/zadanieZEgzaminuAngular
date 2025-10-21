import { Component } from '@angular/core';
import { Zdjecia } from '../zdjecia';
import { ZdjeciaService } from '../zdjecia.service';
import { FormsModule, NG_ASYNC_VALIDATORS } from '@angular/forms';

@Component({
  selector: 'app-zdjecia',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './zdjecia.component.html',
  styleUrl: './zdjecia.component.css'
})
export class ZdjeciaComponent {
  zdjecia:Zdjecia[] = [];
  constructor(private seriws:ZdjeciaService){
    this.zdjecia = seriws.getZdjecia();
  }
  kwiatyBool = true;
  zwierzetaBool = true;
  samochodyBool = true;
  polub(id : number){
    this.zdjecia[id].downloads++;
  }
}
