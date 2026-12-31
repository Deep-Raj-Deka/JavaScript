const accountId="12332"
let accountEmail="Deep@123gmail.com"
var accountPassword="Deep@123"
accountCity="Mangaldai"
let accountState;

//accountId="32232" //this will not change because it is a constant variable
accountEmail="Deep@gmail.com"
accountPassword="Deep@"
/*
prefer not to use var because of issue in block scope and function scope.
 Use let and const instead.
*/
console.log(accountId)
console.table([accountEmail, accountPassword, accountCity,accountState])
