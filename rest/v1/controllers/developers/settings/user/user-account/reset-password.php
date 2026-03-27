<?php
// set http header
require '../../../../../core/header.php';
require '../../../../../core/Encryption.php';
// use needed functions
require '../../../../../core/functions.php';
// use notification template
require '../../../../../notifications/reset-password.php';
// use needed classes
require '../../../../../models/developers/settings/user/user-account/UserAccount.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
$encrypt = new Encryption();
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// get $_GET data
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    // check data
    checkPayload($data);

    $val->user_account_key = $encrypt->doHash(rand());
    $val->user_account_datetime = date("Y-m-d H:i:s");
    $val->user_account_email = trim($data["item"]);
    $password_link = "/create-password";

    $query = $val->readLogin();
    if ($query->rowCount() == 0) returnError("Invalid email. Please use a registered one.");
    $mail = sendEmail(
        $password_link,
        $val->user_account_email,
        $val->user_account_key
    );

    $query = checkResetPassword($val);
    http_response_code(200);
    returnSuccess($val, "Users Account", $query, $val->user_account_email);
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
