"use client"

import Link from "next/link"
import { SiKingstontechnology } from "react-icons/si"
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import styles from './Header.module.css'
import { useState } from "react";

const Navbar = () => {
    const [toggle, setToggle] = useState(false)
    return (
        <nav className={styles.navbar}>
            <div>
                <Link href="/" className={styles.logo} >
                    DEV
                    <SiKingstontechnology />
                    LINK
                </Link>
                <div className={styles.menu}
                >
                    {toggle 
                    ? <RxCross1 onClick={() => setToggle(prev => !prev)} /> 
                    : <CiMenuBurger  onClick={() => setToggle(prev => !prev)}  />}
                </div>
            </div>
            <div className={styles.navLinksWrapper}
                style={{ clipPath: toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)" || "" }}>
                <ul className={styles.navLinks}>
                    <Link onClick={() => setToggle(false)} href="/" className={styles.navLink}>Home</Link>
                    <Link onClick={() => setToggle(false)} href="/products" className={styles.navLink}>products</Link>
                    <Link onClick={() => setToggle(false)} href="/about" className={styles.navLink}>About</Link>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar