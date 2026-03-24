<?php
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$user_system = new UserSystem($conn);
$encrypt = new Encryption();
// use notification template
require '../../../../../notifications/verify-account.php';
// get should not be present
if (array_key_exists("usersystemid", $_GET)) {
    checkEndpoint();
}
// check data
checkPayload($data);
// get data
$user_system->user_system_fname = checkIndex($data, "user_system_fname");
$user_system->user_system_lname = checkIndex($data, "user_system_lname");
$user_system->user_system_is_active = 1;
$user_system->user_system_email = checkIndex($data, "user_system_email");
$user_system->user_system_key = $encrypt->doHash(rand());
$user_system->user_system_created = date("Y-m-d H:i:s");
$user_system->user_system_datetime = date("Y-m-d H:i:s");
// $is_developer = trim($data["is_developer"]);
$password_link = "/developer/create-password";
$user_system->role_code = 'r_is_developer';
$roleData = $user_system->readByRoleCode();

if ($roleData->rowCount() == 0) returnError('Role developer not found.');
$getRoleData = getResultData($roleData);
$user_system->user_system_role_id = $getRoleData[0]['role_aid'];

// check email
isEmailExist($user_system, $user_system->user_system_email);
// send email notification
$email = sendEmail(
    $password_link,
    $user_system->user_system_fname,
    $user_system->user_system_email,
    $user_system->user_system_key
);
if ($email['mail_success'] == false) returnError($email['error']);
// create
$query = checkCreate($user_system);
returnSuccess($user_system, "User system", $query);
