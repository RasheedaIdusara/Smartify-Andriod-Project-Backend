package lk.smartify.config;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.Provider;

import java.io.IOException;
import java.util.Set;

@Provider
public class CorsFilter implements ContainerRequestFilter, ContainerResponseFilter {

    private static final Set<String> ALLOWED_ORIGINS = Set.of(
            "http://localhost:63342",
            "http://localhost:63343"
    );

    @Override
    public void filter(ContainerRequestContext requestContext)
            throws IOException {

        if (requestContext.getMethod().equalsIgnoreCase("OPTIONS")) {
            requestContext.abortWith(
                    Response.status(Response.Status.OK).build()
            );
        }
    }

    @Override
    public void filter(ContainerRequestContext requestContext,
                       ContainerResponseContext responseContext)
            throws IOException {

        String origin = requestContext.getHeaderString("Origin");

        if (origin != null && ALLOWED_ORIGINS.contains(origin)) {

            responseContext.getHeaders().putSingle(
                    "Access-Control-Allow-Origin",
                    origin
            );

            responseContext.getHeaders().putSingle(
                    "Access-Control-Allow-Credentials",
                    "true"
            );

            responseContext.getHeaders().putSingle(
                    "Access-Control-Allow-Headers",
                    "Origin, Content-Type, Accept, Authorization"
            );

            responseContext.getHeaders().putSingle(
                    "Access-Control-Allow-Methods",
                    "GET, POST, PUT, DELETE, OPTIONS, HEAD"
            );

            responseContext.getHeaders().putSingle(
                    "Vary",
                    "Origin"
            );
        }
    }
}