<?php

use \Firebase\JWT\JWT;

// Update email for trainer
function checkUpdateEmailForTrainer($object)
{
    $query = $object->updateEmailForTrainer();
    checkQuery($query, "There's a problem processing your request. (update email for trainer)");
    return $query;
}

// Update email for trainee
function checkUpdateEmailForTrainee($object)
{
    $query = $object->updateEmailForTrainee();
    checkQuery($query, "There's a problem processing your request. (update email for trainee)");
    return $query;
}

// Read email exist 
function checkReadEmailExist($object)
{
    $query = $object->readEmailExist();
    checkQuery($query, "There's a problem processing your request. (read email exist)");
    return $query;
}

// search active donor
function checkSearchActiveDonor($object)
{
    $query = $object->searchActiveDonor();
    checkQuery($query, "There's a problem processing your request. (search active donor)");
    return $query;
}

// read role by code
function checkReadRoleByCode($object)
{
    $query = $object->readRoleByCode();
    checkQuery($query, "There's a problem processing your request. (read role by code)");
    return $query;
}

// Read all
function checkReadEmailDonor($object)
{
    $query = $object->readEmailDonor();
    checkQuery($query, "Empty records. (read donor email)");
    return $query;
}

// Update 
function checkUpdatePasswordByEmail($object)
{
    $query = $object->updatePasswordByEmail();
    checkQuery($query, "There's a problem processing your request. (updatePasswordByEmail)");
    return $query;
}


// Login
function checkLoginDonor($object)
{
    $response = new Response();
    $query = $object->readLoginDonor();
    if ($query->rowCount() == 0) {
        $response->setSuccess(false);
        $error["count"] = 0;
        $error["success"] = false;
        $error['error'] = "Invalid email or password.";
        $error["error_type"] = 'invalid_account';
        $error["server_date"] = date('Y-m-d');
        $response->setData($error);
        $response->send();
        exit;
    }
    return $query;
}

// get total time spent
function getMinutesSpent($time_in, $time_out)
{

    $start = new DateTime($time_in);
    $end = new DateTime($time_out);
    $diff = $start->diff($end);

    $daysInSecs = $diff->format('%r%a') * 24 * 60;
    $hoursInSecs = $diff->h * 60;
    $minsInSecs = $diff->i;
    $minutes = $daysInSecs + $hoursInSecs + $minsInSecs;

    $minutes = $daysInSecs + $hoursInSecs + $minsInSecs;


    return number_format($minutes, 2);
}
