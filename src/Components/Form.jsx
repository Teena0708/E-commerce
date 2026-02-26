export default function Form() {
  return (
    <div>
      <h2>Contact Us</h2>

      <form>
        <label>Name:</label><br />
        <input type="text" placeholder="Enter your name" />
        <br /><br />

        <label>Email:</label><br />
        <input type="email" placeholder="Enter your email" />
        <br /><br />

        <label>Message:</label><br />
        <textarea placeholder="Enter your message"></textarea>
        <br /><br />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}