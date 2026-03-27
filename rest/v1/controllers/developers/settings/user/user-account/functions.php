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

// activeProfile
function checkActiveProfile($object)
{
    $query = $object->activeProfile();
    checkQuery($query, "Empty records. (activeProfile)");
    return $query;
}

// Update 
function checkUpdatePasswordByEmail($object)
{
    $query = $object->updatePasswordByEmail();
    checkQuery($query, "There's a problem processing your request. (updatePasswordByEmail)");
    return $query;
}

// CreateProfile 
function checkCreateProfile($object)
{
    $query = $object->createProfile();
    checkQuery($query, "There's a problem processing your request. (createProfile)");
    return $query;
}

// ReadEmailProfileExist 
function checkReadEmailProfileExist($object)
{
    $query = $object->readEmailProfileExist();
    checkQuery($query, "There's a problem processing your request. (readEmailProfileExist)");
    return $query;
}

// UpdateProfile 
function checkUpdateProfile($object)
{
    $query = $object->updateProfile();
    checkQuery($query, "There's a problem processing your request. (updateProfile)");
    return $query;
}

// DeleteProfile 
function checkDeleteProfile($object)
{
    $query = $object->deleteProfile();
    checkQuery($query, "There's a problem processing your request. (deleteProfile)");
    return $query;
}
