/**
 * Types of Unary Operators.
 * 1.Incremental operator.
    * A.Pre-incremental operator.
    * B.Post-incremental operator.
* 2.Decremental operator.
    A.Pre-decremental operator.
    B.Post-decremental operator.
 */


    /** Expression
     * 1. ++x   (    * A.Pre-incremental operator.)
     * 2. x++   (    * B.Post-incremental operator.)
     * 3. --x   (Pre-decremental operator)
     * 4. x-- (Post-decremental operator)
    

    Expression        When value changes         Returned value
     ++x                 Before use               Updated
    x++                  After use                  Old
    --x                  Before use               Updated
    x--                  After use                  Old

     */