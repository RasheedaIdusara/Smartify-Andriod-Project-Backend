package lk.smartify.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class User {

    private String uid;

    private String name;

    private String email;

    private String password;

    private String mobileNumber;

    private String profileImageUrl;

    private String role; // ADMIN / USER

    private String status; // ACTIVE / INACTIVE

}
