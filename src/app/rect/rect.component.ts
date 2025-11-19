import { Component, input, model, output } from '@angular/core';
import { Size } from '../size.model';

@Component({
  selector: 'app-rect',
  standalone: true,
  imports: [],
  templateUrl: './rect.component.html',
  styleUrl: './rect.component.css',
})
export class RectComponent {
  // size = input.required<Size>();
  // sizeChange = output<Size>();
  size = model.required<Size>();

  onReset() {
    this.size.set({
      width: '200',
      height: '100',
    });
  }
}
