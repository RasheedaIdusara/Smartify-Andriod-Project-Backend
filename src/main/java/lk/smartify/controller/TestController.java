package lk.smartify.controller;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;

@Path("/test")
public class TestController {

    @GET
    public String test(){
        return "API Working";
    }
}