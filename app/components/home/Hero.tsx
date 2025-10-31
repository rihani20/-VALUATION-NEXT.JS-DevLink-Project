import { TiTick } from "react-icons/ti"
import Image from "next/image";
import aboutImage from '../../../public/aboutImage.png'
import styles from './hero.module.css'
import Link from "next/link";
const Hero = () => {
    return (
        <div className={styles.hero}>
            <div className={styles.heroLeft}>
                <h1 className={styles.title}>My Blog</h1>
                <p className={styles.desc}>What is Lorem Ipsum</p>
                <Link href="/products" className="mt-8 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    View products
                </Link>

            </div>
            <div>
                <Image
                    src={aboutImage}
                    alt="about image"
                    width={500}
                    height={500}
                />
            </div>
        </div>
    )
}

export default Hero