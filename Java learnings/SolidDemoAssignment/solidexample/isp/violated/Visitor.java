package com.solidexample.isp.violated;

public class Visitor implements LibraryUser {
    @Override
    public void searchBook() {
        System.out.println("Guest user searching for a book...");
    }


    @Override
    public void renewBook() {
        // Forced to implement, but not applicable
    }
}
