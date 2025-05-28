package com.oops.polymarphism.methodoverriding;

class Man{
    public void work(){
        System.out.println("man is working");
    }
}
class Employee extends Man{
    public void work(){
        System.out.println("Employee is working");
    }
}
class Father extends Man{
    public void work(){
        System.out.println("Father is working..");
    }
}
public class OverridingExample {
    public static void main(String[] args){
        Man employee=new Employee();
        employee.work();
        Man father=new Father();
        father.work();
    }
}
