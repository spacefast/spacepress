CREATE TABLE `{prefix}sp__meta_authors` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`role` VARCHAR(120),
	`team` VARCHAR(80),
	`bio` LONGTEXT,
	`verified` TINYINT(1),
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_topics` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`description` LONGTEXT,
	`accent` LONGTEXT,
	`sortOrder` BIGINT,
	PRIMARY KEY (`post_id`),
	KEY `sortOrder_queried` (`sortOrder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_articles` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`summary` LONGTEXT,
	`author` BIGINT UNSIGNED,
	`topic` BIGINT UNSIGNED,
	`readingMinutes` BIGINT,
	`featured` TINYINT(1),
	`internalNotes` LONGTEXT,
	`updatedAt` CHAR(24),
	PRIMARY KEY (`post_id`),
	KEY `author_ref_idx` (`author`),
	KEY `topic_ref_idx` (`topic`),
	KEY `featured_queried` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_docs` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`section` VARCHAR(191),
	`summary` LONGTEXT,
	`sortOrder` BIGINT,
	`apiVersion` LONGTEXT,
	PRIMARY KEY (`post_id`),
	KEY `sortOrder_queried` (`sortOrder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_changelogs` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`version` VARCHAR(40),
	`summary` LONGTEXT,
	`releaseDate` LONGTEXT,
	`breaking` TINYINT(1),
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_vendors` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`tier` VARCHAR(191),
	`website` LONGTEXT,
	`bio` LONGTEXT,
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_products` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`tagline` LONGTEXT,
	`vendor` BIGINT UNSIGNED,
	`topic` BIGINT UNSIGNED,
	`priceCents` BIGINT,
	`downloads` BIGINT,
	`ratingTenths` BIGINT,
	`featured` TINYINT(1),
	PRIMARY KEY (`post_id`),
	KEY `vendor_ref_idx` (`vendor`),
	KEY `topic_ref_idx` (`topic`),
	KEY `downloads_queried` (`downloads`),
	KEY `featured_queried` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_case_studies` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`industry` VARCHAR(80),
	`headlineMetric` VARCHAR(120),
	`summary` LONGTEXT,
	`featured` TINYINT(1),
	PRIMARY KEY (`post_id`),
	KEY `featured_queried` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_events` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`location` VARCHAR(120),
	`startsOn` LONGTEXT,
	`capacity` BIGINT,
	`summary` LONGTEXT,
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp__meta_guides` (
	`post_id` BIGINT UNSIGNED NOT NULL,
	`_live` TINYINT(1) DEFAULT 1,
	`difficulty` VARCHAR(191),
	`durationMinutes` BIGINT,
	`summary` LONGTEXT,
	PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_announcements` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`title` VARCHAR(160) NOT NULL,
	`severity` VARCHAR(191) DEFAULT 'info' NOT NULL,
	`active` TINYINT(1) DEFAULT 1 NOT NULL,
	`linkUrl` LONGTEXT,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	KEY `deletedAt_idx` (`deletedAt`),
	KEY `active_queried` (`active`),
	KEY `sortOrder_queried` (`sortOrder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_metrics` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`metricKey` VARCHAR(80) NOT NULL,
	`label` VARCHAR(120) NOT NULL,
	`valueText` VARCHAR(60) NOT NULL,
	`delta` VARCHAR(40) DEFAULT '+0%' NOT NULL,
	`groupName` VARCHAR(60) DEFAULT 'platform' NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	UNIQUE KEY `metricKey_unique` (`metricKey`, `_live`),
	KEY `deletedAt_idx` (`deletedAt`),
	KEY `groupName_queried` (`groupName`),
	KEY `sortOrder_queried` (`sortOrder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_tickets` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`subject` VARCHAR(160) NOT NULL,
	`status` VARCHAR(191) DEFAULT 'open' NOT NULL,
	`priority` VARCHAR(191) DEFAULT 'normal' NOT NULL,
	`ownerId` BIGINT NOT NULL,
	`notes` LONGTEXT,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	KEY `deletedAt_idx` (`deletedAt`),
	KEY `ownerId_queried` (`ownerId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_subscribers` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`email` VARCHAR(191) NOT NULL,
	`planInterest` VARCHAR(191) DEFAULT 'pro' NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	UNIQUE KEY `email_unique` (`email`, `_live`),
	KEY `deletedAt_idx` (`deletedAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `{prefix}sp__revisions` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`collection` VARCHAR(64) NOT NULL,
	`pk` VARCHAR(191) NOT NULL,
	`version` BIGINT DEFAULT 1 NOT NULL,
	`op` VARCHAR(16) DEFAULT 'update' NOT NULL,
	`at` CHAR(24) NOT NULL,
	`userId` BIGINT,
	`schemaMigration` VARCHAR(191),
	`row` LONGTEXT NOT NULL,
	`changed` LONGTEXT,
	PRIMARY KEY (`id`),
	KEY `row` (`collection`, `pk`),
	UNIQUE KEY `row_version` (`collection`, `pk`, `version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
