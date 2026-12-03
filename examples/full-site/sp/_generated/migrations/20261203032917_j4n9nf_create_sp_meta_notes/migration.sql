CREATE TABLE `{prefix}sp__meta_notes` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`dek` LONGTEXT,
	`deskNotes` LONGTEXT,
	`updatedAt` CHAR(24),
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
