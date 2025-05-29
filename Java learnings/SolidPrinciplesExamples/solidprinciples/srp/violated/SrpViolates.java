package com.solidprinciples.srp.violated;
class InvoiceManager {
    void calculateTotal() {
        System.out.println("Calculating total...");
    }
    void printInvoice() {
        System.out.println("Printing Invoice...");
    }
}

public class SrpViolates {
    public static void main(String[] args){
        InvoiceManager invoiceManager=new InvoiceManager();
        invoiceManager.calculateTotal();
        invoiceManager.printInvoice();

    }
}
