<?php

include_once '../config/database.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $database = new Database();
    $db = $database->getConnection();

    $data = json_decode(file_get_contents("php://input"));

    if (isset($data->action)) {
        if ($data->action == 'register') {
            // User registration
            if (!empty($data->name) && !empty($data->email) && !empty($data->password)) {
                $query = "INSERT INTO users SET name=:name, email=:email, password_hash=:password_hash";
                $stmt = $db->prepare($query);

                $password_hash = password_hash($data->password, PASSWORD_DEFAULT);

                $stmt->bindParam(":name", $data->name);
                $stmt->bindParam(":email", $data->email);
                $stmt->bindParam(":password_hash", $password_hash);

                if ($stmt->execute()) {
                    $_SESSION['user_id'] = $db->lastInsertId();
                    $_SESSION['user_name'] = $data->name;
                    $_SESSION['user_email'] = $data->email;

                    echo json_encode(array(
                        "success" => true,
                        "message" => "User registered successfully",
                        "user" => array(
                            "id" => $_SESSION['user_id'],
                            "name" => $data->name,
                            "email" => $data->email
                        )
                    ));
                } else {
                    echo json_encode(array("success" => false, "message" => "Registration failed"));
                }
            }
        } elseif ($data->action == 'login') {
            // User login
            if (!empty($data->email) && !empty($data->password)) {
                $query = "SELECT id, name, email, password_hash FROM users WHERE email = :email";
                $stmt = $db->prepare($query);
                $stmt->bindParam(":email", $data->email);
                $stmt->execute();

                if ($stmt->rowCount() == 1) {
                    $row = $stmt->fetch(PDO::FETCH_ASSOC);
                    if (password_verify($data->password, $row['password_hash'])) {
                        $_SESSION['user_id'] = $row['id'];
                        $_SESSION['user_name'] = $row['name'];
                        $_SESSION['user_email'] = $row['email'];

                        echo json_encode(array(
                            "success" => true,
                            "message" => "Login successful",
                            "user" => array(
                                "id" => $row['id'],
                                "name" => $row['name'],
                                "email" => $row['email']
                            )
                        ));
                    } else {
                        echo json_encode(array("success" => false, "message" => "Invalid password"));
                    }
                } else {
                    echo json_encode(array("success" => false, "message" => "User not found"));
                }
            }
        } elseif ($data->action == 'logout') {
            // Logout
            session_destroy();
            echo json_encode(array("success" => true, "message" => "Logged out successfully"));
        } elseif ($data->action == 'admin_login') {
            // Admin login (by username)
            if (!empty($data->username) && !empty($data->password)) {
                $query = "SELECT id, username, password_hash FROM admins WHERE username = :username";
                $stmt = $db->prepare($query);
                $stmt->bindParam(":username", $data->username);
                $stmt->execute();

                if ($stmt->rowCount() == 1) {
                    $row = $stmt->fetch(PDO::FETCH_ASSOC);
                    if (password_verify($data->password, $row['password_hash'])) {
                        $_SESSION['admin_id'] = $row['id'];
                        $_SESSION['admin_username'] = $row['username'];
                        echo json_encode(array(
                            "success" => true,
                            "message" => "Admin login successful",
                            "admin" => array(
                                "id" => $row['id'],
                                "username" => $row['username']
                            )
                        ));
                    } else {
                        echo json_encode(array("success" => false, "message" => "Invalid password"));
                    }
                } else {
                    echo json_encode(array("success" => false, "message" => "Admin not found"));
                }
            }
        }
    }
} elseif ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Check if user is logged in
    if (isset($_SESSION['user_id'])) {
        echo json_encode(array(
            "success" => true,
            "user" => array(
                "id" => $_SESSION['user_id'],
                "name" => $_SESSION['user_name'],
                "email" => $_SESSION['user_email']
            )
        ));
    } elseif (isset($_SESSION['admin_id'])) {
        echo json_encode(array(
            "success" => true,
            "admin" => array(
                "id" => $_SESSION['admin_id'],
                "username" => $_SESSION['admin_username']
            )
        ));
    } else {
        echo json_encode(array("success" => false, "message" => "Not logged in"));
    }
}
?>