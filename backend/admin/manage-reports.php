<?php
include_once '../config/database.php';

// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    header("Location: index.php");
    exit;
}

$database = new Database();
$db = $database->getConnection();

// Handle report actions
if ($_POST) {
    if (isset($_POST['approve_lost'])) {
        $query = "UPDATE lost_pets SET status = 'approved' WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_POST['report_id']]);
    } elseif (isset($_POST['delete_lost'])) {
        $query = "DELETE FROM lost_pets WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_POST['report_id']]);
    } elseif (isset($_POST['approve_found'])) {
        $query = "UPDATE found_pets SET status = 'approved' WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_POST['report_id']]);
    } elseif (isset($_POST['delete_found'])) {
        $query = "DELETE FROM found_pets WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_POST['report_id']]);
    }
}

// Get all reports
$lostPetsQuery = "SELECT lp.*, u.name as user_name FROM lost_pets lp LEFT JOIN users u ON lp.user_id = u.id ORDER BY lp.created_at DESC";
$foundPetsQuery = "SELECT fp.*, u.name as user_name FROM found_pets fp LEFT JOIN users u ON fp.user_id = u.id ORDER BY fp.created_at DESC";

$lostStmt = $db->prepare($lostPetsQuery);
$lostStmt->execute();
$lostPets = $lostStmt->fetchAll(PDO::FETCH_ASSOC);

$foundStmt = $db->prepare($foundPetsQuery);
$foundStmt->execute();
$foundPets = $foundStmt->fetchAll(PDO::FETCH_ASSOC);

// Count pending reports
$pendingLost = array_filter($lostPets, function($pet) {
    return $pet['status'] === 'pending';
});

$pendingFound = array_filter($foundPets, function($pet) {
    return $pet['status'] === 'pending';
});
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Reports - Admin Panel</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet" href="../../assets/css/admin.css">
</head>
<body class="bg-gray-100">
    <?php include 'partials/header.php'; ?>
    
    <div class="container mx-auto px-4 py-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="bg-white p-6 rounded-lg shadow-md">
                <div class="flex items-center">
                    <div class="p-3 bg-red-100 rounded-lg">
                        <i class="fas fa-search text-red-600 text-xl"></i>
                    </div>
                    <div class="ml-4">
                        <h3 class="text-sm font-medium text-gray-500">Pending Lost Reports</h3>
                        <p class="text-2xl font-semibold text-gray-900"><?php echo count($pendingLost); ?></p>
                    </div>
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-md">
                <div class="flex items-center">
                    <div class="p-3 bg-green-100 rounded-lg">
                        <i class="fas fa-home text-green-600 text-xl"></i>
                    </div>
                    <div class="ml-4">
                        <h3 class="text-sm font-medium text-gray-500">Pending Found Reports</h3>
                        <p class="text-2xl font-semibold text-gray-900"><?php echo count($pendingFound); ?></p>
                    </div>
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-md">
                <div class="flex items-center">
                    <div class="p-3 bg-blue-100 rounded-lg">
                        <i class="fas fa-list text-blue-600 text-xl"></i>
                    </div>
                    <div class="ml-4">
                        <h3 class="text-sm font-medium text-gray-500">Total Reports</h3>
                        <p class="text-2xl font-semibold text-gray-900"><?php echo count($lostPets) + count($foundPets); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Lost Pets Reports -->
        <div class="bg-white rounded-lg shadow-md mb-8">
            <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                    <i class="fas fa-search text-red-500 mr-2"></i>
                    Lost Pet Reports
                    <span class="ml-2 bg-red-100 text-red-800 text-sm px-2 py-1 rounded-full">
                        <?php echo count($lostPets); ?> total
                    </span>
                </h2>
            </div>
            
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet Info</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        <?php foreach ($lostPets as $pet): ?>
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#<?php echo $pet['id']; ?></td>
                            <td class="px-6 py-4">
                                <div class="flex items-center">
                                    <?php if ($pet['image_path']): ?>
                                    <img class="h-10 w-10 rounded-full object-cover mr-3" src="<?php echo htmlspecialchars($pet['image_path']); ?>" alt="<?php echo htmlspecialchars($pet['name']); ?>">
                                    <?php else: ?>
                                    <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                                        <i class="fas fa-paw text-gray-400"></i>
                                    </div>
                                    <?php endif; ?>
                                    <div>
                                        <div class="text-sm font-medium text-gray-900"><?php echo htmlspecialchars($pet['name']); ?></div>
                                        <div class="text-sm text-gray-500 capitalize"><?php echo $pet['type']; ?> • <?php echo htmlspecialchars($pet['breed']); ?></div>
                                        <?php if ($pet['user_name']): ?>
                                        <div class="text-xs text-gray-400">By: <?php echo htmlspecialchars($pet['user_name']); ?></div>
                                        <?php endif; ?>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo htmlspecialchars($pet['last_seen_location']); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo date('M j, Y', strtotime($pet['last_seen_date'])); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo htmlspecialchars($pet['contact_info']); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                    <?php echo $pet['status'] === 'approved' ? 'bg-green-100 text-green-800' : 
                                           ($pet['status'] === 'found' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'); ?>">
                                    <?php echo ucfirst($pet['status']); ?>
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <?php if ($pet['status'] === 'pending'): ?>
                                <form method="POST" class="inline">
                                    <input type="hidden" name="report_id" value="<?php echo $pet['id']; ?>">
                                    <button type="submit" name="approve_lost" class="text-green-600 hover:text-green-900 mr-3">
                                        <i class="fas fa-check-circle"></i> Approve
                                    </button>
                                </form>
                                <?php endif; ?>
                                <form method="POST" class="inline" onsubmit="return confirm('Are you sure you want to delete this report?');">
                                    <input type="hidden" name="report_id" value="<?php echo $pet['id']; ?>">
                                    <button type="submit" name="delete_lost" class="text-red-600 hover:text-red-900">
                                        <i class="fas fa-trash"></i> Delete
                                    </button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                
                <?php if (empty($lostPets)): ?>
                <div class="text-center py-8">
                    <i class="fas fa-search text-gray-300 text-4xl mb-3"></i>
                    <p class="text-gray-500">No lost pet reports found.</p>
                </div>
                <?php endif; ?>
            </div>
        </div>

        <!-- Found Pets Reports -->
        <div class="bg-white rounded-lg shadow-md">
            <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                    <i class="fas fa-home text-green-500 mr-2"></i>
                    Found Pet Reports
                    <span class="ml-2 bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                        <?php echo count($foundPets); ?> total
                    </span>
                </h2>
            </div>
            
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet Info</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        <?php foreach ($foundPets as $pet): ?>
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#<?php echo $pet['id']; ?></td>
                            <td class="px-6 py-4">
                                <div class="flex items-center">
                                    <?php if ($pet['image_path']): ?>
                                    <img class="h-10 w-10 rounded-full object-cover mr-3" src="<?php echo htmlspecialchars($pet['image_path']); ?>" alt="Found <?php echo $pet['type']; ?>">
                                    <?php else: ?>
                                    <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                                        <i class="fas fa-paw text-gray-400"></i>
                                    </div>
                                    <?php endif; ?>
                                    <div>
                                        <div class="text-sm font-medium text-gray-900 capitalize">Found <?php echo $pet['type']; ?></div>
                                        <div class="text-sm text-gray-500"><?php echo htmlspecialchars($pet['breed']); ?></div>
                                        <?php if ($pet['user_name']): ?>
                                        <div class="text-xs text-gray-400">By: <?php echo htmlspecialchars($pet['user_name']); ?></div>
                                        <?php endif; ?>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo htmlspecialchars($pet['found_location']); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo date('M j, Y', strtotime($pet['found_date'])); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"><?php echo htmlspecialchars($pet['contact_info']); ?></td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                    <?php echo $pet['status'] === 'approved' ? 'bg-green-100 text-green-800' : 
                                           ($pet['status'] === 'reunited' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'); ?>">
                                    <?php echo ucfirst($pet['status']); ?>
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <?php if ($pet['status'] === 'pending'): ?>
                                <form method="POST" class="inline">
                                    <input type="hidden" name="report_id" value="<?php echo $pet['id']; ?>">
                                    <button type="submit" name="approve_found" class="text-green-600 hover:text-green-900 mr-3">
                                        <i class="fas fa-check-circle"></i> Approve
                                    </button>
                                </form>
                                <?php endif; ?>
                                <form method="POST" class="inline" onsubmit="return confirm('Are you sure you want to delete this report?');">
                                    <input type="hidden" name="report_id" value="<?php echo $pet['id']; ?>">
                                    <button type="submit" name="delete_found" class="text-red-600 hover:text-red-900">
                                        <i class="fas fa-trash"></i> Delete
                                    </button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                
                <?php if (empty($foundPets)): ?>
                <div class="text-center py-8">
                    <i class="fas fa-home text-gray-300 text-4xl mb-3"></i>
                    <p class="text-gray-500">No found pet reports found.</p>
                </div>
                <?php endif; ?>
            </div>
        </div>
    </div>

    <script>
        // Auto-refresh the page every 30 seconds to show new reports
        setTimeout(function() {
            window.location.reload();
        }, 30000);
    </script>
</body>
</html>