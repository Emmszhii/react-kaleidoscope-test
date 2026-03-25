<?php

// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
// use needed classes
require '../../../../../models/developers/settings/user/system/UserSystem.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$user_system = new UserSystem($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// // validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    checkPayload($data);
    // get data
    $user_system->user_system_search = $data["searchValue"];

    if ($data['isFilter']) {
        $user_system->user_system_is_active = checkIndex($data, 'user_system_is_active');
        if ($user_system->user_system_search != '') {
            $query = checkFilterByStatusAndSearch($user_system);
            http_response_code(200);
            getQueriedData($query);
        }

        $query = checkFilterByStatus($user_system);
        http_response_code(200);
        getQueriedData($query);
    }

    checkKeyword($user_system->user_system_search);
    $query = checkSearch($user_system);
    http_response_code(200);
    getQueriedData($query);
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
