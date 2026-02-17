/**
 * Named Function - The function which are having function name is known as named function.
 * Named function will be called by the help of function name.
 * 
 */

function add(a,b){
    return a+b
}
 let result = add(10,20)
 console.log(result)

 function add1(a=1000,b=20,c=30,d=40){
    console.log(a+b+c+d)
 }

 add1(20,40,60,80)