<?php
$host = 'db'; 
$user = 'root';
$pass = 'root';
$dbname = 'atlas_db';

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Conexiune eșuată: " . $conn->connect_error);
}
// Setăm setul de caractere pentru a afișa corect diacriticele
$conn->set_charset("utf8mb4");
?>