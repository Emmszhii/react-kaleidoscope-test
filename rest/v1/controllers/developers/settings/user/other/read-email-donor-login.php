<?php

// set http header
require '../../../../../core/header.php';
require '../../../../../core/Encryption.php';
// use needed functions
require '../../../../../core/functions.php';
require 'functions.php';
// use needed classes
require '../../../../../models/developer/settings/user/other/OtherUser.php';
require '../../../../../notifications/verification-code.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$user_other = new OtherUser($conn);
$encrypt = new Encryption();
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    checkPayload($data);

    // if request is a GET e.g. /user
    if (empty($_GET)) {
        $user_other->user_other_email = checkIndex($data, "user_other_email");
        $user_other->user_other_datetime = date("Y-m-d H:i:s");
        $isSuccess = false;
        $mail = false;
        $name = "";
        $passW = "";

        $emailExist = getResultData($user_other->readEmailDonor());
        if (count($emailExist) > 0) {
            $passW = random_int(100000, 999999);
            $user_other->user_other_password = $encrypt->doPasswordHash($passW);
            checkUpdatePasswordByEmail($user_other);
            $name = $emailExist[0]["user_other_fname"] . " " . $emailExist[0]["user_other_lname"];
            $isSuccess = true;
        } else {
            returnError("Invalid Account");
        }

        if ($isSuccess == true && $user_other->user_other_email != "") {
            $mail = sendEmailVerificationCode($user_other->user_other_email, $passW, $name);

            if ($mail['mail_success']) {
                $isSuccess = true;
            } else {
                returnError("Invalid Account");
            }
        } else {
            returnError("Invalid Account");
        }

        $query = checkReadEmailDonor($user_other);
        http_response_code(200);
        $response = new Response();
        $returnData = [];
        $returnData["data"] = getResultData($query);
        $returnData["count"] = $query->rowCount();
        $returnData["success"] = true;
        $returnData["email sent"] = $isSuccess;
        $response->setData($returnData);
        $response->send();
        exit;
    }
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
