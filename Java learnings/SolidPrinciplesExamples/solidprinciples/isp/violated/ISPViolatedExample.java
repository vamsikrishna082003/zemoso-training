package com.solidprinciples.isp.violated;

interface MediaDevice {
    void playAudio();
    void playVideo();
    void browseInternet();
}

class MusicPlayer implements MediaDevice {
    public void playAudio() {
        System.out.println("Playing audio");
    }

    public void playVideo() {
        // Not supported
    }

    public void browseInternet() {
        // Not supported
    }
}

public class ISPViolatedExample {
    public static void main(String[] args) {
        MusicPlayer player = new MusicPlayer();
        player.playAudio();
    }
}
