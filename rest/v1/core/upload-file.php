<?php

require "Response.php";
// use needed classes
$response = new Response();
$error = [];
$returnData = [];

if ($_FILES) {
    try {
        // loop and save file to public payslip 
        $file = $_FILES["files"]["name"];
        move_uploaded_file($_FILES["files"]["tmp_name"], "../../../public/media/" . strtolower($file)); // if localhost
        // move_uploaded_file($_FILES["files"]["tmp_name"], "../../../../media/" . strtolower($file)); // if production

        $returnData["success"] = true;
        $returnData["message"] = "File success.";
        $response->setData($returnData);
        $response->send();
        exit;
    } catch (Exception $e) {
        $response->setSuccess(false);
        $error["success"] = false;
        $error['error'] = "File error.";
        $response->setData($error);
        $response->send();
        exit;
    }
} else {
    $response->setSuccess(false);
    $error["count"] = 0;
    $error["success"] = false;
    $error['error'] = "File empty`.";
    $response->setData($error);
    $response->send();
    exit;
}
