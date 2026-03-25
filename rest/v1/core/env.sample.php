<?php

// LOCAHOST API_KEY
define("DEV_API_KEY_PATH", require __DIR__ . '/../../../apikey.php');
// PRODUCTION API_KEY
// define("DEV_API_KEY_PATH", require $_SERVER["DOCUMENT_ROOT"] . '/../../apikey.php');

// ENVIRONMENTAL VARIABLES
// 

// DATABASE LOCALHOST
putenv('DB_HOST=localhost');
putenv('DB_NAME=viter_kaleidoscope_v1');
putenv('DB_USERNAME=root');
putenv('DB_PASSWORD=');
// API KEY
// putenv('DEV_API_KEY_PATH=');
