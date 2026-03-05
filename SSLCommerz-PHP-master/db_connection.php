<?php

$servername = "sql103.infinityfree.com";
$username = "if0_38679576"; // Put the MySQL Username
$password = "mhnazmul3803"; // Put the MySQL Password
$database = "if0_38679576_mhnam"; // Put the Database Name



// Create connection for integration
$conn_integration = mysqli_connect($servername, $username, $password, $database);

// Check connection for integration
if (!$conn_integration) {
    die("Connection failed: " . mysqli_connect_error());
}
