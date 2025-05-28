package com.oops.inheritence;

class Dad{
    String name="purnaiah";
    String familyName="javvaji";
    char gender='M';
    void greeting(){
        System.out.println("I am Dad");
    }
}
class Son extends Dad {
    String name="vamsi";
    void greeting() {
        System.out.println("I am Son");
    }
}

public class InheritanceExample {
    public static void main(String[] args){
        Dad dad=new Dad();
        System.out.println(dad.familyName+" "+dad.name+" "+dad.gender);
        Son son=new Son();
        System.out.println(son.familyName+" "+son.name+" "+son.gender);
    }
}
