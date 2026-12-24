package com.oops.encapsulation;

class BankAccount{
    private double balance;
    public BankAccount(double initialBalance){
        this.balance=initialBalance;
    }
    public double getBalance(){
        return balance;
    }
    public void deposit(double amount){
        if (amount > 0 ){
            balance +=amount;
            System.out.println("deposited Amount:"+amount);
        }
        else{
            System.out.println("Invalid amount");
        }
    }
    public void withdraw(double amount){
        if(amount > 0 && amount <= balance){
            balance -=amount;
        }
        else{
            System.out.println("Insufficient Balance");
        }
    }
}
public class EncapsulationExample {
    public static void main(String[] args){
        BankAccount account=new BankAccount(5000);
        account.deposit(1000);
        account.withdraw(2000);
        System.out.println("Current Balance:"+account.getBalance());

    }
}
