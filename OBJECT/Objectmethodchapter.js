/**
 * Object Method - Object.keys This method provides all the keys value of an object.
 */

let obj = {
    id:76,
    names:"ATIF",
    Department:"IT"
}
console.log(Object.keys(obj))

let obj1 = {
    id:76,
    names:"ATIF",
    Department:"IT"
}
console.log(Object.values(obj1))

for(let keys in obj){
console.log(keys)

}

for(let keys in obj){
    console.log(obj[keys])
}
