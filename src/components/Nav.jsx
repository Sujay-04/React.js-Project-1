function Nav() {
  return (
    <nav>
        <div className="about">
            <div className="icon">
                <i class="ri-game-2-fill"></i>
            </div>
            <div className="anchor">
                <a href="#">About Me</a>
                <a href="#">Portfolio</a>
                <a href="#">Services</a>
                <a href="#">Blog</a>
            </div>
        </div>
        <div className="call">
            <a href="#">Book a Call <i class="ri-arrow-right-up-line"></i></a>
        </div>
    </nav>
  )
}

export default Nav
