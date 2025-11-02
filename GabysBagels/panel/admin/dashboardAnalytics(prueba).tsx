import {
  LineChart,
  PieChart,
  Cell,
  Legend,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Pie,
} from 'recharts';

import { useEffect, useState } from 'react';

interface Stats {
  visitas: number;
  formularios: number;
  tasaConversion: string;
  servicios: number;
}

const COLORS = ['#4F46E5', '#6366F1', '#818CF8', '#A5B4FC'];

const DashboardAnalytics = () => {
  const [data, setData] = useState<Stats>({
    visitas: 0,
    formularios: 0,
    tasaConversion: '0.00',
    servicios: 0,
  });

  const [trendData, setTrendData] = useState<{ _id: string; total: number }[]>([]);
  const [serviciosData, setServiciosData] = useState<{ _id: string; total: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');

        const [statsRes, trendRes, serviciosRes] = await Promise.all([
          fetch('http://localhost:5000/api/admin/stats', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch('http://localhost:5000/api/admin/contactos-trend', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch('http://localhost:5000/api/admin/servicios-distribucion', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const stats = await statsRes.json();
        const trend = await trendRes.json();
        const servicios = await serviciosRes.json();

        setData({
          visitas: stats.userCount,
          formularios: stats.contactCount,
          tasaConversion: stats.conversionRate,
          servicios: stats.planCount,
        });

        setTrendData(trend);
        setServiciosData(servicios);
      } catch (err) {
        console.error('Error fetching stats or trend:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p className="text-center">Cargando estadísticas...</p>;
  }

  return (
    <div>
      {/* MÉTRICAS PRINCIPALES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-gray-600 text-sm">Visitas al sitio</h3>
          <p className="text-2xl font-bold text-indigo-600">{data.visitas}</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-gray-600 text-sm">Formularios completados</h3>
          <p className="text-2xl font-bold text-green-600">{data.formularios}</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-gray-600 text-sm">Tasa de conversión</h3>
          <p className="text-2xl font-bold text-blue-600">{data.tasaConversion}%</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-gray-600 text-sm">Servicios contratados</h3>
          <p className="text-2xl font-bold text-pink-600">{data.servicios}</p>
        </div>
      </div>

      {/* GRÁFICOS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-semibold mb-4">Tendencia semanal de formularios</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" stroke="#4F46E5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-semibold mb-2">Distribución de servicios contratados</h4>
          <PieChart width={300} height={250}>
            <Pie
              data={serviciosData}
              dataKey="total"
              nameKey="_id"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {serviciosData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default DashboardAnalytics;
