console.log("server started");

// =========if else practice===========
// let uname = prompt("Enter your name");
// let userPassword = prompt("Enter your password");

// if(uname === "hassan" && userPassword === "1234"){
//     alert(`Welcome ${uname}`);
// }  
// else{
//     alert("Invalid Credentials");
// }

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

//===========print table of 5 in for loop=========

// for(let i = 1; i<=10; i++){
//     console.log(`5 x ${i} = ${5 * i}`)
// }

//===========print table of 5 in while loop=========
// let i = 1;
// while(i <= 10){
//     console.log(`5 x ${i} = ${5 * i}`);
//     i++;
// }

// ===========print table of user input number==========
// let num = prompt("Enter a number");

// for (let i = 1; i <= 10; i++) {
//   console.log(`${num} x ${i} = ${num * i}`);
// }

// ===========function practice===========
//  const message = () =>{
//     alert("Hello from JS file");
//  }
// message();

// ===========array practice===========
// let arr = ["apple", "mango", "grapes", "oranges"];

// arr.forEach((element, index) => {
//     console.log(element, index);
// });    

//  ========array map practice===========
// a map function creates a new array by performing a specific operation on each element of an existing array.
// const arr =[1,2,3,4,5,6,7,8,9,10];
 
// const newArr = arr.map((element) => {
//     return element * 2;
// }); 

// console.log(newArr);

// event bubbling
let grandParent = document.getElementById("one");
let parent = document.getElementById("two");
let child = document.getElementById("three");

grandParent.addEventListener("click", function(e){
    console.log("grandParent clicked");

});

parent.addEventListener("click", function(e){
    console.log("parent clicked");  
});

child.addEventListener("click", function(e){
    console.log("child clicked");
}); 
