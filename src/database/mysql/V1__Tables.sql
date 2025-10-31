

CREATE TABLE `USERS` (
  `id` varchar(36) PRIMARY KEY,
  `registred_user` varchar(36),
  `is_active` boolean NOT NULL,
  `role` varchar(30) NOT NULL,
  `login_attempts` int NOT NULL,
  `cart_id` varchar(36) UNIQUE NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
);

CREATE TABLE `REGISTRED_USER` (
  `id` varchar(36) PRIMARY KEY,
  `name` varchar(20) NOT NULL,
  `lastname` varchar(20) NOT NULL,
  `phone` varchar(12) NOT NULL,
  `email` varchar(50) UNIQUE NOT NULL,
  `password` varchar(10) NOT NULL
);

CREATE TABLE `CARTS` (
  `id` varchar(36) PRIMARY KEY,
  `cart_products` varchar(36)
);

CREATE TABLE `CART_PRODUCTS` (
  `id` varchar(36) PRIMARY KEY,
  `product_id` varchar(36) NOT NULL,
  `quantity` int NOT NULL
);

CREATE TABLE `PRODUCTS` (
  `id` varchar(36) PRIMARY KEY,
  `add_product` varchar(36),
  `available` boolean NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
);

CREATE TABLE `ADD_PRODUCT` (
  `id` varchar(36) PRIMARY KEY,
  `name` varchar(30) NOT NULL,
  `description` varchar(100) NOT NULL,
  `category` int NOT NULL,
  `size` int NOT NULL,
  `outstanding` boolean NOT NULL,
  `state` int NOT NULL,
  `gender` int NOT NULL,
  `quantity` int NOT NULL,
  `price` int NOT NULL
);

CREATE TABLE `CATEGORIES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `category` varchar(30) NOT NULL
);

CREATE TABLE `STATES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `state` varchar(30) NOT NULL
);

CREATE TABLE `GENDERS` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `gender` varchar(30) NOT NULL
);

CREATE TABLE `SIZES` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `size` varchar(30) NOT NULL
);

CREATE TABLE `ORDERS` (
  `id` varchar(36) PRIMARY KEY,
  `order_created` varchar(36)
);

CREATE TABLE `ORDER_CREATED` (
  `id` varchar(36) PRIMARY KEY,
  `cart_id` varchar(36),
  `created_at` datetime NOT NULL
);

ALTER TABLE `USERS` ADD FOREIGN KEY (`registred_user`) REFERENCES `REGISTRED_USER` (`id`);

ALTER TABLE `USERS` ADD FOREIGN KEY (`cart_id`) REFERENCES `CARTS` (`id`);

ALTER TABLE `CARTS` ADD FOREIGN KEY (`cart_products`) REFERENCES `CART_PRODUCTS` (`id`);

ALTER TABLE `CART_PRODUCTS` ADD FOREIGN KEY (`product_id`) REFERENCES `PRODUCTS` (`id`);

ALTER TABLE `PRODUCTS` ADD FOREIGN KEY (`add_product`) REFERENCES `ADD_PRODUCT` (`id`);

ALTER TABLE `ADD_PRODUCT` ADD FOREIGN KEY (`category`) REFERENCES `CATEGORIES` (`id`);

ALTER TABLE `ADD_PRODUCT` ADD FOREIGN KEY (`size`) REFERENCES `SIZES` (`id`);

ALTER TABLE `ADD_PRODUCT` ADD FOREIGN KEY (`state`) REFERENCES `STATES` (`id`);

ALTER TABLE `ADD_PRODUCT` ADD FOREIGN KEY (`gender`) REFERENCES `GENDERS` (`id`);

ALTER TABLE `ORDERS` ADD FOREIGN KEY (`order_created`) REFERENCES `ORDER_CREATED` (`id`);

ALTER TABLE `ORDER_CREATED` ADD FOREIGN KEY (`cart_id`) REFERENCES `CARTS` (`id`);
