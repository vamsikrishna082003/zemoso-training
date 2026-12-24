package com.solidprinciples.dip.violated;

class CreditCardPayment {
    void pay(int amount) {
        System.out.println("Paid " + amount + " using Credit Card");
    }
}

class Checkout {
    CreditCardPayment payment = new CreditCardPayment();

    void completePurchase(int amount) {
        payment.pay(amount);
    }
}

public class DIPViolatedExample {
    public static void main(String[] args) {
        Checkout checkout = new Checkout();
        checkout.completePurchase(500);
    }
}
