<?php
// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
require 'functions.php';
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
// validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    if (array_key_exists("id", $_GET)) {
        // check data
        checkPayload($data);
        $val->user_account_aid = $_GET['id'];
        $val->user_account_is_active = trim($data["isActive"]);
        $val->user_account_datetime = date("Y-m-d H:i:s");
        $val->user_profile_is_active = trim($data["isActive"]);
        $val->user_profile_aid = trim($data["user_profile_aid"]);
        $val->user_profile_datetime = date("Y-m-d H:i:s");
        checkId($val->user_account_aid);
        $query = checkActive($val);
        $queryProfile = checkActiveProfile($val);
        http_response_code(200);
        returnSuccess($val, "Users Account", $query, ['queryProfile' => $queryProfile->rowCount()]);
    }
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
