import Button from "./button";
function Hero() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white px-8 py-20 text-center min-h-screen flex flex-col justify-center">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome to Our Platform</h1>
      <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">Build amazing applications with modern React components and best practices. Get started today with our simple yet powerful tools.</p>
      
      <div className="flex gap-6 justify-center flex-wrap">
        <Button label="Login" />
        <Button label="Register" />
        <Button label="Learn More" />
      </div>
    </div>
  );
}

export default Hero;