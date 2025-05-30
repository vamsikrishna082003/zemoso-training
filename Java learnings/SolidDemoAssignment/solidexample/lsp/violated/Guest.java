package com.solidexample.lsp.violated;

public class Guest extends User {
    public Guest(String name) {
        super(name);
    }

    @Override
    public void borrowBook() {
        throw new UnsupportedOperationException("Guest users cannot borrow books.");
    }
}
