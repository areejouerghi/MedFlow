-- DropForeignKey
ALTER TABLE `user` DROP FOREIGN KEY `User_clinicId_fkey`;

-- DropIndex
DROP INDEX `User_clinicId_fkey` ON `user`;

-- AlterTable
ALTER TABLE `user` MODIFY `clinicId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_clinicId_fkey` FOREIGN KEY (`clinicId`) REFERENCES `Clinic`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
