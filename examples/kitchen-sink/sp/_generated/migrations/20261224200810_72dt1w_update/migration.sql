ALTER TABLE `{prefix}sp_registrations` ADD INDEX `memberId_ref_idx` (`memberId`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_activity` ADD INDEX `eventId_ref_idx` (`eventId`), ALGORITHM=INPLACE, LOCK=NONE;
