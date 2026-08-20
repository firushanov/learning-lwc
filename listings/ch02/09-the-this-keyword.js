class Greeter {
    name = 'Ada';
 
    greet() {
        return `Hello, ${this.name}!`;   // this. required
        // return `Hello, ${name}!`;     // ReferenceError
    }
}
