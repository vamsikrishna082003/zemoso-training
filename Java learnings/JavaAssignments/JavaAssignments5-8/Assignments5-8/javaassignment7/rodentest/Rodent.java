package env.javaassignments.javaassignment7.rodentest;

abstract class Rodent {
    Rodent() {
        System.out.println("Rodent created");
    }
    abstract void eat();
    abstract void run();
}
