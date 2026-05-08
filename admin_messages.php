<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['admin'])) {
  echo json_encode([]);
  exit();
}

$conn = new mysqli("localhost", "root", "", "extrotech");
$result = $conn->query("SELECT * FROM messages ORDER BY created_at DESC");
$messages = [];
while ($row = $result->fetch_assoc()) {
  $messages[] = $row;
}
echo json_encode($messages);
$conn->close();
?>
### 8. NEW FILE 4: admin_logout.php
<?php
session_start();
session_destroy();
header('Content-Type: application/json');
echo json_encode(["success" => true]);
?>