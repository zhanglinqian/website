import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {cn} from "@/lib/utils.ts";


const badgeVariants = cva(
    "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-mono font-medium transition-colors",
    {
        variants: {
            variant: {
                default:
                    "border border-border bg-muted/50 text-muted-foreground",
                primary:
                    "border border-primary/30 bg-primary/10 text-primary",
                secondary:
                    "border border-secondary/30 bg-secondary/20 text-purple-300",
                success:
                    "border border-green-500/30 bg-green-500/10 text-green-400",
                warning:
                    "border border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
                destructive:
                    "border border-destructive/30 bg-destructive/10 text-destructive",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge };
export type { BadgeProps };
