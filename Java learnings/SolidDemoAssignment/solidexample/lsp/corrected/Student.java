package com.solidexample.lsp.corrected;


public class Student extends User implements CanBorrow, CanRequest {
    public Student(String name) {
        super(name);
    }

    @Override
    public void borrowBook() {
        System.out.println(name + " borrowed a book (Student).");
    }

    @Override
    public void requestBook() {
        System.out.println(name + " requested a new book (Student).");
    }
}
