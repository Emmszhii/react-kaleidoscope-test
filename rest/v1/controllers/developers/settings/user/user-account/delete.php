<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
// get $_GET data
if (array_key_exists("id", $_GET)) {
    // get data
    $val->user_account_aid = $_GET['id'];
    $val->user_profile_aid = checkIndex($data, 'user_profile_aid');
    checkId($val->user_account_aid);
    // delete
    $query = checkDeleteProfile($val);
    $queryAccount = checkDelete($val);
    returnSuccess($val, "Users Account", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
