<?php
// admin_dashboard.php

// Start the session
session_start();

// Check if the user is already logged in
if (!isset($_SESSION['user_id']) || !isset($_SESSION['user_type'])) {
    header("Location: ../logout.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="../CSS/admin.css">
</head>
<body>
    <div class="container">
        <!-- Sidebar -->
        <div class="sidebar">
            <h2>Admin Dashboard</h2>
            <ul>
                <li><a href="teacher_management.php">Teacher Managements</a></li>
                <li><a href="student_management.php">Manage Students</a></li>
                <li><a href="accounting.php">Accountings</a></li>
                <li><a href="settings.php">School Settings</a></li>
                <li><a href="complains.php">View Complaints</a></li>
                <li><a href="schedule.php">Class Schedule</a></li>
                <li><a href="class_specific_subjects.php">Class Subjects</a></li>
                <li><a href="subjects.php">ADD Subjects</a></li>
                <li><a href="add_classes.php">ADD Class</a></li>
                <li><a href="../logout.php">Logout</a></li>
            </ul>
        </div>

        <!-- Main Content -->
        <div class="main-content">
            <h1>Welcome, Admin!</h1>
            <p>Use the sidebar to manage your school efficiently.</p>
        </div>
    </div>
</body>
</html>