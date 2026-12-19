<?php
// Stateless, read-only MCP endpoint for the public portfolio.
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://devedilson.com.br') {
    http_response_code(403);
    exit;
}
if ($origin !== '') {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, GET, OPTIONS');
    http_response_code(405);
    exit;
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    http_response_code(415);
    exit;
}
$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '2025-03-26';
if (!in_array($version, ['2025-03-26', '2025-06-18'], true)) {
    http_response_code(400);
    exit;
}
$body = file_get_contents('php://input', false, null, 0, 16385);
if (strlen($body) > 16384) {
    http_response_code(413);
    exit;
}
$message = json_decode($body);
header('Content-Type: application/json; charset=utf-8');

function reply($id, $result = null, $error = null) {
    $response = ['jsonrpc' => '2.0', 'id' => $id];
    if ($error !== null) {
        $response['error'] = $error;
    } else {
        $response['result'] = $result;
    }
    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
if (!is_object($message) || ($message->jsonrpc ?? null) !== '2.0' || !isset($message->method) || !is_string($message->method)) {
    http_response_code(400);
    reply(null, null, ['code' => -32600, 'message' => 'Invalid Request']);
}
if (!property_exists($message, 'id')) {
    http_response_code(202);
    exit;
}
$id = $message->id;
$empty = (object) [];
switch ($message->method) {
    case 'initialize':
        $requestedVersion = is_object($message->params ?? null) ? ($message->params->protocolVersion ?? '') : '';
        reply($id, [
            'protocolVersion' => in_array($requestedVersion, ['2025-03-26', '2025-06-18'], true) ? $requestedVersion : '2025-06-18',
            'capabilities' => ['tools' => ['listChanged' => false]],
            'serverInfo' => ['name' => 'edilson-dev-portfolio', 'title' => 'Edilson.Dev — Portfólio', 'version' => '1.0.0'],
        ]);
    case 'ping':
        reply($id, $empty);
    case 'tools/list':
        reply($id, ['tools' => [[
            'name' => 'consultar_portfolio',
            'description' => 'Consulta informações públicas, projetos e contatos de Edilson Luciano.',
            'inputSchema' => ['type' => 'object', 'properties' => $empty, 'additionalProperties' => false],
            'annotations' => ['readOnlyHint' => true],
        ]]]);
    case 'tools/call':
        $params = $message->params ?? null;
        if (!is_object($params) || ($params->name ?? null) !== 'consultar_portfolio' ||
            (isset($params->arguments) && (!is_object($params->arguments) || count(get_object_vars($params->arguments)) !== 0))) {
            reply($id, null, ['code' => -32602, 'message' => 'Invalid tool or arguments']);
        }
        reply($id, ['content' => [['type' => 'text', 'text' => "Edilson Luciano é desenvolvedor Full-Stack. Portfólio: https://devedilson.com.br/\nProjetos: https://devedilson.com.br/#projects\nContato: edilson591@gmail.com\nGitHub: https://github.com/edilson591\nLinkedIn: https://www.linkedin.com/in/edilsonluciano/"]]]);
    default:
        reply($id, null, ['code' => -32601, 'message' => 'Method not found']);
}
