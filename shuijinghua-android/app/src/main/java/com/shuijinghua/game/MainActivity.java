package com.shuijinghua.game;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** A full-screen WebView that serves the game from the APK's assets over a private https origin. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";
    private WebView web;
    private ImageView splash;

    private FrameLayout root;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(0x5a, 0xb8, 0xbe));
        if (state == null) {
            splash = new ImageView(this);
            splash.setScaleType(ImageView.ScaleType.CENTER_CROP);
            splash.setImageResource(R.drawable.splash_art);
            root.addView(splash, new FrameLayout.LayoutParams(-1, -1));
        }
        setContentView(root);
        immersive();
        if (Build.VERSION.SDK_INT >= 31) {
            // the system launch screen (plain colour, no icon) melts into the poster instead of cutting
            getSplashScreen().setOnExitAnimationListener(v -> v.animate().alpha(0f).setDuration(350).withEndAction(v::remove).start());
        }
        if (state != null) {
            makeWeb(state);
        } else {
            // put the poster on screen first, so the system launch screen ends as early as possible; build the (slow) WebView after that frame
            android.view.Choreographer.getInstance().postFrameCallback(t -> root.post(() -> makeWeb(null)));
        }
    }

    private void makeWeb(Bundle state) {
        if (web != null || isFinishing() || isDestroyed()) return;
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT); // let the splash art show until the page paints
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String p = u.getPath();
                if (p == null || p.equals("/") || p.isEmpty()) p = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + p);
                    Map<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-cache");
                    return new WebResourceResponse(mime(p), p.endsWith(".html") ? "utf-8" : null, 200, "OK", h, in);
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), null);
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                // normally the page has already asked for the splash to go (SJHNative.ready); this only covers a page that never does
                view.setBackgroundColor(Color.rgb(0x7f, 0xd8, 0xe6));
                view.postDelayed(MainActivity.this::liftSplash, 2500);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        // the page draws the same poster and animates it; once its first frame is up it asks for the static copy to be lifted
        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface
            public void ready() { runOnUiThread(MainActivity.this::liftSplash); }

            // the WebView's own navigator.vibrate is unreliable, so the page asks the app; pattern is a JSON list of on/off milliseconds
            @android.webkit.JavascriptInterface
            public void vibrate(String json) { buzz(json); }
        }, "SJHNative");
        root.addView(web, 0, new FrameLayout.LayoutParams(-1, -1));
        if (state != null) web.restoreState(state);
        if (web.getUrl() == null) web.loadUrl(START);
    }

    @SuppressWarnings("deprecation")
    private void buzz(String json) {
        try {
            org.json.JSONArray a = new org.json.JSONArray(json);
            if (a.length() == 0) return;
            android.os.Vibrator v = (android.os.Vibrator) getSystemService(VIBRATOR_SERVICE);
            if (v == null || !v.hasVibrator()) return;
            if (a.length() == 1) {
                long ms = Math.max(1, Math.min(1000, a.getLong(0)));
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(android.os.VibrationEffect.createOneShot(ms, android.os.VibrationEffect.DEFAULT_AMPLITUDE));
                else v.vibrate(ms);
            } else {
                long[] p = new long[a.length() + 1];
                for (int i = 0; i < a.length(); i++) p[i + 1] = Math.max(0, Math.min(1000, a.getLong(i)));
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(android.os.VibrationEffect.createWaveform(p, -1));
                else v.vibrate(p, -1);
            }
        } catch (Exception ignored) { }
    }

    private void liftSplash() {
        if (splash == null) return;
        final ImageView sp = splash;
        splash = null;
        sp.animate().alpha(0f).setDuration(250).withEndAction(() -> {
            ((FrameLayout) sp.getParent()).removeView(sp);
            sp.setImageDrawable(null);
        }).start();
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".webmanifest") || p.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    private void immersive() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web == null) return;
        web.evaluateJavascript("window.SJH_back?String(SJH_back()):'false'", r -> {
            if (!"\"true\"".equals(r)) moveTaskToBack(true);
        });
    }

    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.SJH_pause&&SJH_pause(true)", null);
            web.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            web.evaluateJavascript("window.SJH_pause&&SJH_pause(false)", null);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
