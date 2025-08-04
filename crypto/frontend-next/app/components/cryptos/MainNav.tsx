'use client'
import { useState } from "react";
import ModalTable from "./ModalTable";
import Link from "next/link";

export default function MainNav() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <header className="px-10 py-5 bg-gray-700 flex flex-col md:flex-row justify-between ">
      <Link href={'/'}  className="flex justify-center">Logo</Link>

      <nav className="flex flex-col md:flex-row gap-2 items-center mt-5 md:mt-0">

        <ModalTable open={open} handleClose={handleClose} handleOpen={handleOpen}/>
        
      </nav>
    </header>
  );
}
