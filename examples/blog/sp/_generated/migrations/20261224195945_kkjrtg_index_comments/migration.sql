ALTER TABLE `{prefix}sp_comments` ADD INDEX `postId_ref_idx` (`postId`), ALGORITHM=INPLACE, LOCK=NONE;
