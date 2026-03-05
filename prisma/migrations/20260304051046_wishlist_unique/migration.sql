/*
  Warnings:

  - A unique constraint covering the columns `[customerId,productId,shop]` on the table `Wishlist` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Wishlist_customerId_productId_shop_key" ON "Wishlist"("customerId", "productId", "shop");
