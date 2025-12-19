import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const res = await axios.get('http://localhost:5000/api/news/history', {
                    headers: { 'x-auth-token': token }
                });
                setHistory(res.data);
            } catch (err) {
                toast.error('Failed to load history');
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) return <div className="text-center pt-20">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <Clock className="text-purple-400" size={40} />
                Prediction History
            </h1>

            <div className="space-y-4">
                {history.length === 0 ? (
                    <div className="text-center text-gray-400 py-10 glass-card">
                        No history found. Start predicting news!
                    </div>
                ) : (
                    history.map((item, index) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-6 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center hover:bg-white/5 transition-colors"
                        >
                            <div className="flex-1">
                                <p className="text-gray-300 line-clamp-2 mb-2">{item.newsText}</p>
                                <p className="text-sm text-gray-500">
                                    {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString()}
                                </p>
                            </div>

                            <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${item.prediction === 'REAL'
                                    ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                    : 'bg-red-500/10 border-red-500/20 text-red-400'
                                }`}>
                                {item.prediction === 'REAL' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                                <span className="font-bold">{item.prediction}</span>
                                <span className="text-xs opacity-70">({(item.confidence * 100).toFixed(0)}%)</span>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default HistoryPage;
