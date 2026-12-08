<?php
/**
 * Visitor numbers for the admin Overview, read from cPanel's AWStats data files
 * (~/tmp/awstats/awstatsMMYYYY.<domain>.txt, and ~/tmp/awstats/ssl/ for HTTPS).
 *
 * Which domain: chosen from the files on disk, never from the request. The one equal
 * to this site's folder name, else one starting with it plus "." (cPanel often names
 * stats after a subdomain: "site.com" -> "site.com.mainaccount.com"). Set
 * 'stats_domain' in cms-config to override (needed when the site lives in public_html).
 *
 * AWStats on cPanel usually updates about once a day, so numbers lag a little.
 * Visitors/visits are used rather than page views: this is a single-page app (moving
 * between pages isn't a new request) and every page load also calls the API, so
 * AWStats' page counts don't mean what a client would expect.
 *
 * Any filesystem problem (missing folder, open_basedir) means "not available", never a 500.
 * The response never contains a path, folder or file name.
 */
require __DIR__ . '/_lib.php';
require __DIR__ . '/_auth.php';

require_method('GET');
require_admin();

const STATS_FILE_RE = '/^awstats(\d{6})\.([A-Za-z0-9.-]{1,253})\.txt$/';
const STATS_MAX_LINES = 5000;

function stats_norm(string $d): string
{
    $d = strtolower(trim($d));
    $d = preg_replace('/^www\./', '', $d);
    return preg_replace('/-ssl$/', '', $d);
}

/** The awstats folder and its ssl/ subfolder, under the first home that has one. */
function stats_dirs(): array
{
    $homes = [];
    if (function_exists('posix_getpwuid') && function_exists('posix_geteuid')) {
        $pw = @posix_getpwuid(posix_geteuid());
        if (is_array($pw) && !empty($pw['dir'])) $homes[] = $pw['dir'];
    }
    $env = getenv('HOME');
    if (is_string($env) && $env !== '') $homes[] = $env;
    $homes[] = dirname(web_root());

    foreach ($homes as $h) {
        $base = @realpath($h . '/tmp/awstats');
        if (!$base || !@is_dir($base)) continue;
        $dirs = [$base];
        $ssl = @realpath($base . '/ssl');
        if ($ssl && @is_dir($ssl)) $dirs[] = $ssl;
        return $dirs;
    }
    return [];
}

/** Every data file as [dir, name, month (mY), normalised domain]. */
function stats_files(array $dirs): array
{
    $out = [];
    foreach ($dirs as $dir) {
        $names = @scandir($dir);
        if (!is_array($names)) continue;
        foreach ($names as $name) {
            if (!preg_match(STATS_FILE_RE, $name, $m)) continue;
            $out[] = ['dir' => $dir, 'name' => $name, 'month' => $m[1], 'domain' => stats_norm($m[2])];
        }
    }
    return $out;
}

function stats_pick_domain(array $files): ?string
{
    $want = stats_norm((string)(cms_config()['stats_domain'] ?? ''));
    if ($want !== '') return preg_match('/^[a-z0-9.-]{1,253}$/', $want) ? $want : null;

    $site = stats_norm(basename(web_root()));
    $domains = array_unique(array_column($files, 'domain'));
    sort($domains);
    if (in_array($site, $domains, true)) return $site;
    foreach ($domains as $d) {
        if (strpos($d, $site . '.') === 0) return $d;
    }
    return null;
}

/** Totals from one data file's GENERAL section, or null if it can't be read. */
function stats_read(string $dir, string $name): ?array
{
    $path = @realpath($dir . DIRECTORY_SEPARATOR . $name);
    if (!$path || dirname($path) !== $dir || !@is_file($path)) return null;
    $fh = @fopen($path, 'r');
    if (!$fh) return null;

    $out = ['visits' => 0, 'visitors' => 0, 'updated' => null];
    $inGeneral = false;
    for ($i = 0; $i < STATS_MAX_LINES && ($line = fgets($fh)) !== false; $i++) {
        if (strpos($line, 'BEGIN_GENERAL') === 0) { $inGeneral = true; continue; }
        if (!$inGeneral) continue;
        if (strpos($line, 'END_GENERAL') === 0) break;
        $p = preg_split('/\s+/', trim($line));
        $key = $p[0] ?? '';
        $val = $p[1] ?? '';
        if ($key === 'TotalVisits') $out['visits'] = max(0, (int)$val);
        elseif ($key === 'TotalUnique') $out['visitors'] = max(0, (int)$val);
        elseif ($key === 'LastUpdate' && preg_match('/^\d{14}$/', $val)) $out['updated'] = $val;
    }
    fclose($fh);
    return $out;
}

$dirs = stats_dirs();
$files = $dirs ? stats_files($dirs) : [];
$domain = $files ? stats_pick_domain($files) : null;
if ($domain === null) ok(['available' => false]);

$first = new DateTime('first day of this month');
$months = ['thisMonth' => $first->format('mY'), 'lastMonth' => (clone $first)->modify('-1 month')->format('mY')];
$totals = ['thisMonth' => ['visits' => 0, 'visitors' => 0], 'lastMonth' => ['visits' => 0, 'visitors' => 0]];
$latest = null;
$read = false;

foreach ($files as $f) {
    if ($f['domain'] !== $domain) continue;
    $which = array_search($f['month'], $months, true);
    if ($which === false) continue;
    $g = stats_read($f['dir'], $f['name']);
    if ($g === null) continue;
    $read = true;
    $totals[$which]['visits'] += $g['visits'];
    $totals[$which]['visitors'] += $g['visitors'];
    if ($g['updated'] !== null && ($latest === null || strcmp($g['updated'], $latest) > 0)) $latest = $g['updated'];
}

if (!$read) ok(['available' => false]);

$updated = null;
if ($latest !== null) {
    $dt = DateTime::createFromFormat('YmdHis', $latest);
    if ($dt) $updated = $dt->format('Y-m-d\TH:i:s');
}

ok([
    'available' => true,
    'thisMonth' => $totals['thisMonth'],
    'lastMonth' => $totals['lastMonth'],
    'updated' => $updated,
]);
