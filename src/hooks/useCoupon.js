import { useState } from "react";
import { db } from "@/lib/db";
import { toast } from "sonner";

export function useCoupon() {
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const applyCoupon = async (code, cartValue) => {
    const coupons = await db.getCoupons();
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase());

    if (!coupon) {
      toast.error("Invalid coupon code");
      return null;
    }

    if (!coupon.isActive) {
      toast.error("This coupon is no longer active");
      return null;
    }

    if (cartValue < coupon.minCartValue) {
      toast.error(`Minimum cart value of ₹${coupon.minCartValue} required`);
      return null;
    }

    setAppliedCoupon(coupon);
    toast.success("Coupon applied successfully");
    return coupon;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.info("Coupon removed");
  };

  const calculateDiscount = (cartValue, coupon) => {
    if (!coupon) return 0;
    
    let discount = 0;
    if (coupon.type === "PERCENTAGE") {
      discount = (cartValue * coupon.value) / 100;
    } else if (coupon.type === "FLAT") {
      discount = coupon.value;
    }

    // Apply max discount cap
    if (coupon.maxDiscount && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }

    return discount;
  };

  return { appliedCoupon, applyCoupon, removeCoupon, calculateDiscount };
}
