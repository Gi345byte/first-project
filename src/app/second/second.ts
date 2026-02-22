import { Component } from '@angular/core';

@Component({
  selector: 'app-second',
  imports: [],
  template: `<p>Calling from ts file directly</p>`,
  styles: [`
    p {
      background-color:pink; } `],
})
export class Second {

}
