<?php
// JARVIS live ADS-B proxy: adsb.lol has no CORS headers, so the page fetches
// this same-host proxy instead. Cached 45s to respect upstream rate limits.
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=30');
$cache = __DIR__ . '/flights-cache.json';
if (file_exists($cache) && (time() - filemtime($cache)) < 45) {
    echo file_get_contents($cache);
    exit;
}
$url = 'https://api.adsb.lol/v2/lat/2.7456/lon/101.7099/dist/60';
$ctx = stream_context_create(['http' => ['timeout' => 10, 'header' => "User-Agent: JARVIS-KLIA/1.0\r\n"]]);
$body = @file_get_contents($url, false, $ctx);
if ($body === false) {
    if (file_exists($cache)) { echo file_get_contents($cache); exit; }
    http_response_code(502);
    echo json_encode(['ac' => [], 'error' => 'upstream unavailable']);
    exit;
}
@file_put_contents($cache, $body);
echo $body;
