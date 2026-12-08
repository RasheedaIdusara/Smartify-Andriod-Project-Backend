package lk.smartify.controller;

import com.google.cloud.firestore.Firestore;
import com.google.firebase.cloud.FirestoreClient;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import lk.smartify.model.Category;

import java.util.List;
import java.util.UUID;

@Path("/categories")
public class CategoryController {

    //  GET ALL CATEGORIES
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getCategories() {

        try {
            Firestore db = FirestoreClient.getFirestore();

            List<Category> list = db.collection("categories")
                    .get()
                    .get()
                    .toObjects(Category.class);

            return Response.ok(list).build();

        } catch (Exception e) {
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error loading categories\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    //  ADD CATEGORY
    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addCategory(Category category) {

        try {
            Firestore db = FirestoreClient.getFirestore();

            String id = UUID.randomUUID().toString();
            category.setCategoryId(id);

            db.collection("categories")
                    .document(id)
                    .set(category);

            return Response.ok("{\"message\":\"Category added\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();

        } catch (Exception e) {
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error adding category\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }
}