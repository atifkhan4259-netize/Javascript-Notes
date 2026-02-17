/**
 * For Loop - Used to iterate a program until unless given condition become true.
 * 
 * For(Intialize expression/condition; increment/decrement) 
 * For(let i=0; i<=0; i++)
 * 
 * for(let i=1; i<=50; i++){        2<=50  = true
    console.log(i)               step :- let i=1; i=2                         [1.  i = 1]        [1.  i = 2]                     
}

Execution steps:
1. initialize
2. condition   if(true)
              console.log()
3. increment
4. condition
              console.log()
5. increate
6. condition
              console.log()
7. increment
 */

for(let i=1; i<=10; i++){
let result = i%2
if (result==0){
    console.log('even number',i)
} 
else{
    console.log('not a even number',i)
}
}


for(let i=1; i<=10; i++){
    console.log(i)
}

for(let x=1; x<=20; x++){
    let result1 = x%2
    if(result1==0){
        console.log('Even Number', x)
    }
    else{
        console.log('Odd Number',x)
    }
}



for(let y=10; y>=2; --y)
    console.log(y)

for(let z=1; z<=7; z++){
    let result2 = z%2
    if(result2==0){
        console.log('Even No', z)

    }
    else{
        console.log('Odd No', z)
    }
}