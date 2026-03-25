<?php

class Database
{
    private static $dbConnection;

    public static function connectDb()
    {
        // // SAMPLE
        // $host = DB_HOST;
        // $dbname = "dbebtpqmtfksdq";
        // $username = "frontli5_fbs";
        // $password = "6o~q%}%U^&67"; 
        $host = getenv("DB_HOST");
        $dbname = getenv("DB_NAME");
        $username = getenv("DB_USERNAME");
        $password = getenv("DB_PASSWORD");

        if (self::$dbConnection === null) {
            self::$dbConnection = new PDO("mysql:host={$host};dbname={$dbname};", $username, $password, [PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
            self::$dbConnection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            self::$dbConnection->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
        }

        return self::$dbConnection;
    }
}
