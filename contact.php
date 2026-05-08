<?php
header('Content-Type: application/json');
$conn = new mysqli("localhost", "root", "", "extrotech");

if ($conn->connect_error) {
  echo json_encode(["success" => false, "message" => "Database connection failed"]);
  exit();
}

$name = $conn->real_escape_string($_POST['name'] ?? '');
$email = $conn->real_escape_string($_POST['email'] ?? '');
$subject = $conn->real_escape_string($_POST['subject'] ?? '');
$message = $conn->real_escape_string($_POST['message'] ?? '');

if (empty($name) || empty($email) || empty($subject) || empty($message)) {
  echo json_encode(["success" => false, "message" => "All fields are required"]);
  exit();
}

$sql = "INSERT INTO messages (name, email, subject, message) VALUES ('$name', '$email', '$subject', '$message')";
if ($conn->query($sql) === TRUE) {
  echo json_encode(["success" => true, "message" => "Message sent successfully!"]);
} else {
  echo json_encode(["success" => false, "message" => "Failed to send message"]);
}
$conn->close();
?>