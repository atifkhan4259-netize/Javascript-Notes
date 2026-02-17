/**
 * Character - Anything which is enclosed by within double quate "" or within single quate ''.
 *             It consist only one entry.
 * Entry - One Entry might be like A,a,$,1.
 *         Two Entry might be like A1,a$,-$,@1 
 * Example - 
 * A. "A"   - True
 * B. 'B'   - True
 * C. "$"   - True
 * D. ""    - False
 * E. 'a123' - False
 * 
 */
console.log('This file about the chareacter')
console.log(typeof '1')

let str = "atif"
let str1 = str.split("")
console.log(str1)