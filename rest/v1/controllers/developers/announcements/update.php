<?php
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new Announcements($conn);

if (array_key_exists("id", $_GET)) {
    // check data
    checkPayload($data);
    // get data
    $val->announcement_aid = $_GET['id'];
    $val->announcement_title = checkIndex($data, "announcement_title");
    $val->announcement_date = checkIndex($data, "announcement_date");
    $val->announcement_description = $data["announcement_description"];
    $val->announcement_is_active = $data["announcement_is_active"];
    $val->announcement_datetime = date("Y-m-d H:i:s");

    $announcement_title_old = checkIndex($data, "announcement_title_old");

    // validation
    checkId($val->announcement_aid);
    compareName($val, $announcement_title_old, $val->announcement_title);
    $query = checkUpdate($val);
    returnSuccess($val, "Announcement  update", $query);
}

// return 404 error if endpoint not available
checkEndpoint();
