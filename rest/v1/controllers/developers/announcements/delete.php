<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new Announcements($conn);

if (array_key_exists("id", $_GET)) {
    // get data
    $val->announcement_aid = $_GET['id'];
    // validations
    checkId($val->announcement_aid);

    $query = checkDelete($val);
    returnSuccess($val, "Announcement  Delete", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
