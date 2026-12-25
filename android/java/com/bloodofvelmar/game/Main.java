package com.bloodofvelmar.game;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Full-screen landscape shell. The game files are packed in assets and served from a private in-app address; nothing goes online. */
public class Main extends Activity {
    private static final String HOST = "game.bloodofvelmar.invalid";
    private WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        /* a screen that can show 120 pictures a second is asked for an even 60: steadier, and the phone stays cool */
        WindowManager.LayoutParams look = getWindow().getAttributes(); look.preferredRefreshRate = 60f; getWindow().setAttributes(look);
        web = new WebView(this);
        web.setBackgroundColor(0xff1a0d12);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                String path = r.getUrl().getPath();
                if (HOST.equals(r.getUrl().getHost()) && path != null) {
                    try { return new WebResourceResponse(type(path), "utf-8", getAssets().open("www" + path)); }
                    catch (IOException e) { /* falls through to the empty answer */ }
                }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
            }
            /* API 24; the packaged compile jar is API 23, so no @Override here */
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !HOST.equals(r.getUrl().getHost()); }
        });
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }
    private static String type(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }
    @Override public void onWindowFocusChanged(boolean on) {
        super.onWindowFocusChanged(on);
        if (on) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
    @Override protected void onPause() { super.onPause(); web.onPause(); web.pauseTimers(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); web.resumeTimers(); }
    /** Back closes the page that is open. With nothing open it puts the game away, without ending it. */
    @Override public void onBackPressed() {
        web.evaluateJavascript("(function(){var p=[['teach','teachok'],['book','bshut'],['cloak','shut']];for(var i=0;i<p.length;i++)if(document.getElementById(p[i][0]).classList.contains('on')){document.getElementById(p[i][1]).click();return 1}return 0})()",
            new android.webkit.ValueCallback<String>() { @Override public void onReceiveValue(String v) { if (!"1".equals(v)) moveTaskToBack(true); } });
    }
}
