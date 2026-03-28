<?php

use \Firebase\JWT\JWT;
// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
require 'functions.php';
// use JWT
require '../../../../../lib/jwt/vendor/autoload.php';
// use needed classes
require '../../../../../models/developers/settings/user/user-account/UserAccount.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
$response = new Response();
// validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();

    $token = $data['token'];

    $key = "jwt_admin_ko_ito";

    tokenUsers($val, $token, $key);
}

http_response_code(200);
