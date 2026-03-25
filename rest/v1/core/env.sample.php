<?php

// LOCAHOST API_KEY
define("DEV_API_KEY_PATH", require __DIR__ . '/../../../apikey.php');
// PRODUCTION API_KEY
// define("DEV_API_KEY_PATH", require $_SERVER["DOCUMENT_ROOT"] . '/../../apikey.php');

// ENVIRONMENTAL VARIABLES
// 

// DATABASE LOCALHOST
putenv('DB_HOST=localhost');
putenv('DB_NAME=viter_kaleidoscope_v1');
putenv('DB_USERNAME=root');
putenv('DB_PASSWORD=');
// API KEY

// // // // // START EMAIL SETUP
define("FROM", "Kaleidoscope");
define("VERIFY_ACCOUNT", "Account Verification");
define("RESET_PASSWORD", "Reset Password");
define("VERIFY_EMAIL", "Email Verification");
define("REPLY_TO", "emmanuelmanalo707@gmail.com");
// EMAIL CREDENTIALS
// define("USERNAME", "noreply@hris.frontlinebusiness.com.ph");
// define("PASSWORD", "b@11551gfN4b");
// // GROUP OPTIX HOSTINGER EMAIL
define("USERNAME", "");
define("PASSWORD", "");
// // GROUP OPTIX HOSTINGER
define("HOST", "smtp.hostinger.com");
define("PORT", 587);
define("SMTPSECURE", "tls");
// // Frontline
// define("HOST", "mail.frontlinebusiness.com.ph");
// define("PORT", 465);
// define("SMTPSECURE", "ssl");
/*SITEGROUND config*/
// define("HOST", "gvam1193.siteground.biz");
// define("PORT", 465);
// define("SMTPSECURE", "ssl");
/*GMAIL config*/
// define("HOST", "smtp.gmail.com");
// define("PORT", 587);
// define("SMTPSECURE", "tls");
/*OFFICE 365 config*/
// define("HOST", "smtp.office365.com");
// define("PORT", 587);
// define("SMTPSECURE", "tls")
/*OUTLOOK config*/
// define("HOST", "smtp-mail.outlook.com");
// define("PORT", 587);
// define("SMTPSECURE", "tls")
// // local
define("ROOT_DOMAIN", "http://localhost:5173/portal");
define("IMAGES_URL", "http://localhost:5173/portal/img");
// online
// define("ROOT_DOMAIN", "https://demo.groupoptix.com/portal");
// define("IMAGES_URL", "https://demo.groupoptix.com/portal/img");
// // // // // END EMAIL SETUP
