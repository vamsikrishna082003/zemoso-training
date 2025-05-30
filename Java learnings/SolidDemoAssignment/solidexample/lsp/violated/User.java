package com.solidexample.lsp.violated;

public class User {
    protected String name;

    public User(String name) {
        this.name = name;
    }

    public void borrowBook() {
        System.out.println(name + " borrowed a book.");
    }
}
