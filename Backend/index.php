<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PATCH, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'TrackController.php';

$method    = $_SERVER['REQUEST_METHOD'];
$route     = $_GET['route']  ?? '';
$action    = $_GET['action'] ?? '';
$trackId   = isset($_GET['id']) ? (int) $_GET['id'] : 0;

$controller = new TrackController();

if ($route === 'tracks') {
    if ($method === 'GET') {
        echo json_encode($controller->getAllTracks());
        exit();
    }

    if ($method === 'PATCH' && $action === 'stream' && $trackId > 0) {
        $updated = $controller->incrementStreamCount($trackId);
        echo json_encode(['success' => $updated]);
        exit();
    }
}

http_response_code(404);
echo json_encode(['error' => 'Route not found']);
