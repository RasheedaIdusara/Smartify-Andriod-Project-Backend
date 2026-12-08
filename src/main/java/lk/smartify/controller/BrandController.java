package lk.smartify.controller;

import lk.smartify.model.Brand;
import com.google.cloud.firestore.Firestore;
import com.google.firebase.cloud.FirestoreClient;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;
import java.util.UUID;

@Path("/brands")
public class BrandController {

    //  GET BRANDS (with OR without category filter)
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response getBrands(@QueryParam("categoryId") String categoryId) {

        try {
            Firestore db = FirestoreClient.getFirestore();
            List<Brand> list;

            //  IMPORTANT FIX
            if (categoryId != null && !categoryId.isEmpty()) {

                list = db.collection("brands")
                        .whereEqualTo("categoryId", categoryId)
                        .get()
                        .get()
                        .toObjects(Brand.class);

            } else {

                // no filter → return ALL brands
                list = db.collection("brands")
                        .get()
                        .get()
                        .toObjects(Brand.class);
            }

            return Response.ok(list).build();

        } catch (Exception e) {
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error loading brands\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    //  ADD BRAND
    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addBrand(Brand brand) {

        try {
            Firestore db = FirestoreClient.getFirestore();

            String id = UUID.randomUUID().toString();
            brand.setBrandId(id);

            db.collection("brands")
                    .document(id)
                    .set(brand);

            return Response.ok("{\"message\":\"Brand added\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();

        } catch (Exception e) {
            e.printStackTrace();
            return Response.serverError()
                    .entity("{\"message\":\"Error adding brand\"}")
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }
}