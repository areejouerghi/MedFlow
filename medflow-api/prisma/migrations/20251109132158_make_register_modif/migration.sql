/*
  Warnings:

  - You are about to drop the column `clinicId` on the `user` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `user` DROP FOREIGN KEY `User_clinicId_fkey`;

-- DropIndex
DROP INDEX `User_clinicId_fkey` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `clinicId`,
    ADD COLUMN `tenantId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Clinic`(`tenantId`) ON DELETE SET NULL ON UPDATE CASCADE;
