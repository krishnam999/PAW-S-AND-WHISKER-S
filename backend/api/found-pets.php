<?php
include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Get approved found pets
    $query = "SELECT * FROM found_pets WHERE status = 'approved' ORDER BY created_at DESC";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $pets = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($pets);
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Report found pet
    $data = json_decode(file_get_contents("php://input"));
    
    $user_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;
    
    $query = "INSERT INTO found_pets SET 
              user_id=:user_id, type=:type, breed=:breed, description=:description, 
              found_location=:location, found_date=:date, image_path=:image_path, 
              contact_info=:contact_info";
    
    $stmt = $db->prepare($query);
    
    $stmt->bindParam(":user_id", $user_id);
    $stmt->bindParam(":type", $data->type);
    $stmt->bindParam(":breed", $data->breed);
    $stmt->bindParam(":description", $data->description);
    $stmt->bindParam(":location", $data->foundLocation);
    $stmt->bindParam(":date", $data->foundDate);
    $stmt->bindParam(":image_path", $data->image_path);
    $stmt->bindParam(":contact_info", $data->contactInfo);
    
    if ($stmt->execute()) {
        echo json_encode(array("success" => true, "message" => "Found pet report submitted successfully"));
    } else {
        echo json_encode(array("success" => false, "message" => "Failed to submit report"));
    }
}
?>