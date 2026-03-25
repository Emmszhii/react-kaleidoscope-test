<?php

// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
// use needed classes
require '../../../../../models/developers/settings/user/other/OtherUser.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$user_other = new OtherUser($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// // validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    checkPayload($data);
    // get data
    $user_other->user_other_search = $data["searchValue"];

    if ($data['isFilter']) {
        $user_other->user_other_is_active = checkIndex($data, 'user_other_is_active');
        if ($user_other->user_other_search != '') {
            $query = checkFilterByStatusAndSearch($user_other);
            http_response_code(200);
            getQueriedData($query);
        }

        $query = checkFilterByStatus($user_other);
        http_response_code(200);
        getQueriedData($query);
    }

    checkKeyword($user_other->user_other_search);
    $query = checkSearch($user_other);
    http_response_code(200);
    getQueriedData($query);
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
