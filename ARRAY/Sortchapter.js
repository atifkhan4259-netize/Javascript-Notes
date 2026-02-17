/**
 * Sort - It will sort the element in the ascending order.
 * It will give first prefrenece for upper case.
 * It sort a number we must use comparable function.
 */


//  * It sort a number we must use comparable function.
let array1 = [1,10,5,7,2,9,3,6]
let arrayresult1 = array1.sort((a,b)=>a-b)
console.log(arrayresult1)

let array2 = ['a','z','cat','atif',"aligarh"]
let arrayresult2 = array2.sort()
console.log(arrayresult2)

let array3 = ['a','B','z','Z','c','E']
let arrayresult3 = array3.sort()
console.log(arrayresult3)


let array4 = ['e','w',1,'a',2]
let array4result = array4.sort()
console.log(array4result)

let array5 = [8,2,6,9,7,1]
let array5result = array5.sort((a,b)=>a-b)
console.log(array5result)



let array6 = [10,50,30,80]
let array6result = array6.sort((a,b)=>b-a)
console.log(array6result)
