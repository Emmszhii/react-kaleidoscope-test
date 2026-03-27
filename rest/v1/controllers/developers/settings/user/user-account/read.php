<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
// get $_GET data

if (array_key_exists("id", $_GET)) {
    $val->user_account_aid = $_GET['id'];
    checkId($val->user_account_aid);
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
