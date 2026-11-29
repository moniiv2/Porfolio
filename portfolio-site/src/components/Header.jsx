import Hero from './Hero';

function Header() {
  return (
    <>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>
      <Hero />
    </>
  );
}

export default Header;
