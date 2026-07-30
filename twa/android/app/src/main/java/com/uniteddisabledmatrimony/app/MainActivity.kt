package com.uniteddisabledmatrimony.app

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity

// This project uses Android Browser Helper (TWA). The main launcher activity is provided
// by the library. No custom Activity is required for a basic TWA. If you need custom
// behavior, create an Activity that extends TrustedWebActivityLauncherActivity.

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Intentionally empty: TWA launcher activity is provided by the androidbrowserhelper library.
    }
}
