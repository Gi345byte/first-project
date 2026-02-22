import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';

@Component({
  selector: 'app-root',
  imports: [First,Second],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('first-project');
  getSum():number{
      return 10+20;
    }

  constructor(){
    const name:string="Swapnil";
    const number : boolean=true;
    const num:number[]=[1,2,3,4,5];
    const languaages:string[]=["Angular","React","Vue"];

    console.log(name,number,num,languaages);
    console.log(this.getSum());
    

    

  }
}
