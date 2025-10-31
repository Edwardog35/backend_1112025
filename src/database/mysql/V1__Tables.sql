CREATE DATABASE kids4kids;
USE kids4kids;

CREATE TABLE `USERS` (
  `id` varchar(36) PRIMARY KEY,
  `name` varchar(20) NOT NULL,
  `lastname` varchar(20) NOT NULL,
  `phone` varchar(12) NOT NULL,
  `email` varchar(50) UNIQUE NOT NULL,
  `password_hash` varchar(72) NOT NULL,
  `is_active` boolean NOT NULL,
  `role` varchar(30) NOT NULL,
  `login_attempts` int NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
);

CREATE TABLE `CARTS` (
  `id` varchar(36) PRIMARY KEY,
  `user_id` varchar(36) UNIQUE NOT NULL
);

CREATE TABLE `CART_ITEMS` (
  `id` varchar(36) PRIMARY KEY,
  `cart_id` varchar(36) NOT NULL,
  `product_id` varchar(36) NOT NULL,
  `quantity` int NOT NULL
);

CREATE TABLE `PRODUCTS` (
  `id` varchar(36) PRIMARY KEY,
  `name` varchar(30) NOT NULL,
  `description` varchar(200) NOT NULL,
  `outstanding` boolean NOT NULL,
  `quantity` int NOT NULL,
  `price` int NOT NULL,
  `available` boolean NOT NULL,
  `category` int NOT NULL,
  `state` int NOT NULL,
  `gender` int NOT NULL,
  `size` int NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
);

CREATE TABLE `CATEGORIES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `category` varchar(30) UNIQUE NOT NULL
);

CREATE TABLE `STATES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `state` varchar(30) UNIQUE NOT NULL
);

CREATE TABLE `GENDERS` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `gender` varchar(30) UNIQUE NOT NULL
);

CREATE TABLE `SIZES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `size` varchar(30) UNIQUE NOT NULL
);

CREATE TABLE `ORDERS` (
  `id` varchar(36) PRIMARY KEY,
  `cart_id` varchar(36) NOT NULL,
  `status` varchar(20) NOT NULL,
  `total` int NOT NULL,
  `created_at` datetime NOT NULL
);

CREATE TABLE `ORDER_ITEMS` (
  `id` varchar(36) PRIMARY KEY,
  `order_id` varchar(36) NOT NULL,
  `product_id` varchar(36) NOT NULL,
  `price` int NOT NULL,
  `quantity` int NOT NULL
);

CREATE UNIQUE INDEX `CART_ITEMS_index_0` ON `CART_ITEMS` (`cart_id`, `product_id`);

CREATE INDEX `CART_ITEMS_index_1` ON `CART_ITEMS` (`cart_id`);

CREATE INDEX `PRODUCTS_index_2` ON `PRODUCTS` (`category`);

CREATE INDEX `PRODUCTS_index_3` ON `PRODUCTS` (`state`);

CREATE INDEX `PRODUCTS_index_4` ON `PRODUCTS` (`gender`);

CREATE INDEX `PRODUCTS_index_5` ON `PRODUCTS` (`size`);

CREATE INDEX `PRODUCTS_index_6` ON `PRODUCTS` (`outstanding`);

CREATE INDEX `ORDERS_index_7` ON `ORDERS` (`cart_id`);

CREATE INDEX `ORDERS_index_8` ON `ORDERS` (`created_at`);

CREATE INDEX `ORDER_ITEMS_index_9` ON `ORDER_ITEMS` (`order_id`);

CREATE UNIQUE INDEX `ORDER_ITEMS_index_10` ON `ORDER_ITEMS` (`order_id`, `product_id`);

ALTER TABLE `CARTS` ADD FOREIGN KEY (`user_id`) REFERENCES `USERS` (`id`);

ALTER TABLE `CART_ITEMS` ADD FOREIGN KEY (`cart_id`) REFERENCES `CARTS` (`id`);

ALTER TABLE `CART_ITEMS` ADD FOREIGN KEY (`product_id`) REFERENCES `PRODUCTS` (`id`);

ALTER TABLE `PRODUCTS` ADD FOREIGN KEY (`category`) REFERENCES `CATEGORIES` (`id`);

ALTER TABLE `PRODUCTS` ADD FOREIGN KEY (`state`) REFERENCES `STATES` (`id`);

ALTER TABLE `PRODUCTS` ADD FOREIGN KEY (`gender`) REFERENCES `GENDERS` (`id`);

ALTER TABLE `PRODUCTS` ADD FOREIGN KEY (`size`) REFERENCES `SIZES` (`id`);

ALTER TABLE `ORDERS` ADD FOREIGN KEY (`cart_id`) REFERENCES `CARTS` (`id`);

ALTER TABLE `ORDER_ITEMS` ADD FOREIGN KEY (`order_id`) REFERENCES `ORDERS` (`id`);

ALTER TABLE `ORDER_ITEMS` ADD FOREIGN KEY (`product_id`) REFERENCES `PRODUCTS` (`id`);
