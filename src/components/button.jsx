function Button({ label }) {
  return (
    <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300">
      {label}
    </button>
  );
}

export default Button;