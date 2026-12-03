CREATE TABLE `{prefix}sp__meta_authors` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`bio` LONGTEXT,
	`avatar` BIGINT,
	`userId` BIGINT,
	PRIMARY KEY (`post_id`),
	KEY `userId_queried` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_posts` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`dek` LONGTEXT,
	`cover` BIGINT,
	`manuscript` BIGINT,
	`topics` LONGTEXT,
	`featured` TINYINT(1),
	`deskNotes` LONGTEXT,
	`authorId` BIGINT UNSIGNED,
	`seo` LONGTEXT,
	`related` LONGTEXT,
	`sections` LONGTEXT,
	`updatedAt` CHAR(24),
	PRIMARY KEY (`post_id`),
	KEY `authorId_ref_idx` (`authorId`),
	KEY `featured_queried` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
