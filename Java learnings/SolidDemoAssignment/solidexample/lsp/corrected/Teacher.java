package com.solidexample.lsp.corrected;


public class Teacher extends User implements CanRequest, CanBorrow {

    public Teacher(String name) {
        super(name);
    }

    @Override
    public void borrowBook() {
        System.out.println(name + " borrowed a book (Teacher).");
    }

    @Override
    public void requestBook() {
        System.out.println(name + " requested a new book (Teacher).");
    }

}
