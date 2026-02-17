/**
 * Variable - Is a container which hold the value while the jave script is execute. Variable is the name of memory location.
 * Declaration of variable (access indentifier) var,let,const.
 */

// Difference between var,let and const.
//                  Var                                     let                                    const
//we can declare                                we can declare                                    we can't declare
var num1;                                        let num2;                                        //const num3;
//1.we can re-declare                           we can't re-declare                               we can't re-declare
//let num1                                         // var num2                                          let num2

// We can declare and intialized               // We can declare and intialized                  We can declare and intialized   
 // in same line or different line.               in same line or different line.                 in same line. 


 var names;                                         let names2 = 'atif';                            const names3 = 'atif'
 names = 'atif'

 //we can re-intialized                            we can re-intialized                              we can't re-intialized

 var add = '2'                   ;                     let add1 = '5'                 ;                const add2 = '7';
     add = '5'                    ;                        add1 = '8'                  ;                 add2 = '1';







     /**
      * | Feature              | var                   | let                   | const               |
| -------------------- | --------------------- | --------------------- | ------------------- |
| Can declare          | ✅                     | ✅                     | ❌ (must initialize) |
| Can redeclare        | ✅                     | ❌                     | ❌                   |
| Can reassign         | ✅                     | ✅                     | ❌                   |
| Declare & initialize | Same / different line | Same / different line | Same line only      |
                         Print within the block |  Print only with in the | Print only with in the block.
                         and outside the block   |  block
      */


