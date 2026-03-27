<?php
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
$encrypt = new Encryption();
// use notification template
require '../../../../../notifications/verify-account.php';
// get should not be present
if (array_key_exists("id", $_GET)) {
    checkEndpoint();
}
// check data
checkPayload($data);
// get data
$val->user_account_is_active = 1;
$val->user_account_first_name = checkIndex($data, "user_account_first_name");
$val->user_account_last_name = checkIndex($data, "user_account_last_name");
$val->user_account_fullname = $val->user_account_first_name . " " . $val->user_account_last_name;
$val->user_account_email = checkIndex($data, "user_account_email");
$val->user_account_role_id = checkIndex($data, "user_account_role_id");
$val->user_account_key = $encrypt->doHash(rand());
$val->user_account_datetime = date("Y-m-d H:i:s");
$val->user_account_created = date("Y-m-d H:i:s");
$val->user_profile_is_active = 1;
$val->user_profile_first_name = $val->user_account_first_name;
$val->user_profile_last_name = $val->user_account_last_name;
$val->user_profile_fullname = $val->user_account_fullname;
$val->user_profile_middle_name = '';
$val->user_profile_email = $val->user_account_email;
$val->user_profile_datetime = date("Y-m-d H:i:s");
$password_link = "/create-password";
// check email
isEmailExist($val, $val->user_account_email);

$updateProfileCount = 0;
$sendEmailCount = 0;
// CHECK IF ACCOUNT ALREADY EXIST IF NO CREATE THEN IF YES USE CURRENT PROFILE
$readEmailProfile = checkReadEmailProfileExist($val);
if ($readEmailProfile->rowCount() == 0) {
    $query = checkCreateProfile($val);
    $val->user_account_profile_id = $val->lastInsertedId;
} else {
    $readEmailProfile = getResultData($readEmailProfile);
    $val->user_account_profile_id = $readEmailProfile[0]['user_profile_aid'];
    $updateProfile = checkUpdateProfile($val);
    if ($updateProfile->rowCount() > 0) $updateProfileCount++;
}
// create
$query = checkCreate($val);
// send email notification
if ($query->rowCount() > 0) {
    $email = sendEmail(
        $password_link,
        $val->user_account_first_name,
        $val->user_account_email,
        $val->user_account_key
    );
    if ($email['mail_success']) $sendEmailCount++;
}
$returnData = ["updateProfileCount" => $updateProfileCount, "sendEmailCount" => $sendEmailCount,];
returnSuccess($val, "Users Account", $query, $returnData);
