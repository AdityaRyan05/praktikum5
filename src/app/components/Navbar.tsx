"use client";

import { Navbar } from "flowbite-react";

export default function NavBar() {
  return (
    <Navbar fluid rounded className="bg-white shadow">
      <Navbar.Brand href="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold text-green-600">
          Praktikum 5
        </span>
      </Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse>
        <Navbar.Link href="/" active>
          Home
        </Navbar.Link>
        <Navbar.Link href="/detail">Detail</Navbar.Link>
        <Navbar.Link href="#">Tentang</Navbar.Link>
      </Navbar.Collapse>
    </Navbar>
  );
}