package lk.smartify.controller;

import com.google.cloud.firestore.Firestore;
import com.google.firebase.cloud.FirestoreClient;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import lk.smartify.model.Admin;
import lk.smartify.model.User;

import java.util.List;

@Path("/users")
public class UserController {

    // GET ALL USERS
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllUsers(){

        try {
            Firestore db = FirestoreClient.getFirestore();

            List<User> list = db.collection("users")
                    .get()
                    .get()
                    .toObjects(User.class);

            return Response.ok(list).build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error loading users\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    //UPDATE STATUS
    @PUT
    @Path("/{id}/status")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateUserStatus(@PathParam("id") String id, User user){

        try {
            Firestore db = FirestoreClient.getFirestore();

            db.collection("users")
                    .document(id)
                    .update("status", user.getStatus());

            return Response.ok("{\"message\":\"Status updated\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError().build();
        }
    }

}
