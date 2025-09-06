<?php
// Add new columns to users table
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ecofinds";

try {
    $conn = new mysqli($servername, $username, $password, $dbname);
    
    if ($conn->connect_error) {
        throw new Exception("Connection failed: " . $conn->connect_error);
    }
    
    // Add new columns to users table
    $alterQueries = [
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) DEFAULT NULL",
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS address TEXT DEFAULT NULL",
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS locality VARCHAR(100) DEFAULT NULL",
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS state VARCHAR(100) DEFAULT NULL",
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS country VARCHAR(100) DEFAULT NULL"
    ];
    
    foreach ($alterQueries as $query) {
        $conn->query($query);
    }
    
    echo "User table updated successfully with new fields!";
    $conn->close();
    
} catch(Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>