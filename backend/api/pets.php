<?php
include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    if (isset($_GET['id'])) {
        // Get single pet
        $query = "SELECT * FROM pets_for_adoption WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_GET['id']]);
        $pet = $stmt->fetch(PDO::FETCH_ASSOC);
        
        echo json_encode($pet);
    } else {
        // Get all pets
        $query = "SELECT * FROM pets_for_adoption WHERE status = 'available' ORDER BY created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $pets = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($pets);
    }
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Add new pet (admin only)
    $data = json_decode(file_get_contents("php://input"));
    
    $query = "INSERT INTO pets_for_adoption SET 
              name=:name, type=:type, breed=:breed, age=:age, gender=:gender, 
              size=:size, description=:description, image_path=:image_path, 
              shelter_name=:shelter_name, shelter_contact=:shelter_contact";
    
    $stmt = $db->prepare($query);
    
    $stmt->bindParam(":name", $data->name);
    $stmt->bindParam(":type", $data->type);
    $stmt->bindParam(":breed", $data->breed);
    $stmt->bindParam(":age", $data->age);
    $stmt->bindParam(":gender", $data->gender);
    $stmt->bindParam(":size", $data->size);
    $stmt->bindParam(":description", $data->description);
    $stmt->bindParam(":image_path", $data->image_path);
    $stmt->bindParam(":shelter_name", $data->shelter_name);
    $stmt->bindParam(":shelter_contact", $data->shelter_contact);
    
    if ($stmt->execute()) {
        echo json_encode(array("success" => true, "message" => "Pet added successfully"));
    } else {
        echo json_encode(array("success" => false, "message" => "Failed to add pet"));
    }
}
?>