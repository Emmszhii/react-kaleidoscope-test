-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 11, 2025 at 08:07 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `viter_kaleidoscope_v1`
--

-- --------------------------------------------------------

--
-- Table structure for table `kalv1_user_account`
--

CREATE TABLE `kalv1_user_account` (
  `user_account_aid` int(11) NOT NULL,
  `user_account_is_active` tinyint(1) NOT NULL,
  `user_account_first_name` varchar(128) NOT NULL,
  `user_account_last_name` varchar(128) NOT NULL,
  `user_account_fullname` varchar(255) NOT NULL,
  `user_account_email` varchar(128) NOT NULL,
  `user_account_new_email` varchar(128) NOT NULL,
  `user_account_role_id` varchar(20) NOT NULL, 
  `user_account_profile_id` varchar(20) NOT NULL, 
  `user_account_key` varchar(255) NOT NULL,
  `user_account_password` varchar(255) NOT NULL,
  `user_account_created` datetime NOT NULL,
  `user_account_datetime` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kalv1_user_account`
--
--
-- Indexes for dumped tables
--

--
-- Indexes for table `kalv1_user_account`
--
ALTER TABLE `kalv1_user_account`
  ADD PRIMARY KEY (`user_account_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `kalv1_user_account`
--
ALTER TABLE `kalv1_user_account`
  MODIFY `user_account_aid` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
