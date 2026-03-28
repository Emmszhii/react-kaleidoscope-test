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
-- Table structure for table `kalv1_announcement`
--

CREATE TABLE `kalv1_announcement` (
  `announcement_aid` int(11) NOT NULL,
  `announcement_is_active` tinyint(1) NOT NULL,
  `announcement_title` varchar(255) NOT NULL,
  `announcement_date` varchar(20) NOT NULL,
  `announcement_description` text NOT NULL,
  `announcement_created` datetime NOT NULL,
  `announcement_datetime` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kalv1_announcement`
--

INSERT INTO `kalv1_announcement` (`announcement_aid`, `announcement_is_active`, `announcement_title`, `announcement_date`, `announcement_description`, `announcement_created`, `announcement_datetime`) VALUES
(2, 1, 'asd', '2026-03-25', 'asd', '2026-03-25 18:27:18', '2026-03-25 18:27:18'),
(4, 1, 'asda', '2026-03-25', 'asd', '2026-03-25 18:27:28', '2026-03-25 18:27:28');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `kalv1_announcement`
--
ALTER TABLE `kalv1_announcement`
  ADD PRIMARY KEY (`announcement_aid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `kalv1_announcement`
--
ALTER TABLE `kalv1_announcement`
  MODIFY `announcement_aid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
