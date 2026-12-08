package lk.smartify.controller;

import com.google.cloud.firestore.Firestore;
import com.google.firebase.cloud.FirestoreClient;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import lk.smartify.model.Product;

import java.util.List;
import java.util.UUID;

@Path("/products")
public class ProductController {

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addProduct(Product product){

        try {
            String id = UUID.randomUUID().toString();
            product.setProductId(id);

            Firestore db = FirestoreClient.getFirestore();

            db.collection("products")
                    .document(id)
                    .set(product);

            return Response.ok(product).build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error saving product\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllProducts(){

        try {
            Firestore db = FirestoreClient.getFirestore();

            List<Product> list = db.collection("products")
                    .get()
                    .get()
                    .toObjects(Product.class);

            return Response.ok(list).build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error loading products\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    @DELETE
    @Path("/{id}")
    public Response deleteProduct(@PathParam("id") String id){

        try {
            Firestore db = FirestoreClient.getFirestore();

            db.collection("products").document(id).delete();

            return Response.ok().build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError().build();
        }
    }

    @PUT
    @Path("/{id}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateProduct(@PathParam("id") String id, Product product){

        try {
            Firestore db = FirestoreClient.getFirestore();

            product.setProductId(id);

            db.collection("products")
                    .document(id)
                    .set(product); // overwrite

            return Response.ok(product).build();

        } catch (Exception e){
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error updating product\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

}