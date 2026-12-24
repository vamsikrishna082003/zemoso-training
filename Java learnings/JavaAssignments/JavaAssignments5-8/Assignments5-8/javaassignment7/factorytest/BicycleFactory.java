package env.javaassignments.javaassignment7.factorytest;

public class BicycleFactory implements CycleFactory {
    public Cycle createCycle() {
        return new Bicycle();
    }
}