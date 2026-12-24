package com.solidprinciples.dip.corrected;

interface PaymentMethod {
    void pay(int amount);
}

class CreditCardPayment implements PaymentMethod {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " using Credit Card");
    }
}

class PayPalPayment implements PaymentMethod {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " using PayPal");
    }
}

class Checkout {
    private PaymentMethod payment;

    public Checkout(PaymentMethod payment) {
        this.payment = payment;
    }

    void completePurchase(int amount) {
        payment.pay(amount);
    }
}

public class DIPCorrectedExample {
    public static void main(String[] args) {
        PaymentMethod creditCard = new CreditCardPayment();
        PaymentMethod paypal = new PayPalPayment();

        Checkout checkout1 = new Checkout(creditCard);
        checkout1.completePurchase(100);

        Checkout checkout2 = new Checkout(paypal);
        checkout2.completePurchase(200);
    }
}
