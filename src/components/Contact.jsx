const Contact = () => {
    return (
        <section
            id="contact"
            className="relative w-full bg-black text-white py-24"
        >
            {/* Background soft glow */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: `
            radial-gradient(circle at 20% 20%, rgba(59,130,246,0.12), transparent 40%),
            radial-gradient(circle at 80% 60%, rgba(147,51,234,0.12), transparent 40%),
            #000000
          `,
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                {/* Title */}
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
                    Contact me
                </h2>

                <p className="text-center text-gray-400 mb-12">
                    Let's work together
                </p>

                {/* Content Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="">

                        <p className="text-base sm:text-sm leading-relaxed">
                            Have an idea, a project, or simply want to start a conversation?
                            I’m always open to meaningful discussions and new connections.
                        </p>

                        <p className="text-base sm:text-sm leading-relaxed">
                            Whether you’re looking to collaborate, share feedback, or explore
                            possibilities together, I value clear communication and honest exchanges.
                        </p>

                        <p className="text-base sm:text-sm leading-relaxed">
                            Feel free to reach out anytime — I’m approachable, responsive, and
                            genuinely interested in hearing about your needs or ideas.
                        </p>


                    </div>
                    <div className="">
                        <form method="POST" action="https://formspree.io/f/mvgejvyl">
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                            <legend className="fieldset-legend text-xl">
                                Contact information
                            </legend>

                            <label className="label">Subject</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="Project collaboration"
                                required
                            />

                            <label className="label">Your email</label>
                            <input
                                type="email"
                                className="input"
                                placeholder="you@example.com"
                                required
                            />

                            <label className="label">Your name</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="Full name"
                                required
                            />

                            <label className="label">Your Message</label>
    <textarea
      name="message"
      className="textarea textarea-bordered"
      placeholder="Your message..."
      rows="2"
      required
    />
                            <button className="btn btn-neutral mt-4">Send message</button>
                        </fieldset>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
