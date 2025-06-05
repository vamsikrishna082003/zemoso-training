package env.javaassignments.javaassignment6.constructor;

public class ConstructorExample {
    ConstructorExample() {
        this("Hello from overloaded constructor!");
        System.out.println("Default constructor");
    }

    ConstructorExample(String message) {
        System.out.println(message);
    }

    public static void main(String[] args) {
        ConstructorExample ce=new ConstructorExample();
    }
}
