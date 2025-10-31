<?php
// Start server for Render
// This file is used when deploying to Render.com

$port = getenv('PORT') ?: 8000;
$host = '0.0.0.0';
$root = __DIR__ . '/api';

echo "Starting PHP server on {$host}:{$port}\n";
echo "Serving from: {$root}\n";

// Start built-in PHP server
chdir($root);
exec("php -S {$host}:{$port}");

