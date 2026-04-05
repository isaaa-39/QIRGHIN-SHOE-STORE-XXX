<?php
// Enable error reporting to see what's wrong in the browser
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$conn = new mysqli("localhost", "root", "", "qirghin_store");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$action = $_GET['action'] ?? '';

if ($action === "products") {
    $result = $conn->query("SELECT * FROM products");
    $products = [];

    while ($row = $result->fetch_assoc()) {
        // HINT: If 'sizes' in DB is not valid JSON, this becomes null
        $decoded_sizes = json_decode($row['sizes']);
        $row['sizes'] = $decoded_sizes ? $decoded_sizes : []; 
        $products[] = $row;
    }

    header('Content-Type: application/json');
    echo json_encode($products);
}
?>