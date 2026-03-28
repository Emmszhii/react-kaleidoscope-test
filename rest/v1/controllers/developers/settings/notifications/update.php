<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new Notifications($conn);
// get $_GET data
$error = [];
$returnData = [];
if (array_key_exists("id", $_GET)) {
    // check data
    checkPayload($data);
    // get data
    $val->notifications_aid = $_GET['id'];
    $val->notifications_first_name = checkIndex($data, "notifications_first_name");
    $val->notifications_last_name = checkIndex($data, "notifications_last_name");
    $val->notifications_fullname = $val->notifications_first_name . " " . $val->notifications_last_name;
    $val->notifications_email = checkIndex($data, "notifications_email");
    $val->notifications_datetime = date("Y-m-d H:i:s");

    $notifications_first_name_old = checkIndex($data, 'notifications_first_name');
    $notifications_last_name_old = checkIndex($data, 'notifications_last_name');
    $notifications_full_name_old = $notifications_first_name_old . " " . $notifications_last_name_old;
    $notifications_email_old = checkIndex($data, 'notifications_email_old');

    checkId($val->notifications_aid);
    compareName($val, $notifications_full_name_old, $val->notifications_fullname);
    compareEmail($val, $notifications_email_old, $val->notifications_email);
    // update
    $query = checkUpdate($val);
    returnSuccess($val, "Notification", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
