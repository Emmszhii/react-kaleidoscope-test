<?php

// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
// use needed classes
require '../../../../../models/developers/settings/user/user-account/UserAccount.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$val = new UserAccount($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();

    if (array_key_exists("start", $_GET)) {
        // get data
        $val->start = $_GET['start'];
        $val->total = 10;
        $val->user_account_is_active = $data['filterData'];
        $val->search = $data['searchValue'];

        checkLimitId($val->start, $val->total);
        $query = checkReadLimit($val);
        $total_result = checkReadAll($val);
        http_response_code(200);

        checkReadQuery(
            $query,
            $total_result,
            $val->total,
            $val->start
        );
    }
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
