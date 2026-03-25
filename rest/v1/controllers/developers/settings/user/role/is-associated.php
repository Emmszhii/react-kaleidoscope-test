<?php
// set http header
require '../../../../../core/header.php';
// use needed functions
require '../../../../../core/functions.php';
// use needed classes
require '../../../../../models/developers/settings/user/role/Role.php';
// check database connection
$conn = null;
$conn = checkDbConnection();
// make instance of classes
$role = new Role($conn);
// get payload
$body = file_get_contents("php://input");
$data = json_decode($body, true);
// get $_GET data
// validate api key
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    checkApiKey();
    if (array_key_exists("roleid", $_GET)) {
        // check data
        // checkPayload($data);
        $role->role_aid = $_GET['roleid'];
        checkId($role->role_aid);
        $system = $role->checkUserSystemAssociation();
        $other = $role->checkUserOtherAssociation();
        $rowCount = (int)$system->rowCount() + (int)$other->rowCount();
        http_response_code(200);
        $response = new Response();
        $returnData = [];
        $returnData["data"] = [];
        $returnData["count"] = $rowCount;
        $returnData["success"] = true;
        $returnData["server_datetime"] = date('Y-m-d H:i:s');
        // return $returnData;
        $response->setData($returnData);
        $response->send();
        exit;
    }
    // return 404 error if endpoint not available
    checkEndpoint();
}

http_response_code(200);
// when authentication is cancelled
// header('HTTP/1.0 401 Unauthorized');
checkAccess();
