package lk.smartify;

import lk.smartify.config.AppConfig;
import lk.smartify.util.FirebaseUtil;
import org.apache.catalina.Context;
import org.apache.catalina.startup.Tomcat;
import org.glassfish.jersey.servlet.ServletContainer;

import java.io.File;

public class Main {

    public static void main(String[] args) throws Exception {

        FirebaseUtil.init();

        Tomcat tomcat = new Tomcat();
        tomcat.setPort(8080);
        tomcat.getConnector();

        Context context = tomcat.addWebapp("/", new File("src/main/webapp").getAbsolutePath());

        Tomcat.addServlet(context, "jersey", new ServletContainer(new AppConfig()));
        context.addServletMappingDecoded("/api/*", "jersey");

        tomcat.start();
        System.out.println("Server started: http://localhost:8080");
        tomcat.getServer().await();


    }
}
