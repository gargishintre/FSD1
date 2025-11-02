const About = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Learn more about our mission, technology stack, and what makes this template special.
          </p>
        </div>

        {/* Mission Section */}
        <div className="card mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            We believe in providing developers with powerful, modern tools that accelerate the development process
            while maintaining code quality and best practices. This React+Vite template is designed to be a
            comprehensive starting point for building professional web applications.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Whether you're building a simple landing page or a complex web application, this template provides
            the foundation you need with authentication, theming, routing, and state management all configured
            and ready to use.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="card mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Technology Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                React 18
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                The latest version of React with improved performance and new features like concurrent rendering.
              </p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Vite
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Next-generation frontend tooling with lightning-fast HMR and optimized builds.
              </p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Tailwind CSS
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Utility-first CSS framework for rapidly building custom user interfaces.
              </p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Redux Toolkit
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Official, opinionated toolset for efficient Redux development.
              </p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                React Router
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Declarative routing for React applications with protected routes support.
              </p>
            </div>
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                JWT Authentication
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Secure token-based authentication with mock API implementation.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="card mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Key Features
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">Dark/Light Theme Toggle:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Seamless theme switching with persistent user preferences.</span>
              </div>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">Responsive Design:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Mobile-first approach with breakpoints for all screen sizes.</span>
              </div>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">Authentication System:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Complete login/signup flow with protected routes.</span>
              </div>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">State Management:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Redux Toolkit for global state and Context API for theming.</span>
              </div>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">Custom Hooks:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Reusable hooks for auth, local storage, and more.</span>
              </div>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <strong className="text-gray-900 dark:text-white">Form Validation:</strong>
                <span className="text-gray-600 dark:text-gray-400"> Client-side validation for all user inputs.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center card">
            <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
            <div className="text-gray-600 dark:text-gray-400">Responsive</div>
          </div>
          <div className="text-center card">
            <div className="text-4xl font-bold text-primary-600 mb-2">Fast</div>
            <div className="text-gray-600 dark:text-gray-400">Vite Powered</div>
          </div>
          <div className="text-center card">
            <div className="text-4xl font-bold text-primary-600 mb-2">Modern</div>
            <div className="text-gray-600 dark:text-gray-400">Latest Tech</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
