'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { InquiryForm } from '@/components/site/inquiry-form'
import type { StorefrontCategory, StorefrontProduct } from '@/lib/engineering-reference'

export function InquiryDialog({
  productName,
  categories,
  products,
  contactEmail,
}: {
  productName: string
  categories: StorefrontCategory[]
  products: StorefrontProduct[]
  contactEmail: string
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="min-h-12 bg-primary px-6 text-base font-semibold hover:bg-brand-deep">
          Request a Quote
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto overscroll-contain sm:max-w-2xl">
        <DialogTitle className="text-xl font-semibold">Request a quote</DialogTitle>
        <DialogDescription>{productName}</DialogDescription>
        <InquiryForm
          categories={categories}
          products={products}
          contactEmail={contactEmail}
          defaultProduct={productName}
        />
      </DialogContent>
    </Dialog>
  )
}
