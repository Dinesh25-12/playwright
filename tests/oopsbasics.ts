//Object..class .method ..variable .interface .accessmodifier..constructor .
class MyClass {
//access modifier: public, private, protected
 
// variable
    myVariable: string = "This is a variable.";
 
    constructor() {
        console.log("MyClass constructor called.");
    }
    
    //method
    myMethod(a: string): string {
        console.log(a +"is a method.");
        return a;
    }
    
}
 
 
//class... def..blueprint for creating objects
//object ... an instance of a class
 
//declare varaible Objectname=new Classname;
const objvankaya = new MyClass();
objvankaya.myMethod("This");
 