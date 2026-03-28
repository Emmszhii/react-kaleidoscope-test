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

INSERT INTO `kalv1_user_account` (`user_account_aid`, `user_account_is_active`, `user_account_first_name`, `user_account_last_name`, `user_account_fullname`, `user_account_email`, `user_account_new_email`, `user_account_role_id`, `user_account_profile_id`, `user_account_key`, `user_account_password`, `user_account_created`, `user_account_datetime`) VALUES
(1, 1, 'johns', 'cena', 'johns cena', 'kanjikunshiro@gmail.com', '', '1', '1', '', '$2y$10$ph4ZMDOuL0kx.Hs.SvBAZ.Q7D3nczBAGTIaR9ooeqZz4vBiUzm2BO', '2026-03-27 23:41:01', '2026-03-28 10:21:00'),
(6, 1, 'James', 'Reid', 'James Reid', 'emmszhii@gmail.com', '', '3', '6', '', '$2y$10$lewHeLqWkE8HpVAgiLtfpur9DG1Y6bZujPrFlyQePNhLNbrdCG4Cy', '2026-03-28 10:24:18', '2026-03-28 10:29:43'),
(7, 1, 'Malu', 'Piton', 'Malu Piton', 'kanjikunshiro01@gmail.com', '', '4', '7', '', '$2y$10$qzhgfbstv5QyNMifhsMnCezSZHDeqk9LHYXvGMmGVP1wYn38aPIwm', '2026-03-28 10:38:31', '2026-03-28 10:39:54');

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
  MODIFY `user_account_aid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
