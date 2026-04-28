import Link from 'next/link';

export default function Navbar() {
  const navigate = ['About', 'Services', 'Contact'];

  return (
    <nav className='bg-[#71c088] p-4'>
      <ul className='flex space-x-4 font-mono font-light text-sm lowercase'>
        {navigate.map(item => (
          <li
            key={item}
            className='text-white hover:text-gray-300 cursor-pointer hover:underline'
          >
            <Link href={`/${item.toLowerCase()}`}>/{item}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
