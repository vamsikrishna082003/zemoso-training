package env.javaassignments.javaassignment5.vamsi.assignment.main;

import env.javaassignments.javaassignment5.vamsi.assignment.data.Data;
import env.javaassignments.javaassignment5.vamsi.assignment.singleton.Singleton;

public class Main {
    public static void main(String[] args) {
        Data data = new Data();
        data.printMemberVariables();
        data.printLocalVariables();

        Singleton singleton = Singleton.createInstance("Hello from Singleton!");
        singleton.printMessage();
    }
}
