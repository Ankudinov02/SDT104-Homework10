function checkNumberType(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}
console.log(checkNumberType(42));  
console.log(checkNumberType(-15)); 
console.log(checkNumberType(0));