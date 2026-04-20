-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 20, 2026 at 08:21 PM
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
-- Database: `pyq_portal`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookmarks`
--

CREATE TABLE `bookmarks` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `pyq_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookmarks`
--

INSERT INTO `bookmarks` (`id`, `user_id`, `pyq_id`) VALUES
(1, NULL, NULL),
(3, NULL, NULL),
(5, NULL, NULL),
(6, NULL, NULL),
(9, NULL, NULL),
(10, NULL, NULL),
(11, NULL, NULL),
(13, NULL, NULL),
(15, NULL, NULL),
(17, NULL, NULL),
(18, 1, 17),
(19, NULL, NULL),
(21, NULL, NULL),
(22, 5, 8),
(23, NULL, NULL),
(24, NULL, NULL),
(26, NULL, NULL),
(27, 1, 22),
(28, NULL, NULL),
(29, NULL, 16),
(30, NULL, NULL),
(31, NULL, 21),
(32, NULL, 22),
(33, NULL, NULL),
(34, NULL, 18),
(35, NULL, NULL),
(36, NULL, 24),
(37, NULL, NULL),
(38, NULL, 26);

-- --------------------------------------------------------

--
-- Table structure for table `downloads`
--

CREATE TABLE `downloads` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `pyq_id` int(11) NOT NULL,
  `downloaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `type`, `message`, `is_read`, `created_at`) VALUES
(1, 1, 'other', 'Your other \"English\" has been uploaded', 1, '2026-04-14 13:22:37'),
(2, 5, 'other', 'Your other \"English hons. \" has been uploaded', 0, '2026-04-14 15:06:16');

-- --------------------------------------------------------

--
-- Table structure for table `pyqs`
--

CREATE TABLE `pyqs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subject` varchar(100) DEFAULT NULL,
  `courseName` varchar(100) DEFAULT NULL,
  `courseCode` varchar(50) DEFAULT NULL,
  `branch` varchar(50) DEFAULT NULL,
  `year` int(11) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pyqs`
--

INSERT INTO `pyqs` (`id`, `title`, `subject`, `courseName`, `courseCode`, `branch`, `year`, `semester`, `type`, `file_path`, `user_id`, `created_at`) VALUES
(1, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172455_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:14:15'),
(2, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172456_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:14:16'),
(3, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172456_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:14:16'),
(4, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172457_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:14:17'),
(5, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172500_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:15:00'),
(6, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172500_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:15:00'),
(7, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172502_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:15:02'),
(8, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172503_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:15:03'),
(9, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172808_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:08'),
(10, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172809_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:09'),
(11, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172809_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:09'),
(12, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172810_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:10'),
(13, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172810_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:10'),
(14, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172810_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:10'),
(15, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172810_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:10'),
(16, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'PYQ', 'uploads/1776172810_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:20:10'),
(17, 'English', 'English', 'Eng', 'FAG123', 'IT', 2, 5, 'other', 'uploads/1776172957_AS1235ICS06020260123.pdf', 1, '2026-04-14 13:22:37'),
(18, 'English hons. ', 'English', 'Baroque period', 'ES205', 'CSE', 2, 3, 'other', 'uploads/1776179176_Data_Minig.pdf', 5, '2026-04-14 15:06:16'),
(19, 'maths', 'maths', 'Baroque period', 'ES206', 'IT', 2, 3, 'PYQ', 'uploads/1776190214_Data_Minig.pdf', 1, '2026-04-14 18:10:14'),
(20, 'maths', 'maths', 'Baroque period', 'ES206', 'IT', 2, 3, 'PYQ', 'uploads/1776190217_Data_Minig.pdf', 1, '2026-04-14 18:10:17'),
(21, 'maths', 'maths', 'Baroque period', 'ES206', 'IT', 2, 3, 'PYQ', 'uploads/1776190430_69de83deaa279.pdf', 1, '2026-04-14 18:13:50'),
(22, 'da', 'da', 'da', 'da', 'IT', 2, 2, 'PYQ', 'uploads/1776191339_69de876bc6b08.pdf', 1, '2026-04-14 18:28:59'),
(23, 'unit 1', 'software engg.', 'Btech CSE', 'cs202', 'CSE', 2, 4, 'Assignment', 'uploads/1776200907_69deaccbcdd1b.pdf', 6, '2026-04-14 21:08:27'),
(24, '2020', 'dsa', 'Btech CSE', 'cs102', 'CSE', 2, 4, 'PYQ', 'uploads/1776200982_69dead16a4f58.pdf', 6, '2026-04-14 21:09:42'),
(25, 'Php', 'php', 'Btech CSE', 'php101', 'CSE', 2, 4, 'PYQ', 'uploads/1776708687_69e66c4f37919.pdf', 10, '2026-04-20 18:11:27'),
(26, 'Php2', 'php', 'Btech CSE', 'php102', 'CSE', 2, 4, 'PYQ', 'uploads/1776708941_69e66d4df3684.pdf', 11, '2026-04-20 18:15:41');

-- --------------------------------------------------------

--
-- Table structure for table `uploads`
--

CREATE TABLE `uploads` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `courseName` varchar(255) DEFAULT NULL,
  `courseCode` varchar(100) DEFAULT NULL,
  `branch` varchar(50) DEFAULT NULL,
  `year` varchar(10) DEFAULT NULL,
  `semester` varchar(10) DEFAULT NULL,
  `type` varchar(20) DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `branch` varchar(50) DEFAULT NULL,
  `year` int(11) DEFAULT NULL,
  `semester` int(11) DEFAULT NULL,
  `role` varchar(20) DEFAULT 'student',
  `rank` varchar(50) DEFAULT NULL,
  `points` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `branch`, `year`, `semester`, `role`, `rank`, `points`) VALUES
(1, 'Demo Student', 'demo@student.com', '123', 'CSE', 2, 4, 'student', NULL, 0),
(2, 'Admin', 'admin@pyq.com', 'admin123', 'CSE', 4, 8, 'admin', NULL, 0),
(3, 'Demo Student', 'a@student.com', '123', 'CSE', 2, 4, 'student', NULL, 0),
(4, 'Tanishk Kaushik', 'tan@example.com', '$2y$10$FXkCXwRvECCbB93PgnIX7Oaw6SEAsWV8e7olTCVlSof7NeRWUjI.a', 'CSE', 2, 6, 'student', NULL, 0),
(5, 'Natwarlal Don', 'nikunjbhardwaj2006@gmail.com', '$2y$10$2o2rFyhWxSz8oTRaG7BYoOm1dvGYBdzuzzMFKl9Bv/041lYvXk84C', 'CSE', 3, 6, 'student', NULL, 0),
(6, 'Shivam Sharma', 'shivanaam123@gmail.com', '$2y$10$8XuWuyryKxd1KGgSRWMopevAcyADX82CWTqleHLX95G5.yrJ9H4jO', 'CSE', 2, 4, 'student', NULL, 0),
(10, 'varnit goyal', 'vernitgoyal75@gmail.com', '$2y$10$UJbC44K5xUesfONuh2bBSOwSIbtpGjlz.ja7vfjpXNQA9q0mCU4OO', 'CSE', 2, 4, 'student', NULL, 0),
(11, 'varnit goyal', 'vernitgoyal74@gmail.com', '$2y$10$8grvngrw4FJnXZgMBrn7qe2lHNok.8jjpmVpgGqWUvF8l1w/AeHd2', 'CSE', 2, 2, 'student', NULL, 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookmarks`
--
ALTER TABLE `bookmarks`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `downloads`
--
ALTER TABLE `downloads`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pyqs`
--
ALTER TABLE `pyqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `uploads`
--
ALTER TABLE `uploads`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookmarks`
--
ALTER TABLE `bookmarks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `downloads`
--
ALTER TABLE `downloads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `pyqs`
--
ALTER TABLE `pyqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `uploads`
--
ALTER TABLE `uploads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
