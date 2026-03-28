<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new Notifications($conn);
// get should not be present
if (array_key_exists("id", $_GET)) {
    checkEndpoint();
}
// check data
checkPayload($data);
// get data
$val->notifications_is_active = 1;
$val->notifications_first_name = checkIndex($data, "notifications_first_name");
$val->notifications_last_name = checkIndex($data, "notifications_last_name");
$val->notifications_email = checkIndex($data, "notifications_email");
$val->notifications_fullname = $val->notifications_first_name . " " . $val->notifications_last_name;
$val->notifications_created = date("Y-m-d H:i:s");
$val->notifications_datetime = date("Y-m-d H:i:s");
// check name
isNameExist($val, $val->notifications_fullname);
isEmailExist($val, $val->notifications_email);
// create
$query = checkCreate($val);
returnSuccess($val, "Notification", $query);
