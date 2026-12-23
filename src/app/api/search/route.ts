import { NextRequest, NextResponse } from 'next/server';
import { searchProducts } from '@/lib/shopify/api';

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').trim().slice(0, 120);
  if (!q) {
    return NextResponse.json({ products: [] });
  }
  const products = await searchProducts(q, 24);
  return NextResponse.json({ products });
}
