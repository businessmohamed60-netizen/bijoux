<?php
// Taux de change : références officielles de la Banque centrale européenne (BCE),
// publiées chaque jour ouvré. Mis en cache 3 h sur le serveur.
// Les devises que la BCE ne publie pas (AED, SAR, MAD, TND) viennent de open.er-api.com.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=3600');
$cache = sys_get_temp_dir() . '/diamvero_rates.json';
if (is_file($cache) && time() - filemtime($cache) < 10800) { readfile($cache); exit; }

function http_get($url) {
  $c = curl_init($url);
  curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_FOLLOWLOCATION => true]);
  $r = curl_exec($c); curl_close($c);
  return $r ?: null;
}

$out = ['rates' => [], 'extra' => [], 'date' => null];
$xml = http_get('https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml');
if ($xml && ($x = @simplexml_load_string($xml))) {
  $x->registerXPathNamespace('e', 'http://www.ecb.int/vocabulary/2002-08-01/eurofxref');
  $eur = ['EUR' => 1.0];
  foreach ($x->xpath('//e:Cube[@currency]') as $n) $eur[(string)$n['currency']] = (float)$n['rate'];
  $d = $x->xpath('//e:Cube[@time]'); $out['date'] = $d ? (string)$d[0]['time'] : null;
  if (!empty($eur['USD'])) foreach ($eur as $k => $v) $out['rates'][$k] = round($v / $eur['USD'], 6);
}
$missing = array_diff(['AED', 'SAR', 'MAD', 'TND'], array_keys($out['rates']));
if ($missing || !$out['rates']) {
  $j = json_decode((string)http_get('https://open.er-api.com/v6/latest/USD'), true);
  if (!empty($j['rates'])) {
    $take = $out['rates'] ? $missing : array_keys($j['rates']);
    foreach ($take as $k) if (isset($j['rates'][$k])) { $out['rates'][$k] = $j['rates'][$k]; $out['extra'][] = $k; }
  }
}
if (!$out['rates']) { http_response_code(502); echo '{"error":"rates_unavailable"}'; exit; }
$out['rates']['USD'] = 1;
$json = json_encode($out);
@file_put_contents($cache, $json);
echo $json;
