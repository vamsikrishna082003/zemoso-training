package com.solidexample.isp.corrected;

public class RegularUser implements Searchable,Renewable {
    @Override
    public void searchBook() {
        System.out.println("Regular user searching for a book...");
    }
    @Override
    public void renewBook() {
        System.out.println("Regular user renewing a book...");
    }
}
