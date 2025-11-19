import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RectComponent } from './rect/rect.component';
import { Size } from './size.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [RectComponent, FormsModule],
})
export class AppComponent {
  rectSize: Size = {
    width: '200',
    height: '100',
  };
}
