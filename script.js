alert("Hello World");
console.log("Hello World");

// WHILE LOOP \\
/*
let i = 0;

while(i < 15){
    console.log("Hello World");
    i++;
}
*/
/*
let i = 0;

while(i < 5){
    console.log(i);
    i++;
}
*/

// ITERATE ARRAY \\
/*
let x = ["John","James","Jannine","Janet"];
let i = 0;

while(x[i]){
    console.log(x[i]);
    i++;
}
*/
/*
let x = ["John","James","Jannine","Janet"];
let i = x.length-1;

while(x[i]){
    console.log(x[i]);
    i--;
}
*/

// BREAK KEYWORD \\
/*
let x = ["jam","jem","jim","jom","jum"];
let i = 0;
/*
while(x[i]){
    console.log(x[i]);
    i++;

    if(i === 3){
        break;
    }  
}
*/
/*
let search = "jum";
while(x[i]){
    if(x[i] === search){
    console.log(x[i]);
    break;
    }
    i++; 
}
*/

// DO - WHILE LOOP \\
/*
let i = 0;

do{
    console.log("Hello");
    i++;
}while(i < 5);
*/

// TUTORIAL CHALLENGE \\

let num = [1,2,3,4,5];
let sum = 0;
let x = 0;

while(num[x]){
    sum += num[x];
    x++;
}
console.log(sum);
