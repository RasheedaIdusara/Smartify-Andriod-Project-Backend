package lk.smartify.util;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;

import java.io.InputStream;

public class FirebaseUtil {

    public static void init() {
        try {
            InputStream serviceAccount =
                    FirebaseUtil.class.getClassLoader().getResourceAsStream("firebase-key.json");

            FirebaseOptions options = FirebaseOptions.builder()
                    .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                    .build();

            FirebaseApp.initializeApp(options);

            System.out.println("🔥 Firebase Connected Successfully!");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}