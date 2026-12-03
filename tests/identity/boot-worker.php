<?php
// Loads WordPress like any request: zero-identity is an ordinary active plugin, included before
// WordPress loads its pluggable functions.
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
echo "BOOTED\n";
