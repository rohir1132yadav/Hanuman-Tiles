export default function Contact() {
  return (
    <div id="contact" className="p-10 bg-slate-900 text-white">
      <h2 className="text-3xl font-bold mb-6">Visit Hanuman Tiles</h2>

      <p className="mb-2">📍 Hanuman Tiles </p>
      <p className="mb-2">📞 +91 9219975438</p>
      <p className="mb-6">🕘 Open: 9 AM – 8 PM</p>

      <div className="rounded overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d871779.0630170222!2d81.70536675!3d26.11022130000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398fe100340fe28f%3A0x888f01ff14d712ff!2sHanuman%20Tiles!5e1!3m2!1sen!2sin!4v1769061356568!5m2!1sen!2sin" 
          className="w-full h-80 border-0"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
