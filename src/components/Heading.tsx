import { cn } from "@/lib/utils";
import React from "react";


interface HeadingProps{
    label:string
    className:string
}
function Headings({ className, ...props }: React.ComponentProps<"h1">) {
    return (
        <h1 className={cn("font-bold text-4xl m-2 p-2",className)} {...props}>
            {props.children}
        </h1>
    );
}

export default Headings;