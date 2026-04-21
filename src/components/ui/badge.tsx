import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
    {
        variants: {
            variant: {
                default: "border-zinc-900 bg-zinc-900 text-white",
                secondary: "border-zinc-200 bg-zinc-100 text-zinc-800",
                outline: "border-zinc-300 bg-white text-zinc-700",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

function Badge({
    className,
    variant,
    ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
    return (
        <span className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge };
