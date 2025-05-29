package com.solidprinciples.lsp.violated;

class Bird {
    void fly() {
        System.out.println("Flying...");
    }
}

class Sparrow extends Bird {
    @Override
    void fly() {
        System.out.println("Sparrow flying...");
    }
}
//unsoperted Operation
class Ostrich extends Bird {
    @Override
    void fly() {
        System.out.println("Ostriches can't fly!");
    }
}
public class lspViolates {
    public static void main(String[] args) {
        Bird sparrow = new Sparrow();
        sparrow.fly(); // Works fine

        Bird ostrich = new Ostrich();
        ostrich.fly();
    }
}
