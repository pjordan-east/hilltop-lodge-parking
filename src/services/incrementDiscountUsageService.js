import db from "../models/index.js";
const { DiscountCode } = db;

export async function incrementDiscountUsage(code) {
  if (!code) return;

  try {
    await DiscountCode.increment("timesUsed", {
      by: 1,
      where: { code },
    });
  } catch (err) {
    console.error(`Failed to increment usage for discount code: ${code}`, err);
    // Optional: decide if you want to throw or silently fail
  }
}
