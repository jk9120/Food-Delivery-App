// Coupon & Offer Codes

export const COUPONS = [
  {
    code: "FEAST50",
    title: "50% OFF up to ₹120",
    description: "Valid on all orders above ₹199",
    minOrder: 199,
    discountPercentage: 50,
    maxDiscount: 120,
    type: "percentage",
    badge: "RECOMMENDED"
  },
  {
    code: "WELCOME100",
    title: "Flat ₹100 Instant Discount",
    description: "Special welcome deal for your meal on orders above ₹249",
    minOrder: 249,
    discountAmount: 100,
    type: "flat",
    badge: "NEW USER"
  },
  {
    code: "FREEDELIVERY",
    title: "Free Delivery (₹40 OFF)",
    description: "Zero delivery fee on all food orders over ₹149",
    minOrder: 149,
    discountAmount: 40,
    type: "delivery",
    badge: "POPULAR"
  },
  {
    code: "CRAVE30",
    title: "30% OFF up to ₹75",
    description: "Get 30% discount on orders above ₹179",
    minOrder: 179,
    discountPercentage: 30,
    maxDiscount: 75,
    type: "percentage",
    badge: "SAVER"
  },
  {
    code: "PARTY500",
    title: "Flat ₹250 OFF on Party Orders",
    description: "Special group celebration discount on orders above ₹999",
    minOrder: 999,
    discountAmount: 250,
    type: "flat",
    badge: "PARTY"
  }
];

export function calculateCouponDiscount(couponCode, subtotal) {
  if (!couponCode) return { valid: false, discount: 0, message: "" };
  
  const coupon = COUPONS.find(c => c.code.toUpperCase() === couponCode.toUpperCase().trim());
  if (!coupon) {
    return { valid: false, discount: 0, message: "Invalid promo code" };
  }

  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Add items worth ₹${coupon.minOrder - subtotal} more to apply ${coupon.code}`
    };
  }

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = Math.round((subtotal * coupon.discountPercentage) / 100);
    if (coupon.maxDiscount && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }
  } else if (coupon.type === "flat" || coupon.type === "delivery") {
    discount = coupon.discountAmount;
  }

  return {
    valid: true,
    discount: Math.min(discount, subtotal),
    coupon,
    message: `Coupon ${coupon.code} applied successfully! You saved ₹${discount}`
  };
}
