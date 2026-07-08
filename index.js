function printHelloWorld(){
    console.log("Hello World");
}
printHelloWorld();

function greet(name){
    console.log(`Namaste ${name}`)
}
greet("JavaScript with DSA");

function sum(a,b){
    let add = a+b;
    console.log(add);
}
sum(7,10);

function mutliply(a,b){
    let mul = a * b;
    console.log(mul);
}
mutliply(2,3);

function square(x){
    let result =x *x;
    console.log(result)
}
square(4)

/*
    Create a function which accepts the age and tells whether a person is eligible or not. 
*/

function eligibleToVote(age){
    if(age < 18){
        console.log(`You are not eligible to vote.`)
    }else{
        console.log("You Eligible to vote.")
    }
}
eligibleToVote(90);

/*
    Create a function to check if a number is Even or Odd
*/

function isEvenOrOdd(num){
    let rem = num % 2;
    if(rem === 0){
        console.log("Even")
    }else{
        console.log("Odd")
    }
}
isEvenOrOdd(8);
isEvenOrOdd(89);
isEvenOrOdd(12);
isEvenOrOdd(7);