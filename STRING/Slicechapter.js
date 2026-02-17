let str = 'hello'
console.log('1 : ',str.slice(0,3))    // Same as a substring.
console.log('2 : ',str.slice(3,0))    // Start index should be lessthan end index and slice has no capability to swap.
console.log('3 : ',str.slice(0,-2))   // It allow negative.
 