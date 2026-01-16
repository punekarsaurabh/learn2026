import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'appointment-app';


  //latest bootstarp version is 5

  ngOnInit(){
    
    //JSON.parse() vs JSON.stringify() 

    let user = {
      name : "Saurabh Punekar",
      role : "Angular developer"
    };

    console.log(JSON.stringify(user)); // {"name":"Saurabh Punekar","role":"Angular developer"}

    //Limitations 

    JSON.stringify({ fn: () => {} }); // output {}

    JSON.stringify({
      name: 'Test',
      fn: () => { },
      value: undefined
    });

    //output "{"name":"Test"}"

    //Loses:  Methods , Date objects and Map, Set
    const obj = {
      date: new Date(),  
      method: () => { }
    };

    //Data loss on parse/stringify deep copy
    console.log(JSON.parse(JSON.stringify(obj))); //date becomes string

  }


}


