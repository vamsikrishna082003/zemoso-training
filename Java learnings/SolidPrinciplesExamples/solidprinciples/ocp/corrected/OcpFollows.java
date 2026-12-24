package com.solidprinciples.ocp.corrected;

interface Notification {
    void send();
}

class EmailNotification implements Notification {
    public void send() {
        System.out.println("Sending Email...");
    }
}

class SMSNotification implements Notification {
    public void send() {
        System.out.println("Sending SMS...");
    }
}

public class OcpFollows {
    public static void main(String[] args){
        EmailNotification email=new EmailNotification();
        SMSNotification sms=new SMSNotification();
        email.send();
        sms.send();
    }
}
