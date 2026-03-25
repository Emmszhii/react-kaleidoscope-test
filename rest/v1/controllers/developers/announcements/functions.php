<?php

// Read active all
function checkReadAllActive($object)
{
    $query = $object->readAllActive();
    checkQuery($query, "Empty records. (read All active)");
    return $query;
}
