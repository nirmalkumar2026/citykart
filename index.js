// 1. ways to print in javascript
// console.log("hello world");
// alert("me");
// document.write("this is document write");

// 2. javascript console API
// console.log("hello world", 4 + 6, "another log")
// console.warn("this is a warning")
// console.error("this is an error")
// 3. javascript variables
// what are variables?- containers to store data values
/*
multi 
line 
comment
*/
// var number1 = 34;
// var number2 = 56;
// console.log(number1 + number2);

// 4. data types in javascript
//humbers

// var num1 = 455;
// var num2 = 56.76;

// //string
// var str1 = "this is a string";
// var str2 = "this is also a string";

// //objects
// var marks = {
//     ravi: 34,
//     shubham: 78,
//     harry: 99.977
// }
// console.log(marks);
// //boolean
// var a = true
// var b = false
// console.log(a,b)

//var und = undefined;

// var n = null;
// console.log(n);
// /*
// at a very high level there are two types of data types in javascript 

// 1. primitive data types: undefined,null,number,string,boolean,symbol
// 2. reference data types: arrays, objects
// */

// var arr = [1,2,3,4,5]



// operaters in javascript
// airthmatic operaters
// var a = 100;
// var b = 10;
// console.log("the value of a + b is ", a+b);
// console.log("the value of a - b is ", a-b);
// console.log("the value of a * b is ", a*b);
// console.log("the value of a % b is ", a%b);

//assigment operaters
// var c = b;
// c +=2;
// c -=2;
// c *=2;
// c %=2;
// console.log(c);

// comparison operater

// var x = 34;
// var y = 56;
// console.log(x == y);
// console.log(x >= y);
// console.log(x <= y);
// console.log(x > y);
// console.log(x < y);
// logical operater

// logical and 

// console.log(true && true)
// console.log(true && false)
// console.log(false && false)

// logical or

// console.log(true || true)
// console.log(true|| false)
// console.log(false || true)
// console.log(false || false)

// logical not 

// console.log(!true)
// console.log(!false)

// functions in java script
// dry principle= do not repeat yourself

// function avg(a, b){
//     c= (a + b)/2
//     return c;
// }

// c1 = avg(4, 6);
// c2 = avg(14, 16);
// console.log(c1, c2);

// conditionals in javascript
// single if statement
// var age = 41;

// if (age > 18){
//     console.log( 'you can drink rasna  water' );

// if-else statement

// if (age > 18){
//     console.log( 'you can drink rasna  water' );
// }
// else{
//     console.log('you can not drink rasna  water');


age =31;
// // if else Ladder
// if (age > 32){
//     console.log("you are not a kid ");
// }
// else if (age > 18){
//     console.log("bacche nahi rahe"  );
// }
// else if (age > 18){
//     console.log( "yes bacche nahi rahe ");
// }
//  else if (age > 18){
//     console.log("18 bacche nahi arhe");
//  }
//  else{
//     console.log("bacche rahe");
//  }
//  console.log("End of ladder");


 var arr = [1,2,3,4,5,6,7]
// //  console.log(arr);
//  for(var i = 0;i<arr.length;i++){
//    if(i==2){
//       // break;
//       continue;
//    }
//     console.log(arr[i])
//  }
//  arr.forEach(function(element){
//     console.log(element)
//  })
//  const ac = 0;
//  ac++;
//  ac = aac +1;
//  let j = 0;
//  while (j<arr.length){
//    console.log(arr[j]);
//    j ++;
//  }
// do{
//    console.log(arr[J]);
//    j ++;
// } while(j < arr.length);

// let myArr = ["fan", "camera", 34, null, true,];
// //  array methods
// console.log(myArr.length);
// // myArr.pop();
// // myArr.push("harry")
// myArr.shift()
// myArr.unshift("Harry")
// console.log(myArr);


// string methods in java script 
let myLovelyString = "Harry is a good boy";
// console.log(myLovelyString.length)
// console.log(myLovelyString.indexOf("good"))
// console.log(myLovelyString.lastIndexOf("good"))

// console.log(myLovelyString.slice(1,4))
// d = myLovelyString.replace("Harry", "Rohan");
// console.log(d, myLovelyString)

// let myDate = new Date();
// console.log(myDate.getTime());
// console.log(myDate.getFullYear());
// console.log(myDate.getDay());
// console.log(myDate.getMinutes());
// console.log(myDate.getHours());

// dom manipulation

// let elem = document.getElementById('click');
// console.log(elem);
// let elemClass = document.getElementByClassName("container");
// console.log(elemClass);
// elemClass[0].style.background = "yellow"
// elemClass[0].classList.add("bg-primary")
// elemClass[0].classList.add("text-success")
// console.log(elem.innerHTML);
// console.log(elem.innerText);
// console.log(elemClass[0].innerHTML);
// console.log(elemClass[0].innerText);

console.log("nirmal kumar");