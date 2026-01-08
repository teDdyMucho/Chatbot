import ChatBot from './components/ChatBot';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Vehicle Transportation
            <span className="block text-cyan-500 mt-2">Made Simple</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Get instant one-way transportation pricing, place orders, upload documents,
            and track your vehicle deliveries in real-time
          </p>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105">
            Get a quote now
          </button>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
              <h3 className="text-4xl font-bold text-cyan-500 mb-2">1000+</h3>
              <p className="text-gray-300">Vehicles Transported</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
              <h3 className="text-4xl font-bold text-cyan-500 mb-2">24/7</h3>
              <p className="text-gray-300">Support Available</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
              <h3 className="text-4xl font-bold text-cyan-500 mb-2">98%</h3>
              <p className="text-gray-300">On-Time Delivery</p>
            </div>
          </div>

          <div className="mt-16 p-8 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-cyan-500/30">
            <p className="text-gray-300 text-lg">
              Try the AI chat assistant in the bottom right
            </p>
          </div>
        </div>
      </div>

      <ChatBot />
    </div>
  );
}

export default App;
