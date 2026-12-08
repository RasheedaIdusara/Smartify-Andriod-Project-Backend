package lk.smartify.config;

import org.glassfish.jersey.server.ResourceConfig;

public class AppConfig extends ResourceConfig {
    public AppConfig(){
        packages("lk.smartify.controller");

        register(CorsFilter.class);
    }
}
