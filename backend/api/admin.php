<?php
include_once '../config/database.php';

// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    http_response_code(401);
    echo json_encode(array("success" => false, "message" => "Unauthorized"));
    exit;
}

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Get dashboard statistics
    if (isset($_GET['action']) && $_GET['action'] == 'stats') {
        // Count total pets for adoption
        $petsQuery = "SELECT COUNT(*) as total_pets FROM pets_for_adoption";
        $petsStmt = $db->prepare($petsQuery);
        $petsStmt->execute();
        $totalPets = $petsStmt->fetch(PDO::FETCH_ASSOC)['total_pets'];

        // Count pending lost pets
        $lostQuery = "SELECT COUNT(*) as pending_lost FROM lost_pets WHERE status = 'pending'";
        $lostStmt = $db->prepare($lostQuery);
        $lostStmt->execute();
        $pendingLost = $lostStmt->fetch(PDO::FETCH_ASSOC)['pending_lost'];

        // Count pending found pets
        $foundQuery = "SELECT COUNT(*) as pending_found FROM found_pets WHERE status = 'pending'";
        $foundStmt = $db->prepare($foundQuery);
        $foundStmt->execute();
        $pendingFound = $foundStmt->fetch(PDO::FETCH_ASSOC)['pending_found'];

        // Count total users
        $usersQuery = "SELECT COUNT(*) as total_users FROM users";
        $usersStmt = $db->prepare($usersQuery);
        $usersStmt->execute();
        $totalUsers = $usersStmt->fetch(PDO::FETCH_ASSOC)['total_users'];

        echo json_encode(array(
            "success" => true,
            "stats" => array(
                "total_pets" => $totalPets,
                "pending_lost" => $pendingLost,
                "pending_found" => $pendingFound,
                "total_users" => $totalUsers
            )
        ));
    }
    // List lost or found reports by status
    elseif (isset($_GET['action']) && $_GET['action'] == 'list_reports') {
        $type = isset($_GET['type']) ? $_GET['type'] : 'lost';
        $status = isset($_GET['status']) ? $_GET['status'] : 'pending';
        if ($type === 'lost') {
            $q = ($status === 'all')
                ? "SELECT * FROM lost_pets ORDER BY created_at DESC"
                : "SELECT * FROM lost_pets WHERE status = :status ORDER BY created_at DESC";
            $stmt = $db->prepare($q);
            if ($status !== 'all')
                $stmt->bindParam(":status", $status);
        } else {
            $q = ($status === 'all')
                ? "SELECT * FROM found_pets ORDER BY created_at DESC"
                : "SELECT * FROM found_pets WHERE status = :status ORDER BY created_at DESC";
            $stmt = $db->prepare($q);
            if ($status !== 'all')
                $stmt->bindParam(":status", $status);
        }
        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(array("success" => true, "items" => $rows));
    }

    // Get recent activity
    elseif (isset($_GET['action']) && $_GET['action'] == 'recent_activity') {
        $activity = array();

        // Get recent lost pets
        $lostQuery = "SELECT * FROM lost_pets ORDER BY created_at DESC LIMIT 5";
        $lostStmt = $db->prepare($lostQuery);
        $lostStmt->execute();
        $recentLost = $lostStmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($recentLost as $lost) {
            $activity[] = array(
                "type" => "lost",
                "id" => $lost['id'],
                "name" => $lost['name'],
                "status" => $lost['status'],
                "created_at" => $lost['created_at'],
                "message" => "Lost pet report: " . $lost['name']
            );
        }

        // Get recent found pets
        $foundQuery = "SELECT * FROM found_pets ORDER BY created_at DESC LIMIT 5";
        $foundStmt = $db->prepare($foundQuery);
        $foundStmt->execute();
        $recentFound = $foundStmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($recentFound as $found) {
            $activity[] = array(
                "type" => "found",
                "id" => $found['id'],
                "name" => "Found " . $found['type'],
                "status" => $found['status'],
                "created_at" => $found['created_at'],
                "message" => "Found pet report: " . $found['type']
            );
        }

        // Sort by creation date
        usort($activity, function ($a, $b) {
            return strtotime($b['created_at']) - strtotime($a['created_at']);
        });

        // Take only latest 5
        $activity = array_slice($activity, 0, 5);

        echo json_encode(array(
            "success" => true,
            "activity" => $activity
        ));
    }

    // (A) List all pets for adoption for admin panel
    elseif (isset($_GET['action']) && $_GET['action'] == 'list_pets') {
        $query = "SELECT * FROM pets_for_adoption ORDER BY created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(array("success" => true, "pets" => $rows));
    }

} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    // Approve lost pet report
    if (isset($data->action) && $data->action == 'approve_lost') {
        $query = "UPDATE lost_pets SET status = 'approved' WHERE id = ?";
        $stmt = $db->prepare($query);

        if ($stmt->execute([$data->report_id])) {
            echo json_encode(array("success" => true, "message" => "Lost pet report approved"));
        } else {
            echo json_encode(array("success" => false, "message" => "Failed to approve report"));
        }
    }

    // Delete lost pet report
    elseif (isset($data->action) && $data->action == 'delete_lost') {
        $query = "DELETE FROM lost_pets WHERE id = ?";
        $stmt = $db->prepare($query);

        if ($stmt->execute([$data->report_id])) {
            echo json_encode(array("success" => true, "message" => "Lost pet report deleted"));
        } else {
            echo json_encode(array("success" => false, "message" => "Failed to delete report"));
        }
    }

    // Approve found pet report
    elseif (isset($data->action) && $data->action == 'approve_found') {
        $query = "UPDATE found_pets SET status = 'approved' WHERE id = ?";
        $stmt = $db->prepare($query);

        if ($stmt->execute([$data->report_id])) {
            echo json_encode(array("success" => true, "message" => "Found pet report approved"));
        } else {
            echo json_encode(array("success" => false, "message" => "Failed to approve report"));
        }
    }

    // Delete found pet report
    elseif (isset($data->action) && $data->action == 'delete_found') {
        $query = "DELETE FROM found_pets WHERE id = ?";
        $stmt = $db->prepare($query);

        if ($stmt->execute([$data->report_id])) {
            echo json_encode(array("success" => true, "message" => "Found pet report deleted"));
        } else {
            echo json_encode(array("success" => false, "message" => "Failed to delete report"));
        }
    }

    // Add new pet for adoption
    elseif (isset($data->action) && $data->action == 'add_pet') {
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

    // Delete pet from adoption
    elseif (isset($data->action) && $data->action == 'delete_pet') {
        $query = "DELETE FROM pets_for_adoption WHERE id = ?";
        $stmt = $db->prepare($query);

        if ($stmt->execute([$data->pet_id])) {
            echo json_encode(array("success" => true, "message" => "Pet deleted successfully"));
        } else {
            echo json_encode(array("success" => false, "message" => "Failed to delete pet"));
        }
    }

    // (B) Update existing pet (admin)
    elseif (isset($data->action) && $data->action == 'update_pet') {
        $query = "UPDATE pets_for_adoption SET 
            name = :name, type = :type, breed = :breed, age = :age, gender = :gender,
            size = :size, description = :description, image_path = :image_path,
            shelter_name = :shelter_name, shelter_contact = :shelter_contact
            WHERE id = :id";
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
        $stmt->bindParam(":id", $data->id);
        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Pet updated successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to update pet"]);
        }
    }
    // (C1) Update lost report (admin)
    elseif (isset($data->action) && $data->action == 'update_lost') {
        $query = "UPDATE lost_pets SET name=:name, type=:type, breed=:breed, description=:description,
                  last_seen_location=:location, last_seen_date=:date, image_path=:image_path, contact_info=:contact_info
                  WHERE id=:id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(":name", $data->name);
        $stmt->bindParam(":type", $data->type);
        $stmt->bindParam(":breed", $data->breed);
        $stmt->bindParam(":description", $data->description);
        $stmt->bindParam(":location", $data->last_seen_location);
        $stmt->bindParam(":date", $data->last_seen_date);
        $stmt->bindParam(":image_path", $data->image_path);
        $stmt->bindParam(":contact_info", $data->contact_info);
        $stmt->bindParam(":id", $data->id);
        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Lost report updated."]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to update lost report"]);
        }
    }
    // (C2) Update found report (admin)
    elseif (isset($data->action) && $data->action == 'update_found') {
        $query = "UPDATE found_pets SET type=:type, breed=:breed, description=:description, found_location=:location,
                  found_date=:date, image_path=:image_path, contact_info=:contact_info WHERE id=:id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(":type", $data->type);
        $stmt->bindParam(":breed", $data->breed);
        $stmt->bindParam(":description", $data->description);
        $stmt->bindParam(":location", $data->found_location);
        $stmt->bindParam(":date", $data->found_date);
        $stmt->bindParam(":image_path", $data->image_path);
        $stmt->bindParam(":contact_info", $data->contact_info);
        $stmt->bindParam(":id", $data->id);
        if ($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Found report updated."]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to update found report"]);
        }
    }
}
?>