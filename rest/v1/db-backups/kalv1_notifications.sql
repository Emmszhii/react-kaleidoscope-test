-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 28, 2026 at 03:46 AM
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
-- Table structure for table `kalv1_notifications`
--

CREATE TABLE `kalv1_notifications` (
  `notifications_aid` int(11) NOT NULL,
  `notifications_is_active` tinyint(1) NOT NULL,
  `notifications_first_name` varchar(255) NOT NULL,
  `notifications_last_name` varchar(255) NOT NULL,
  `notifications_email` varchar(255) NOT NULL, 
  `notifications_created` datetime NOT NULL,
  `notifications_datetime` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kalv1_notifications`
-- 
--
-- Indexes for dumped tables
--

--
-- Indexes for table `kalv1_notifications`
--
ALTER TABLE `kalv1_notifications`
  ADD PRIMARY KEY (`notifications_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `kalv1_notifications`
--
ALTER TABLE `kalv1_notifications`
  MODIFY `notifications_aid` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
