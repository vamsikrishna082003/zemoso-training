package com.solidexample.lsp.corrected;


public class Guest extends User implements CanRequest {
    public Guest(String name) {
        super(name);
    }

    @Override
    public void requestBook() {
        System.out.println(name + " requested a new book (Guest).");
    }

}
