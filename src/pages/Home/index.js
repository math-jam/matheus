import React from "react";

export default function Portfolio() {
  return (
    <div className="bg-gray-900 text-white font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">Matheus Jesuino</h1>
        <nav className="space-x-6">
          <a href="#home" className="hover:text-orange-400">Home</a>
          <a href="#about" className="hover:text-orange-400">About</a>
          <a href="#projects" className="hover:text-orange-400">Projects</a>
          <a href="#contacts" className="hover:text-orange-400">Contacts</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between px-8 py-16">
        <div className="space-y-4">
          <h2 className="text-3xl font-light">Hello<span className="text-orange-400">.</span></h2>
          <h3 className="text-2xl font-light">I'm Matheus</h3>
          <h1 className="text-4xl font-bold">Full Stack Developer</h1>
          <div className="space-x-4">
            <button className="bg-orange-500 px-4 py-2 rounded text-white">Got a project?</button>
            <button className="border border-orange-400 px-4 py-2 rounded">My resume</button>
          </div>
        </div>
        <img src="https://i.imgur.com/DPVM1vO.png" alt="profile" className="w-64 rounded-full mt-8 md:mt-0" />
      </section>

      {/* Tech stack */}
      <div className="flex justify-center space-x-6 py-4 text-gray-400 text-sm">
        <span>Java</span>
        <span>JavaScript</span>
        <span>React</span>
        <span>React Native</span>
        <span>Node.js</span>
        <span>Git</span>
        <span>Github</span>
      </div>

      {/* Services & About */}
      <section id="about" className="px-8 py-16 bg-gray-800">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Website Development</h4>
            <h4 className="text-lg font-bold">App Development</h4>
            <h4 className="text-lg font-bold">Website Hosting</h4>
          </div>
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-4">About me</h2>
            <p>
              I'm a full stack developer with extensive experience working with Java, JavaScript, React, and React Native. I've worked on over 70 projects, ranging from simple websites to complex web applications. I love turning ideas into reality and building things that solve real problems.
            </p>
            <div className="flex gap-8 mt-6">
              <div>
                <h3 className="text-2xl font-bold">70+</h3>
                <p className="text-sm text-gray-400">Completed Projects</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">98%</h3>
                <p className="text-sm text-gray-400">Client Satisfaction</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">10+</h3>
                <p className="text-sm text-gray-400">Years of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {["Battleship", "Movie Titles API", "JavaScript Calculator", "SaaS Landing Page"].map((title, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <img src={`https://source.unsplash.com/random/400x200?sig=${i}`} alt={title} className="rounded mb-4" />
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-sm text-gray-300 mb-4">
                Project description goes here. This is a placeholder. Replace it with your own content later.
              </p>
              <div className="flex space-x-2 mb-4">
                <span className="bg-gray-700 px-2 py-1 text-xs rounded">HTML</span>
                <span className="bg-gray-700 px-2 py-1 text-xs rounded">CSS</span>
                <span className="bg-gray-700 px-2 py-1 text-xs rounded">JavaScript</span>
              </div>
              <div className="flex justify-between">
                <button className="bg-orange-500 px-4 py-1 rounded text-sm">View Github</button>
                <button className="border border-orange-400 px-4 py-1 rounded text-sm">View project</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contacts" className="px-8 py-16 bg-gray-800">
        <h2 className="text-3xl font-bold text-center mb-4">Have a project? Let's talk!</h2>
        <form className="max-w-2xl mx-auto space-y-4">
          <input type="text" placeholder="Name" className="w-full bg-gray-900 px-4 py-2 border border-gray-700 rounded" />
          <input type="email" placeholder="Email" className="w-full bg-gray-900 px-4 py-2 border border-gray-700 rounded" />
          <textarea placeholder="Message" rows="5" className="w-full bg-gray-900 px-4 py-2 border border-gray-700 rounded" />
          <button type="submit" className="bg-orange-500 px-6 py-2 rounded text-white">Submit</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-800">
        <p>Matheus Omega</p>
        <p>Designed with love, all rights reserved</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="#"><i className="fab fa-github"></i></a>
          <a href="#"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      </footer>
    </div>
  );
}
