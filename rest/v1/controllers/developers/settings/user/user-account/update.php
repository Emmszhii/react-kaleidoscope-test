<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
$encrypt = new Encryption();
// use notification template
require '../../../../../notifications/verify-email.php';

if (array_key_exists("id", $_GET)) {
    // check data
    checkPayload($data);
    // get data
    // ACCOUNT DATA
    $val->user_account_aid = $_GET['id'];
    $val->user_account_is_active = $data['user_account_is_active'];
    $val->user_account_profile_id = checkIndex($data, "user_account_profile_id");
    $val->user_account_first_name = checkIndex($data, "user_account_first_name");
    $val->user_account_last_name = checkIndex($data, "user_account_last_name");
    $val->user_account_fullname = $val->user_account_first_name . " " . $val->user_account_last_name;
    $val->user_account_email = checkIndex($data, "user_account_email");
    $val->user_account_role_id = checkIndex($data, "user_account_role_id");
    $val->user_account_key = $encrypt->doHash(rand());
    $val->user_account_datetime = date("Y-m-d H:i:s");
    // PROFILE DATA
    $val->user_profile_aid = $val->user_account_profile_id;
    $val->user_profile_is_active = $data['user_account_is_active'];
    $val->user_profile_first_name = $data['user_account_first_name'];
    $val->user_profile_last_name = $data['user_account_last_name'];
    $val->user_profile_middle_name = '';
    $val->user_profile_fullname = $val->user_account_fullname;
    $val->user_profile_email = $val->user_account_email;
    $val->user_profile_email = $data['user_account_email'];
    $val->user_profile_datetime = date("Y-m-d H:i:s");

    $user_account_email_old = checkIndex($data, "user_account_email_old");
    $link = "/verify-email";
    checkId($val->user_account_aid);
    // check name
    compareEmail($val, $user_account_email_old, $val->user_account_email);
    // update
    if ($val->user_account_email != $user_account_email_old) {
        checkUpdateUserKeyAndNewEmail($val);
        sendEmailVerify(
            $link,
            $val->user_account_first_name,
            $user_account_email_old,
            $val->user_account_email,
            $val->user_account_key
        );
    }
    // update
    $query = checkUpdate($val);
    if ($query->rowCount() > 0) checkUpdateProfile($val);
    returnSuccess($val, "Users Account", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
