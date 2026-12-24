package com.solidprinciples.lsp.corrected;

interface Bird {
    void makeSound();
}
// Birds that can fly
interface FlyingBird extends Bird {
    void fly();
}
// Birds that cannot fly
interface NonFlyingBird extends Bird {

}
class Sparrow implements FlyingBird {
    @Override
    public void fly() {
        System.out.println("Sparrow flying...");
    }

    @Override
    public void makeSound() {
        System.out.println("Sparrow chirping...");
    }
}
class Ostrich implements NonFlyingBird {
    @Override
    public void makeSound() {
        System.out.println("Ostrich booming...");
    }
}
public class LcpFollows {
    public static void main(String[] args){
        FlyingBird sparrow = new Sparrow();
        sparrow.fly();
        sparrow.makeSound();
        NonFlyingBird ostrich = new Ostrich();
        ostrich.makeSound();
    }
}
