"use client";

import { Price } from "@/components/Price";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartUI } from "@/providers/CartUI";
import { useCart } from "@payloadcms/plugin-ecommerce/client/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useMemo } from "react";

import { DeleteItemButton } from "./DeleteItemButton";
import { EditItemQuantityButton } from "./EditItemQuantityButton";
import { OpenCartButton } from "./OpenCart";
import { Button } from "@/components/ui/button";
import { Cart, Product } from "@/payload-types";

export function CartModal() {
  const { cart } = useCart<Cart>();
  const { isOpen, setCartOpen, closeCart } = useCartUI();

  const pathname = usePathname();

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  const totalQuantity = useMemo(() => {
    if (!cart || !cart.items || !cart.items.length) return undefined;
    return cart.items.reduce(
      (quantity, item) => (item.quantity || 0) + quantity,
      0,
    );
  }, [cart]);

  return (
    <Sheet onOpenChange={setCartOpen} open={isOpen}>
      <SheetTrigger asChild>
        <OpenCartButton quantity={totalQuantity} />
      </SheetTrigger>

      <SheetContent className="flex flex-col bg-paper" data-theme="light">
        <SheetHeader>
          <SheetTitle>Your bag</SheetTitle>
          <SheetDescription className="sr-only">
            Review items in your shopping bag.
          </SheetDescription>
        </SheetHeader>

        {!cart || cart?.items?.length === 0 ? (
          <div className="flex flex-1 flex-col items-start gap-6 px-6 pb-8">
            <p className="font-display text-[28px] leading-9 text-ink">
              Your bag is empty.
            </p>
            <Button asChild variant="outline">
              <Link href="/shop" onClick={closeCart}>
                Continue shopping
              </Link>
            </Button>
          </div>
        ) : (
          <div className="flex min-h-0 grow flex-col px-6">
            <ul className="grow overflow-auto">
              {cart?.items?.map((item, i) => {
                const product = item.product;
                const variant = item.variant;

                if (
                  typeof product !== "object" ||
                  !item ||
                  !product ||
                  !product.slug
                )
                  return <React.Fragment key={i} />;

                const metaImage =
                  product.meta?.image && typeof product.meta?.image === "object"
                    ? product.meta.image
                    : undefined;

                const firstGalleryImage =
                  typeof product.gallery?.[0]?.image === "object"
                    ? product.gallery?.[0]?.image
                    : undefined;

                let image = firstGalleryImage || metaImage;
                let price = product.priceInEUR;

                const isVariant =
                  Boolean(variant) && typeof variant === "object";

                if (isVariant) {
                  price = variant?.priceInEUR;

                  const imageVariant = product.gallery?.find((galleryItem) => {
                    if (!galleryItem.variantOption) return false;
                    const variantOptionID =
                      typeof galleryItem.variantOption === "object"
                        ? galleryItem.variantOption.id
                        : galleryItem.variantOption;

                    const hasMatch = variant?.options?.some((option) => {
                      if (typeof option === "object")
                        return option.id === variantOptionID;
                      else return option === variantOptionID;
                    });

                    return hasMatch;
                  });

                  if (
                    imageVariant?.image &&
                    typeof imageVariant.image === "object"
                  ) {
                    image = imageVariant.image;
                  }
                }

                return (
                  <li
                    className="border-b border-subtle py-5"
                    key={item.id ?? i}
                  >
                    <div className="flex gap-4">
                      <Link
                        aria-label={product?.title || "View product"}
                        className="relative h-24 w-20 shrink-0 overflow-hidden bg-linen"
                        href={`/products/${(item.product as Product)?.slug}`}
                      >
                        {image?.url && (
                          <Image
                            alt={image?.alt || product?.title || ""}
                            className="h-full w-full object-cover"
                            height={96}
                            src={image.url}
                            unoptimized={image.url.includes("/api/media/file/")}
                            width={80}
                          />
                        )}
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              className="font-display text-xl leading-7 text-ink"
                              href={`/products/${(item.product as Product)?.slug}`}
                            >
                              {product?.title}
                            </Link>
                            {isVariant && variant ? (
                              <p className="mt-1 font-sans text-sm text-muted-foreground">
                                {variant.options
                                  ?.map((option) => {
                                    if (typeof option === "object")
                                      return option.label;
                                    return null;
                                  })
                                  .join(", ")}
                              </p>
                            ) : null}
                          </div>
                          {typeof price === "number" && (
                            <Price
                              amount={price}
                              className="font-sans text-sm text-ink"
                            />
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex h-10 items-center border border-subtle">
                            <EditItemQuantityButton item={item} type="minus" />
                            <span className="w-8 text-center font-sans text-sm">
                              {item.quantity}
                            </span>
                            <EditItemQuantityButton item={item} type="plus" />
                          </div>
                          <DeleteItemButton item={item} />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-subtle py-6">
              {typeof cart?.subtotal === "number" && (
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-sans text-sm tracking-[0.12em] text-muted-foreground uppercase">
                    Subtotal
                  </p>
                  <Price
                    amount={cart?.subtotal}
                    className="font-sans text-base text-ink"
                  />
                </div>
              )}
              <Button asChild className="w-full">
                <Link href="/checkout">Checkout</Link>
              </Button>
              <button
                className="mt-4 w-full font-sans text-sm text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
                onClick={closeCart}
                type="button"
              >
                Continue shopping
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
