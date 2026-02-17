/**
 * This is used for the ittriation of given object. 
 * 1.If we don't have fixed length then we go for foreachloop.          If we have fixed length then we go for forloop. 
 *
 * for(let i of array)
 */


// // let array = [3,7,1,2,3,5]    // values  
//  //          [0,1,2,3,4,5]    // index



// console.log(array[0])  // 3
// console.log(array[1])  // 7
// console.log(array[2])  //  1
// console.log(array[3])  // 2
// console.log(array[4])   // 3
// console.log(array[5])   // 5

// for(let i=0;i< array.length;i++){
//    console.log("Index : ",i)       //    [0,1,2,3,4,5]
//    console.log("Index Value : ", array[i])    //      array[1]       //  7
// }

let array1 = [4,7,8,5]     // ForeachLoop
for(let item of array1){
    console.log(item)
}