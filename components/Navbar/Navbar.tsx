import Image from 'next/image';
import Link from 'next/link';

import SocialLinks from '@/components/SocialLinks/SocialLinks';

const Navbar = () => {
  const linkStyle = "text-sm text-subheading tracking-wide hover:text-heading";

  return (
    <header className='flex justify-between items-center sticky top-0 z-30 py-4 border-b border-[#272f49] bg-background'>
      <Image src="/AS.png" alt="Logo" height={40} width={40} />
       <nav className="flex items-center gap-4" aria-label="Main navigation">
        <Link href="#projects" className={linkStyle}>Home</Link>
        <Link href="#projects" className={linkStyle}>Projects</Link>
        
      </nav>
      {/* <SocialLinks /> */}
    </header>
  )
}

export default Navbar
