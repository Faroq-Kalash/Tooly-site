import { href, Link } from "react-router-dom"

const Whatsapp = "+966533407334"
const Email = "Sales1@tooly.net"
const E_subject = "Inquiry from TOOLY website"

const Quick_Links = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Home", to: "/about" },
    { label: "FAQs", to: "/faq" }
];

const Social_Links = [
    { label: "Instagram", href:"https://www.instagram.com/toolysocial"}
]
function Footer() {
    return (
        <footer className="footer">
            <section id="about" className="about">TOOLY&copy; {new Date().getFullYear()} offers durable school bags, comprehensive stationery, and safe children's toys. We focus on quality, durabilty, and design for your daily life convenience</section>
            <section id="links">Important Links</section>
            <section id="contact" className="contact">Contact us
            </section>
            <section id="social" className="social">Socials
                <svg></svg>
            </section>
        </footer>
    );
}
export default Footer