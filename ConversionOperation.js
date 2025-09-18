// Conversion Operation in JavaScript refers to the process of converting a value from one data type to another.
// There are two types of conversion operations: implicit and explicit.
// Implicit Conversion (Type Coercion):
// JavaScript automatically converts values from one type to another when performing operations involving different types.
// For example:
let result1 = '5' + 10; // '510' (number 10 is converted to string)
let result2 = '5' * 2;  // 10 (string '5' is converted to number)
let result3 = '5' - 2;  // 3 (string '5' is converted to number)
let result4 = '5' / 2;  // 2.5 (string '5' is converted to number)
let result5 = 5 + true; // 6 (boolean true is converted to number 1)
let result6 = 5 + false; // 5 (boolean false is converted to number 0)
let result7 = 5 + null; // 5 (null is converted to number 0)
let result8 = 5 + undefined; // NaN (undefined is converted to NaN)
let result9 = '5' + null; // '5null' (null is converted to string 'null')
let result10 = '5' + undefined; // '5undefined' (undefined is converted to string 'undefined')
let result11 = '5' + true; // '5true' (boolean true is converted to string 'true')
let result12 = '5' + false; // '5false' (boolean false is converted to string 'false')
let result13 = '5' - true; // 4 (boolean true is converted to number 1)
let result14 = '5' - false; // 5 (boolean false is converted to number 0)
let result15 = 'true' + 5; // 'true5' (number 5 is converted to string '5')


// Explicit Conversion:
// You can explicitly convert values using built-in functions like Number(), String(), and Boolean().
// 1 => true
// 0 => false
// "0" => true
// "" => false
// "hello" => true
// " " => true
// null => false
// undefined => false
// [] => true
// [1,2] => true
// {} => true