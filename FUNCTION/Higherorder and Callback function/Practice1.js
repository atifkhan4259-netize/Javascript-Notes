/**
 * Higher order functions : function which accepts another function as an argument.
 * Codeback Function : Function which is passed as an argument for an higher order function.
 */

function names(){
    return 'I am atif'
}


function details(value){
    console.log('I am from aligarh')
console.log(value)
}

details(names())