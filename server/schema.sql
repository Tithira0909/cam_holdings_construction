CREATE TABLE `Users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin') DEFAULT 'admin',
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE `Projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `location` VARCHAR(255),
  `category` VARCHAR(255) NOT NULL,
  `status` ENUM('active', 'inactive', 'ongoing', 'completed') DEFAULT 'active',
  `short_description` TEXT,
  `full_description` TEXT,
  `tags` JSON,
  `start_date` DATE,
  `end_date` DATE,
  `featured` BOOLEAN DEFAULT FALSE,
  `sort_order` INT DEFAULT 0,
  `client` VARCHAR(255),
  `area` VARCHAR(255),
  `year` VARCHAR(255),
  `image` VARCHAR(255),
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE `ProjectImages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `url` VARCHAR(255) NOT NULL,
  `caption` VARCHAR(255),
  `is_featured` BOOLEAN DEFAULT FALSE,
  `sort_order` INT DEFAULT 0,
  `projectId` INT,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  FOREIGN KEY (`projectId`) REFERENCES `Projects`(`id`) ON DELETE CASCADE
);
