<?php
include_once '../config/database.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Get approved lost pets
    $query = "SELECT * FROM lost_pets WHERE status = 'approved' ORDER BY created_at DESC";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $pets = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($pets);
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Report lost pet
    $user_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;

    // Handle file upload
    $image_path = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $upload_dir = '../uploads/';
        $file_extension = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $allowed_extensions = array('jpg', 'jpeg', 'png', 'gif');

        if (in_array($file_extension, $allowed_extensions)) {
            $unique_filename = uniqid() . '.' . $file_extension;
            $target_path = $upload_dir . $unique_filename;

            if (move_uploaded_file($_FILES['image']['tmp_name'], $target_path)) {
                $image_path = 'uploads/' . $unique_filename;
            }
        }
    }

    $query = "INSERT INTO lost_pets SET 
              user_id=:user_id, name=:name, type=:type, breed=:breed, 
              description=:description, last_seen_location=:location, 
              last_seen_date=:date, image_path=:image_path, contact_info=:contact_info";

    $stmt = $db->prepare($query);

    $stmt->bindParam(":user_id", $user_id);
    $stmt->bindParam(":name", $_POST['name']);
    $stmt->bindParam(":type", $_POST['type']);
    $stmt->bindParam(":breed", $_POST['breed']);
    $stmt->bindParam(":description", $_POST['description']);
    $stmt->bindParam(":location", $_POST['lastSeenLocation']);
    $stmt->bindParam(":date", $_POST['lastSeenDate']);
    $stmt->bindParam(":image_path", $image_path);
    $stmt->bindParam(":contact_info", $_POST['contactInfo']);

    if ($stmt->execute()) {
        echo json_encode(array(
            "success" => true,
            "message" => "Lost pet report submitted successfully",
            "image_path" => $image_path
        ));
    } else {
        echo json_encode(array("success" => false, "message" => "Failed to submit report"));
    }
}
?>