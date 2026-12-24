package com.solidexample.dip.corrected;

public class EmailSender implements MessageSender{
    public void send(String msg){
        System.out.println("Email sent: " + msg);
    }
}
