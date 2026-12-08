package com.bootcamp.demo.services;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

import org.springframework.stereotype.Service;

import com.bootcamp.demo.models.User;

@Service
public class UserService {

    private final List<User> users = new ArrayList<>();
    private int nextId = 3;

    public UserService() {
        users.add(new User(1, "/images/john.png", "John Doe", "Male"));
        users.add(new User(2, "/images/jane.png", "Jane Doe", "Female"));
    }

    public List<User> getAllUsers() {
        return new ArrayList<>(users);
    }

    public User getUserById(int id) {
        for (int i = 0; i < users.size(); i++) {
            if (users.get(i).getId() == id) {
                return users.get(i);
            }
        }
        return null;
    }

    public User myRandomUser() {
        if (users.isEmpty()) {
            return null;
        }

        int randomIndex = ThreadLocalRandom.current().nextInt(users.size());
        return users.get(randomIndex);
    }

    public User addUser(User user) {
        user.setId(nextId++);
        users.add(user);
        return user;
    }

    public User updateUser(int id, User updatedUser) {
        for (int i = 0; i < users.size(); i++) {
            User temp = users.get(i);
            if (temp.getId() == id) {
                temp.setName(updatedUser.getName());
                temp.setGender(updatedUser.getGender());
                temp.setImage(updatedUser.getImage());
                return temp;
            }
        }
        return null;
    }

    public boolean deleteUser(int id) {
        return users.removeIf(user -> user.getId() == id);
    }
}

