<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

echo json_encode([
    'status' => 'ok',
    'message' => 'API GMAO funcionando',
    'server' => $_SERVER['SERVER_NAME'],
    'ip' => $_SERVER['SERVER_ADDR'] ?? 'unknown',
    'time' => date('Y-m-d H:i:s'),
    'php_version' => phpversion()
]);
?>