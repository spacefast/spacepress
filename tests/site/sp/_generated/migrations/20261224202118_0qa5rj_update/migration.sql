ALTER TABLE `{prefix}sp_comments` ADD INDEX `postId_ref_idx` (`postId`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_subscribers` ADD INDEX `postId_ref_idx` (`postId`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_announcements` ADD INDEX `postId_ref_idx` (`postId`), ALGORITHM=INPLACE, LOCK=NONE;
