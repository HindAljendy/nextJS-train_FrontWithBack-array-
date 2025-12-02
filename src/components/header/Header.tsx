import Link from 'next/link'
import React from 'react'
import styles from './header.module.css';
import Navbar from './Navbar';

const Header = () => {
    return (
        <header className={styles.header}>
            {/* navbar */}
            <Navbar />

            {/* right header */}
            <div className={styles.right_header}>
                <ul>
                    <li className={styles.btn}><Link href="/login">Login</Link></li>
                    <li className={styles.btn}><Link href="/register">Register</Link></li>
                </ul>
            </div>
        </header>
    )
}

export default Header