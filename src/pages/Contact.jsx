export default function Contact() {
  return (
    <section className="section">
      <h2>Contact Us</h2>

      <div className="contact-grid">
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="tel" placeholder="Phone Number" required />
          <textarea placeholder="Your Requirement"></textarea>
          <button type="submit">Submit</button>
        </form>

        <iframe 
        title="Showroom Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14012.421771529935!2d77.29797765!3d28.5966134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5f11f2ef379%3A0x1f72d405837b4f47!2sVishwakarma%20Furniture!5e0!3m2!1sen!2sin!4v1769878243560!5m2!1sen!2sin" 

        
        allowfullscreen="" loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
        </iframe>
        
      </div>
    </section>
  );
}
