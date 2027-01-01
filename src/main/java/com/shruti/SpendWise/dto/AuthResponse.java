
package com.shruti.SpendWise.dto;

public class AuthResponse {

    private String token;
    private String tokenType;
    private String name;
    private String email;

    public AuthResponse() {
    }

    public AuthResponse(String token, String name, String email) {
        this.token = token;
        this.tokenType = "Bearer";
        this.name = name;
        this.email = email;
    }

    public String getToken() {
        return token;
    }

    public String getTokenType() {
        return tokenType;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}
