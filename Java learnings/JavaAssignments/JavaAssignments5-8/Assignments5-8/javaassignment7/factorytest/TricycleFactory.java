package env.javaassignments.javaassignment7.factorytest;

public class TricycleFactory implements CycleFactory {
    public Cycle createCycle() {
        return new Tricycle();
    }
}