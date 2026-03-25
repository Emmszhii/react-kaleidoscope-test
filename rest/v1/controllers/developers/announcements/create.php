<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes 
$val = new Announcements($conn);
// get should not be present
if (array_key_exists("id", $_GET)) {
    checkEndpoint();
}
// check data
checkPayload($data);

$val->announcement_is_active = 1;
$val->announcement_title = checkIndex($data, "announcement_title");
$val->announcement_date = date('Y-m-d');
$val->announcement_description = $data["announcement_description"];
$val->announcement_created = date("Y-m-d H:i:s");
$val->announcement_datetime = date("Y-m-d H:i:s");

// validations 
isNameExist($val, $val->announcement_title);

// create
$query = checkCreate($val);
returnSuccess($val, "Announcement  Create", $query);
