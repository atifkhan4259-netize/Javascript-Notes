/**
 * Type Conversion and Type Casting.
 * It is a process of changing from a data type to another data type.
 * There are two types of Conversion.
 * 1.Implicit Conversion - It is a process of converting from one data type to another data type.
 * Implicitely by the javascript engine it is called implicit conversion.
 * Exmaple - let x = 10 +'5'
 * 2.Explicit Conversion - It is a process of converting from one data type to another data type.
 * Explicitely by the programmer it is called explicit conversion.
 * 
 */

// Implicite Exmaple
 let x = 10 +'5'
console.log(x)
console.log(typeof x)

let y = 10+true
console.log(y)
console.log(typeof y)

// Explicite Exmaple
let x1 = '123'
console.log(x1)
console.log(typeof x1)
let x1number = Number(x1)
console.log(x1number)
console.log(typeof x1number)