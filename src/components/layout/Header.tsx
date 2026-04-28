import Link from 'next/link';
import Navbar from '../ui/Navbar';

export default function Header() {
  return (
    <header className='sticky top-0 flex justify-between items-center px-6 py-4 '>
      <Link className='text-white text-center text-xl tracking-wide' href='/'>
        Melissa Tortelli
      </Link>
      <Navbar />
    </header>
  );
}
