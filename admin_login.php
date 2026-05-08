<?php
session_start();
header('Content-Type: application/json');
$conn = new mysqli("localhost", "root", "", "extrotech");

$username = $conn->real_escape_string($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

$sql = "SELECT * FROM admins WHERE username = '$username'";
$result = $conn->query($sql);

if ($result->num_rows === 1) {
  $user = $result->fetch_assoc();
  if (password_verify($password, $user['password_hash'])) {
    $_SESSION['admin'] = true;
    echo json_encode(["success" => true]);
  } else {
    echo json_encode(["success" => false, "message" => "Invalid credentials"]);
  }
} else {
  echo json_encode(["success" => false, "message" => "Invalid credentials"]);
}
$conn->close();
?>