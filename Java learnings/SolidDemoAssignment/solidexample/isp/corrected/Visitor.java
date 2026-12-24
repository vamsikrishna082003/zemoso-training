package com.solidexample.isp.corrected;

public class Visitor implements Searchable  {
    @Override
    public void searchBook() {
        System.out.println("Visitor searching for a book...");
    }
}
