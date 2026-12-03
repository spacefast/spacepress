CREATE TABLE `{prefix}sp__meta_plants` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`family` LONGTEXT,
	`summary` LONGTEXT,
	`height` BIGINT,
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
