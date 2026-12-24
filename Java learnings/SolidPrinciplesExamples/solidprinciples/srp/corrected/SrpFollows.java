package com.solidprinciples.srp.corrected;

class InvoicePrinter {
    void printInvoice() {
        System.out.println("PrintInvoice");
    }
}

class InvoiceCalculator {
    void calculateTotal() {
        System.out.println("Calculating total" );
    }
}

public class SrpFollows {
    public static void main(String[] args) {
        InvoicePrinter printer = new InvoicePrinter();
        InvoiceCalculator calculator = new InvoiceCalculator();
        printer.printInvoice();
        calculator.calculateTotal();
    }
}
