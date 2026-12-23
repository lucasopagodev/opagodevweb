export default function Header() {
  return (
    <header>
      <div
        id="header"
        className="flex flex-wrap justify-center gap-x-4 gap-y-3 md:justify-end"
      >
        {/* <p className="hover:underline hover:decoration-green-900">
          <a href="#products">
            Produtos
          </a>
        </p> */}
        <p className="hover:underline hover:decoration-green-900">
          <a href="/apps">Apps</a>
        </p>
        <p className="hover:underline hover:decoration-green-900">
          <a href="https://www.youtube.com/@opagodev" target="_blank">
            Youtube
          </a>
        </p>
        <p className="hover:underline hover:decoration-green-900">
          <a
            href="https://www.linkedin.com/in/lucas-fernandes-lopes/"
            target="_blank"
          >
            Linkedin
          </a>
        </p>
        <p className="hover:underline hover:decoration-green-900">
          <a href="https://www.instagram.com/opagodev/" target="_blank">
            Instagram
          </a>
        </p>
        <p className="hover:underline hover:decoration-green-900">
          <a href="/#cv">
            CV
          </a>
        </p>
      </div>
    </header>
  );
}
