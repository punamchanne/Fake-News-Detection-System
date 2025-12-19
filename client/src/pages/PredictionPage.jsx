import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Send, AlertTriangle, CheckCircle, Brain } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/Button';

const PredictionPage = () => {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handlePredict = async () => {
        if (!text.trim()) {
            toast.error('Please enter some news text');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // If logged in, send userId to save history
            let userId = null;
            if (token) {
                // Decode token or get from storage (simplified for now)
                try {
                    // Ideally we fetch user from /api/auth/user context, but for quickness:
                    const userRes = await axios.get('http://localhost:5000/api/auth/user', {
                        headers: { 'x-auth-token': token }
                    });
                    userId = userRes.data._id;
                } catch (e) {
                    console.error("Auth check failed", e);
                }
            }

            const res = await axios.post('http://localhost:5000/api/news/predict', {
                newsText: text,
                userId
            });

            setResult(res.data);
            if (res.data.prediction === 'REAL') {
                toast.success("News Verified: Likely Real!");
            } else {
                toast.error("Warning: Likely Fake News!", { icon: '⚠️' });
            }
        } catch (err) {
            console.error(err);
            toast.error('Failed to get prediction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-cyan-500 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-glow"
                >
                    <Brain size={40} className="text-white" />
                </motion.div>
                <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-cyan-200">
                    Fake News Detector
                </h1>
                <p className="text-gray-400 text-lg">
                    Powered by Advanced Machine Learning
                </p>
            </div>

            <div className="glass-card p-8 mb-8">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste the news article content here to verify its authenticity..."
                    className="w-full h-48 bg-black/20 border border-white/10 rounded-xl p-6 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
                />
                <div className="flex justify-end mt-4">
                    <Button onClick={handlePredict} disabled={loading}>
                        {loading ? 'Analyzing...' : (
                            <>
                                <Send size={18} /> Analyze Veracity
                            </>
                        )}
                    </Button>
                </div>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`glass-card p-8 border-l-4 ${result.prediction === 'REAL' ? 'border-l-green-500' : 'border-l-red-500'
                            }`}
                    >
                        <div className="flex items-center gap-6">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${result.prediction === 'REAL' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                }`}>
                                {result.prediction === 'REAL' ? <CheckCircle size={32} /> : <AlertTriangle size={32} />}
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-2">
                                    Prediction: <span className={result.prediction === 'REAL' ? 'text-green-400' : 'text-red-400'}>
                                        {result.prediction}
                                    </span>
                                </h3>
                                <div className="flex items-center gap-4 text-gray-400">
                                    <span>Confidence Level:</span>
                                    <div className="h-2 w-48 bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${result.confidence * 100}%` }}
                                            className={`h-full ${result.prediction === 'REAL' ? 'bg-green-500' : 'bg-red-500'
                                                }`}
                                        />
                                    </div>
                                    <span>{(result.confidence * 100).toFixed(1)}%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PredictionPage;
