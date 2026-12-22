'use client';
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";


function Navbar({ className }: { className?: string }) {
     const [active, setActive] = useState<string | null>(null);
  return (
    <div
    className={cn("fixed inset-x-0 top-10 z-50 mx-auto max-w-2xl", className)}>
        <Menu setActive={setActive}>
            <Link href={"#"}>
            <MenuItem setActive={setActive} active={active} item='Home'> 
            </MenuItem>
            </Link>
            <MenuItem setActive={setActive} active={active} item='Courses '>
            <div className="flex flex-col space-y-4 text-small">
            <HoveredLink href="/Courses"> All Courses</HoveredLink>
            <HoveredLink href="/Courses"> Basic Music Thoery</HoveredLink>
            <HoveredLink href="/Courses"> Advanced composition</HoveredLink>
            <HoveredLink href="/Courses"> Msic production</HoveredLink>
            <HoveredLink href="/Courses"> Songwriting</HoveredLink>
            </div>
            </MenuItem>

            <MenuItem setActive={setActive} active={active} item='Contact US'>
            
            </MenuItem>
            
        </Menu>
        </div>
  )
}

export default Navbar