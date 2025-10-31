<?php
// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel - Pet Adoption Platform</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body class="bg-gray-100">
    <header class="bg-white shadow-lg">
        <div class="container mx-auto px-4 py-4">
            <div class="flex justify-between items-center">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <i class="fas fa-paw text-white"></i>
                    </div>
                    <div>
                        <h1 class="text-xl font-bold text-gray-800">Admin Panel</h1>
                        <p class="text-sm text-gray-600">Pet Adoption Platform</p>
                    </div>
                </div>
                
                <nav class="flex space-x-6">
                    <a href="manage-pets.php" class="text-gray-700 hover:text-blue-600 font-medium flex items-center space-x-1">
                        <i class="fas fa-paw"></i>
                        <span>Manage Pets</span>
                    </a>
                    <a href="manage-reports.php" class="text-gray-700 hover:text-blue-600 font-medium flex items-center space-x-1">
                        <i class="fas fa-list"></i>
                        <span>Manage Reports</span>
                    </a>
                    <a href="logout.php" class="text-red-600 hover:text-red-800 font-medium flex items-center space-x-1">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </nav>
            </div>
        </div>
    </header>