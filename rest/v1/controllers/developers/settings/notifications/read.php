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
    $val->notifications_aid = $_GET['id'];
    checkId($val->notifications_aid);
    $query = checkReadById($val);
    http_response_code(200);
    getQueriedData($query);
}

if (empty($_GET)) {
    $query = checkReadAll($val);
    http_response_code(200);
    getQueriedData($query);
}

// return 404 error if endpoint not available
checkEndpoint();
