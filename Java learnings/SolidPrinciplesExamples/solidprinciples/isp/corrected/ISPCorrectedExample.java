package com.solidprinciples.isp.corrected;

interface AudioPlayable {
    void playAudio();
}

interface VideoPlayable {
    void playVideo();
}

interface InternetBrowser {
    void browseInternet();
}

class MusicPlayer implements AudioPlayable {
    public void playAudio() {
        System.out.println("Playing music...");
    }
}

class SmartTV implements VideoPlayable, InternetBrowser {
    public void playVideo() {
        System.out.println("Playing video...");
    }

    public void browseInternet() {
        System.out.println("Browsing internet...");
    }
}
public class ISPCorrectedExample {
    public static void main(String[] args) {
        MusicPlayer mp = new MusicPlayer();
        mp.playAudio();

        SmartTV tv = new SmartTV();
        tv.playVideo();
        tv.browseInternet();
    }
}
