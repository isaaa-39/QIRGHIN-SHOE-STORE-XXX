<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "qirghin_store");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

$action = $data['action'] ?? '';
$username = trim($data['username'] ?? '');
$password = trim($data['password'] ?? '');

if ($action === "signup") {
    if ($username === "" || $password === "") {
        echo json_encode(["success" => false, "message" => "Fill all fields"]);
        exit();
    }

    $check = $conn->prepare("SELECT id FROM users WHERE username = ?");
    $check->bind_param("s", $username);
    $check->execute();
    $result = $check->get_result();

    if ($result->num_rows > 0) {
        echo json_encode(["success" => false, "message" => "Username already exists"]);
        exit();
    }

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    $stmt->bind_param("ss", $username, $hashedPassword);

    if ($stmt->execute()) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => "Could not create account"]);
    }

    exit();
}

if ($action === "login") {
    if ($username === "" || $password === "") {
        echo json_encode(["success" => false, "message" => "Fill all fields"]);
        exit();
    }

    $stmt = $conn->prepare("SELECT password FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        if (password_verify($password, $row['password'])) {
            echo json_encode(["success" => true]);
        } else {
            echo json_encode(["success" => false, "message" => "Wrong password"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "User not found"]);
    }

    exit();
}

echo json_encode(["success" => false, "message" => "Invalid action"]);
?>