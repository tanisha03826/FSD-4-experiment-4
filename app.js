const readline = require("readline");

let employees = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Exit");

  rl.question("Choose option: ", function(option) {

    if(option == "1"){
      rl.question("Enter employee name: ", function(name){
        employees.push(name);
        console.log("Employee added!");
        menu();
      });
    }

    else if(option == "2"){
      console.log("Employees List:");
      employees.forEach((e,i)=>{
        console.log(i+1 + ". " + e);
      });
      menu();
    }

    else if(option == "3"){
      rl.close();
    }

    else{
      console.log("Invalid option");
      menu();
    }

  });
}

menu();