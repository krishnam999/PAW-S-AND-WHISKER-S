<?php
include_once '../config/database.php';

// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    header("Location: index.php");
    exit;
}

$database = new Database();
$db = $database->getConnection();

// Handle form submissions
if ($_POST) {
    if (isset($_POST['add_pet'])) {
        // Add new pet
        $query = "INSERT INTO pets_for_adoption SET 
                  name=?, type=?, breed=?, age=?, gender=?, size=?, 
                  description=?, image_path=?, shelter_name=?, shelter_contact=?";
        
        $stmt = $db->prepare($query);
        $stmt->execute([
            $_POST['name'], $_POST['type'], $_POST['breed'], $_POST['age'],
            $_POST['gender'], $_POST['size'], $_POST['description'],
            $_POST['image_path'], $_POST['shelter_name'], $_POST['shelter_contact']
        ]);
    } elseif (isset($_POST['delete_pet'])) {
        // Delete pet
        $query = "DELETE FROM pets_for_adoption WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_POST['pet_id']]);
    }
}

// Get all pets
$query = "SELECT * FROM pets_for_adoption ORDER BY created_at DESC";
$stmt = $db->prepare($query);
$stmt->execute();
$pets = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Pets - Admin Panel</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <?php include 'partials/header.php'; ?>
    
    <div class="container mx-auto px-4 py-8">
        <h1 class="text-3xl font-bold mb-8">Manage Adoption Pets</h1>
        
        <!-- Add Pet Form -->
        <div class="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 class="text-xl font-bold mb-4">Add New Pet</h2>
            <form method="POST" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="name" placeholder="Pet Name" required class="border p-2 rounded">
                <select name="type" required class="border p-2 rounded">
                    <option value="">Select Type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="other">Other</option>
                </select>
                <input type="text" name="breed" placeholder="Breed" class="border p-2 rounded">
                <input type="text" name="age" placeholder="Age" class="border p-2 rounded">
                <select name="gender" class="border p-2 rounded">
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
                <select name="size" class="border p-2 rounded">
                    <option value="">Select Size</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
                <textarea name="description" placeholder="Description" class="border p-2 rounded md:col-span-2"></textarea>
                <input type="text" name="image_path" placeholder="Image Path" class="border p-2 rounded">
                <input type="text" name="shelter_name" placeholder="Shelter Name" class="border p-2 rounded">
                <input type="text" name="shelter_contact" placeholder="Shelter Contact" class="border p-2 rounded">
                <button type="submit" name="add_pet" class="bg-green-500 text-white p-2 rounded md:col-span-2">
                    Add Pet
                </button>
            </form>
        </div>
        
        <!-- Pets List -->
        <div class="bg-white p-6 rounded-lg shadow-md">
            <h2 class="text-xl font-bold mb-4">Current Pets</h2>
            <div class="overflow-x-auto">
                <table class="w-full border-collapse border border-gray-300">
                    <thead>
                        <tr class="bg-gray-100">
                            <th class="border border-gray-300 p-2">ID</th>
                            <th class="border border-gray-300 p-2">Name</th>
                            <th class="border border-gray-300 p-2">Type</th>
                            <th class="border border-gray-300 p-2">Breed</th>
                            <th class="border border-gray-300 p-2">Age</th>
                            <th class="border border-gray-300 p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($pets as $pet): ?>
                        <tr>
                            <td class="border border-gray-300 p-2"><?php echo $pet['id']; ?></td>
                            <td class="border border-gray-300 p-2"><?php echo htmlspecialchars($pet['name']); ?></td>
                            <td class="border border-gray-300 p-2"><?php echo ucfirst($pet['type']); ?></td>
                            <td class="border border-gray-300 p-2"><?php echo htmlspecialchars($pet['breed']); ?></td>
                            <td class="border border-gray-300 p-2"><?php echo htmlspecialchars($pet['age']); ?></td>
                            <td class="border border-gray-300 p-2">
                                <form method="POST" class="inline">
                                    <input type="hidden" name="pet_id" value="<?php echo $pet['id']; ?>">
                                    <button type="submit" name="delete_pet" 
                                            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                            onclick="return confirm('Are you sure?')">
                                        Delete
                                    </button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>