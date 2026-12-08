package lk.smartify.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import lk.smartify.model.Admin;

@Path("/admin")
public class AdminController {

    @POST
    @Path("/index")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response login(Admin admin,@Context HttpServletRequest request){

        try {

            //hardcoded admin
            if(admin.getEmail().equals("admin@gmail.com") &&
                    admin.getPassword().equals("1234")){

                // CREATE SESSION
                HttpSession session = request.getSession(true);
                session.setAttribute("admin", admin.getEmail());

                return Response.ok("{\"message\":\"Login success\"}")
                        .type(MediaType.APPLICATION_JSON)
                        .build();
            }

            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity("{\"message\":\"Invalid credentials\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError().build();
        }
    }



    @GET
    @Path("/check-session")
    @Produces(MediaType.APPLICATION_JSON)
    public Response checkSession(@Context HttpServletRequest request){

        HttpSession session = request.getSession(false);

        if(session != null && session.getAttribute("admin") != null){
            return Response.ok("{\"status\":true}").build();
        } else {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity("{\"status\":false}")
                    .build();
        }
    }

    //logoutapi
    @POST
    @Path("/logout")
    public Response logout(@Context HttpServletRequest request){

        HttpSession session = request.getSession(false);

        if(session != null){
            session.invalidate(); //destroy session
        }

        return Response.ok("{\"message\":\"Logged out\"}").build();
    }


}