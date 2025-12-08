let Calculator = {
    input(){
        this.num1 = parseFloat(process.argv[2]) || 0;
        this.num2 = parseFloat(process.argv[3]) || 0;
    },
    sum(){
        return this.num1 + this.num2;
    }, 
    mul(){
        return this.num1 * this.num2;
    }
}
Calculator.input();
console.log("Sum:", Calculator.sum());
console.log("Multiply:", Calculator.mul());