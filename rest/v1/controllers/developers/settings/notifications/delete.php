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
    // get data
    $val->notifications_aid = $_GET['id'];
    checkId($val->notifications_aid);
    // delete 
    $query = checkDelete($val);
    returnSuccess($val, "Notification", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
