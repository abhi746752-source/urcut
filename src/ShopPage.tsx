import { ArrowUpRight, MapPin, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageNavigation from './PageNavigation'
import './shop.css'

const logo = new URL('../images/urcut-logo.webp', import.meta.url).href
const shopFront = new URL('../images/shop-front.webp', import.meta.url).href
const ownerScene = new URL('../images/shop-interior-story.webp', import.meta.url).href
const shopInterior = new URL('../images/shop-1995.webp', import.meta.url).href

function ShopPage() {
  return (
    <main className="shop-story-page">
      <header className="shop-story-header">
        <Link className="shop-story-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link>
        <PageNavigation active="shop" />
        <Link className="shop-story-book" to="/#book">Book a chair <ArrowUpRight size={15} /></Link>
      </header>

      <section className="shop-story-hero">
        <img src={shopFront} alt="The urcut storefront on Redchurch Street" />
        <div className="shop-story-hero-shade" />
        <div className="shop-story-hero-copy">
          <p className="shop-story-kicker">OUR URCUT STORY</p>
          <h1>One chair.<br /><span>A whole neighborhood.</span></h1>
          <p>It started with a borrowed mirror, a steady hand, and a door left open.</p>
          <a href="#story">Read our story <ArrowUpRight size={15} /></a>
        </div>
        <div className="shop-story-year"><span>EST.</span><strong>1995</strong><small>SHOREDITCH, LONDON</small></div>
        <span className="shop-story-caption">URCUT REDCHURCH STREET, SHOREDITCH</span>
      </section>

      <section className="shop-story-origin" id="story">
        <aside className="shop-story-origin-story">
          <div className="shop-story-origin-label"><span>THE BEGINNING</span><Scissors size={18} /></div>
          <h2>One chair.<br />A borrowed mirror.<br />A neighbourhood.</h2>
          <div className="shop-story-timeline">
            <div><strong>1995</strong><span>THE FIRST SHUTTER OPENS</span></div>
            <div><strong>ONE</strong><span>CHAIR AT THE START</span></div>
            <div><strong>OPEN</strong><span>DOOR, OPEN CONVERSATION</span></div>
          </div>
        </aside>
        <div className="shop-story-origin-main">
          <div className="shop-story-origin-copy">
            <p className="shop-story-eyebrow">OUR BEGINNING</p>
            <h2>Daniel Mercer opened the door before he had a sign.</h2>
            <div className="shop-story-prose">
              <p>On a bright spring morning in 1995, Daniel Mercer rolled up the shutter on a little Redchurch Street barbershop. There was one chair, one mirror borrowed from a friend, and a handwritten note in the window: “Walk in. Stay a while.”</p>
              <p>Daniel thought a barber should remember more than your usual cut. He learned names, listened to neighborhood news, and kept the kettle on. By the end of that first week, people were stopping by just to say hello. The shop became a small, dependable part of the street.</p>
              <p>Today, we keep that same open-door spirit: thoughtful cuts, familiar faces, and room for everyone to feel at home.</p>
            </div>
            <div className="shop-story-signoff"><span className="shop-story-monogram">DM</span><span><strong>Daniel “Dan” Mercer</strong><small>FOUNDER EST. 1995</small></span></div>
          </div>
          <figure className="shop-story-owner-photo"><img src={ownerScene} alt="Daniel Mercer outside the urcut shop" /><figcaption>DANIEL MERCER THE NEIGHBORHOOD, 1995</figcaption></figure>
        </div>
      </section>

      <section className="shop-story-space">
        <div className="shop-story-space-copy">
          <p className="shop-story-eyebrow">THE PLACE</p>
          <h2>Good tools.<br /><span>Easy company.</span></h2>
          <p>Pull up a chair, take a breath, and let us handle the details. The shop is built around the simple pleasure of a great cut and a good conversation.</p>
          <div className="shop-story-address"><MapPin size={16} /><span><strong>24 Redchurch Street</strong><small>SHOREDITCH LONDON E2 7DP</small></span></div>
        </div>
        <figure className="shop-story-interior"><img src={shopInterior} alt="Warm, welcoming interior of the urcut barbershop" loading="lazy" /><figcaption>THE CHAIR IS READY WHEN YOU ARE.</figcaption></figure>
      </section>

      <footer className="shop-story-footer"><Link className="shop-story-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link><span>GOOD HAIR IS A GOOD PLACE TO START.</span><Link to="/#book">BOOK A CHAIR <ArrowUpRight size={13} /></Link></footer>
    </main>
  )
}

export default ShopPage