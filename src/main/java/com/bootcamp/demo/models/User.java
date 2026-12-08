package com.bootcamp.demo.models;

public class User {

    private int id;
    private String image;
    private String name;
    private String gender;

    public User() {
    }

    public User(int id, String image, String name, String gender) {
        this.id = id;
        this.image = image;
        this.name = name;
        this.gender = gender;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }
}
