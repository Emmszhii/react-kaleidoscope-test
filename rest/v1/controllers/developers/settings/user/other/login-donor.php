<?php

// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
require 'functions.php';
// use JWT
require '../../../../../jwt/vendor/autoload.php';
// use needed classes
require '../../../../../models/developer/settings/user/other/OtherUser.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$user_other = new OtherUser($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// get $_GET data
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();

    $donorData = [];
    $user_other->user_other_email = $data['user_other_email'];
    $update_time = $data['update_time'];
    $timeNow = date("Y-m-d H:i:s");
    $loginValidateTime = getMinutesSpent($update_time, $timeNow);

    $password = $data['password'];

    $key = "jwt_admin_ko_ito";

    $result = checkLoginDonor($user_other);

    $row = $result->fetch(PDO::FETCH_ASSOC);
    $donorId = $row['user_other_donor_id'];
    extract($row);

    if ($donorId > 0) {
        $user_other->user_other_donor_id = $donorId;
        $donorQuery = $user_other->readDonorById();
        $donorData = $donorQuery->fetch(PDO::FETCH_ASSOC);
        if ($donorData['donor_is_active'] == 0) returnError('Access denied.');
    } else {
        returnError('Access denied.');
    }

    $mergeDonor = array_merge($row, $donorData);
    $timeLimit = 10;

    if ((float)$loginValidateTime < 10) {
        loginDonorAccess(
            $password,
            $user_other_password,
            $user_other_email,
            $mergeDonor,
            $result,
            $key
        );
    } else {
        returnError("Verification code is already expired please request a new one");
    }
}

http_response_code(200);
