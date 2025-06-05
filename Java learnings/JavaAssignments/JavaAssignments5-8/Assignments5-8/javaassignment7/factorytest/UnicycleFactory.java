package env.javaassignments.javaassignment7.factorytest;

public class UnicycleFactory implements CycleFactory {
    public Cycle createCycle() {
        return new Unicycle();
    }
}